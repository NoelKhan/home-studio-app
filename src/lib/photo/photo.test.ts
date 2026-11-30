import { describe, expect, it } from 'vitest';
import { CAMERAS, SENSORS, circleOfConfusion, cropFactor, findCamera, megapixels, pixelPitch } from './cameras';
import {
  APERTURES,
  ISOS,
  SHUTTERS,
  apertureFor,
  ev100,
  formatShutter,
  isoFor,
  ndShutter,
  nearest,
  shutterFor,
} from './exposure';
import { angleOfView, depthOfField, equivalentFocal, falloffStops, fieldOfView, npfRule, rule500 } from './optics';
import {
  flashAperture,
  flashDistance,
  flashPower,
  formatDuration,
  printDpi,
  printQuality,
  timelapseFromClip,
  timelapseFromShoot,
} from './output';
import { compass, sunDay } from './sun';

const minutesUtc = (d: Date | null) => (d ? d.getUTCHours() * 60 + d.getUTCMinutes() + d.getUTCSeconds() / 60 : NaN);
const hm = (h: number, m: number) => h * 60 + m;

describe('cameras', () => {
  it('derives crop factor and circle of confusion', () => {
    expect(cropFactor(SENSORS['full-frame'])).toBeCloseTo(1, 5);
    expect(cropFactor(SENSORS['aps-c-canon'])).toBeCloseTo(1.61, 2);
    expect(cropFactor(SENSORS.mft)).toBeCloseTo(2, 1);
    expect(circleOfConfusion(SENSORS['aps-c-canon'])).toBeCloseTo(0.019, 3);
  });

  it('knows each body’s resolution and pixel pitch', () => {
    const t2i = findCamera('canon-550d');
    expect(megapixels(t2i)).toBeCloseTo(17.9, 1);
    expect(pixelPitch(t2i)).toBeCloseTo(4.3, 1);
    expect(pixelPitch(findCamera('sony-a7-iv'))).toBeCloseTo(5.14, 2);
    expect(findCamera('no-such-camera')).toBe(CAMERAS[0]);
    for (const c of CAMERAS) expect(SENSORS[c.sensor]).toBeDefined();
  });
});

describe('exposure', () => {
  it('computes EV100', () => {
    expect(ev100({ aperture: 16, shutter: 1 / 100, iso: 100 })).toBeCloseTo(14.64, 2); // sunny 16
    expect(ev100({ aperture: 1, shutter: 1, iso: 100 })).toBe(0);
    // Doubling ISO lowers the EV100 of the same settings by one stop.
    expect(ev100({ aperture: 8, shutter: 1 / 125, iso: 200 })).toBeCloseTo(
      ev100({ aperture: 8, shutter: 1 / 125, iso: 100 }) - 1,
      10
    );
  });

  it('solves for any one setting', () => {
    const ev = ev100({ aperture: 5.6, shutter: 1 / 250, iso: 400 });
    expect(shutterFor(ev, 5.6, 400)).toBeCloseTo(1 / 250, 10);
    expect(apertureFor(ev, 1 / 250, 400)).toBeCloseTo(5.6, 10);
    expect(isoFor(ev, 5.6, 1 / 250)).toBeCloseTo(400, 6);
    // Opening up two stops needs a shutter four times faster.
    expect(shutterFor(ev, 2.8, 400)).toBeCloseTo(1 / 1000, 10);
  });

  it('snaps to the nearest camera value', () => {
    expect(nearest(SHUTTERS, 1 / 1100)).toBeCloseTo(1 / 1000, 10);
    expect(nearest(APERTURES, 5.4)).toBe(5.6);
    expect(nearest(ISOS, 3000)).toBe(3200);
  });

  it('adds ND filter stops', () => {
    expect(ndShutter(1 / 125, 10)).toBeCloseTo(8.19, 2);
    expect(ndShutter(1 / 60, 6)).toBeCloseTo(1.0667, 3);
  });

  it('formats shutter times the way cameras do', () => {
    expect(formatShutter(1 / 125)).toBe('1/125');
    expect(formatShutter(1 / 8000)).toBe('1/8000');
    expect(formatShutter(0.3)).toBe('0.3s');
    expect(formatShutter(1 / 4)).toBe('1/4');
    expect(formatShutter(2.5)).toBe('2.5s');
    expect(formatShutter(30)).toBe('30s');
    expect(formatShutter(90)).toBe('1m 30s');
  });
});

describe('optics', () => {
  it('matches standard depth-of-field tables', () => {
    // 50 mm, f/8, focused at 3 m on full frame: 2.34 m to 4.19 m, hyperfocal 10.5 m.
    const d = depthOfField(50, 8, 3, 0.03);
    expect(d.hyperfocalM).toBeCloseTo(10.47, 2);
    expect(d.nearM).toBeCloseTo(2.34, 2);
    expect(d.farM).toBeCloseTo(4.19, 2);
    expect(d.inFrontM + d.behindM).toBeCloseTo(d.totalM, 10);
  });

  it('reaches infinity at the hyperfocal distance', () => {
    const { hyperfocalM } = depthOfField(24, 11, 1, 0.03);
    const d = depthOfField(24, 11, hyperfocalM, 0.03);
    expect(d.farM).toBe(Infinity);
    expect(d.nearM).toBeCloseTo(hyperfocalM / 2, 1);
  });

  it('computes angle and field of view', () => {
    const ff = SENSORS['full-frame'];
    expect(angleOfView(50, ff).diagonal).toBeCloseTo(46.8, 1);
    expect(angleOfView(24, ff).horizontal).toBeCloseTo(73.7, 1);
    expect(equivalentFocal(50, SENSORS['aps-c-canon'])).toBeCloseTo(80.5, 0);
    expect(fieldOfView(50, ff, 5)).toEqual({ widthM: 3.6, heightM: 2.4 });
  });

  it('applies the 500 and NPF rules', () => {
    expect(rule500(20, SENSORS['full-frame'])).toBeCloseTo(25, 5);
    expect(rule500(18, SENSORS['aps-c-canon'])).toBeCloseTo(17.2, 1);
    expect(npfRule(14, 2.8, 5.9)).toBeCloseTo(19.6, 1);
  });

  it('follows the inverse-square law', () => {
    expect(falloffStops(1, 2)).toBeCloseTo(2, 10);
    expect(falloffStops(2, 2.83)).toBeCloseTo(1, 2);
  });
});

describe('sun', () => {
  it('matches published sunrise and sunset times', () => {
    // London, summer solstice 2024: sunrise 04:43 BST, sunset 21:21 BST.
    const london = sunDay(2024, 6, 21, 51.5074, -0.1278);
    expect(minutesUtc(london.sunrise)).toBeCloseTo(hm(3, 43), -0.6);
    expect(minutesUtc(london.sunset)).toBeCloseTo(hm(20, 21), -0.6);
    expect(london.dayLengthHours).toBeCloseTo(16.6, 1);
    expect(compass(london.sunriseAzimuth!)).toBe('NE');

    // New York, winter solstice 2024: 07:16 to 16:32 EST.
    const nyc = sunDay(2024, 12, 21, 40.7128, -74.006);
    expect(minutesUtc(nyc.sunrise)).toBeCloseTo(hm(12, 16), -0.6);
    expect(minutesUtc(nyc.sunset)).toBeCloseTo(hm(21, 32), -0.6);

    // Sydney, 21 December 2024: 05:41 to 20:05 AEDT, so sunrise is on 20 December in UTC.
    const sydney = sunDay(2024, 12, 21, -33.8688, 151.2093);
    expect(sydney.sunrise!.toISOString().slice(0, 10)).toBe('2024-12-20');
    expect(minutesUtc(sydney.sunrise)).toBeCloseTo(hm(18, 41), -0.6);
    expect(minutesUtc(sydney.sunset)).toBeCloseTo(hm(9, 5), -0.6);
  });

  it('orders the light of the day', () => {
    const d = sunDay(2025, 3, 20, 48.8566, 2.3522);
    const t = [
      d.blueMorning!.start,
      d.blueMorning!.end,
      d.goldenMorning!.end,
      d.solarNoon,
      d.goldenEvening!.start,
      d.blueEvening!.start,
      d.blueEvening!.end,
    ].map((x) => x.getTime());
    expect([...t].sort((a, b) => a - b)).toEqual(t);
    expect(d.goldenMorning!.start.getTime()).toBe(d.blueMorning!.end.getTime());
    expect(d.sunrise!.getTime()).toBeGreaterThan(d.goldenMorning!.start.getTime());
    expect(d.sunrise!.getTime()).toBeLessThan(d.goldenMorning!.end.getTime());
    // Equinox: about 12 hours of day, sun rising due east.
    expect(d.dayLengthHours).toBeCloseTo(12.1, 0);
    expect(d.sunriseAzimuth!).toBeCloseTo(90, -1);
  });

  it('handles polar day and night', () => {
    const summer = sunDay(2024, 6, 21, 69.6492, 18.9553); // Tromsø
    expect(summer.polar).toBe('day');
    expect(summer.sunrise).toBeNull();
    expect(summer.dayLengthHours).toBe(24);
    const winter = sunDay(2024, 12, 21, 69.6492, 18.9553);
    expect(winter.polar).toBe('night');
    expect(winter.dayLengthHours).toBe(0);
  });

  it('runs golden hour to noon when the sun stays low', () => {
    const d = sunDay(2024, 12, 21, 62.0, 10.0); // noon altitude about 4.6°
    expect(d.noonAltitude).toBeLessThan(6);
    expect(d.goldenMorning!.end.getTime()).toBe(d.solarNoon.getTime());
  });
});

describe('flash, print and time-lapse', () => {
  it('uses guide numbers', () => {
    expect(flashAperture(40, 5, 100)).toBe(8);
    expect(flashAperture(40, 5, 400)).toBe(16);
    expect(flashDistance(40, 8, 100, 1 / 4)).toBe(2.5);
    expect(flashPower(40, 2.5, 8, 100)).toBeCloseTo(1 / 4, 10);
    expect(flashPower(40, 10, 8, 100)).toBeNull();
  });

  it('rates prints by DPI', () => {
    const dpi = printDpi(5184, 3456, 6, 4);
    expect(dpi).toBe(864);
    expect(printDpi(5184, 3456, 4, 6)).toBe(864);
    expect(printQuality(printDpi(5184, 3456, 20, 16))).toBe('viewing distance');
    expect(printQuality(printDpi(5184, 3456, 36, 24))).toBe('low');
    expect(printQuality(printDpi(6000, 4000, 24, 16))).toBe('good');
  });

  it('plans time-lapses both ways', () => {
    const clip = timelapseFromClip(10, 25, 5, 25);
    expect(clip.frames).toBe(250);
    expect(clip.shootSeconds).toBe(1250);
    expect(clip.storageGb).toBeCloseTo(6.25, 10);
    const shoot = timelapseFromShoot(3600, 30, 4, 20);
    expect(shoot.frames).toBe(900);
    expect(shoot.clipSeconds).toBe(30);
    expect(formatDuration(1250)).toBe('20m 50s');
    expect(formatDuration(3600)).toBe('1h');
  });
});
