# Scanning & Digitizing Old Photos

## Scanner vs Camera

### Flatbed Scanner (Recommended)

- Consistent results
- Easy batch processing
- Higher effective resolution for prints

### Camera Method

- Faster for large volumes
- Works for framed photos
- Requires controlled lighting

## Flatbed Scanner Settings

### Resolution Guidelines

| Original Size | DPI | Output |
|---------------|-----|--------|
| Wallet (2x3") | 1200 | 2400x3600 px |
| 4x6" print | 600 | 2400x3600 px |
| 8x10" print | 300 | 2400x3000 px |
| 35mm slide | 4000 | 5600x3700 px |

### Color Settings

- Bit Depth: 16-bit (more data for correction)
- Color Space: Adobe RGB or sRGB
- Disable auto-adjustments (correct in software)

### Workflow

1. Clean scanner glass (microfiber)
2. Clean photo gently (soft brush)
3. Place face-down, align to edge
4. Preview scan
5. Crop selection tightly
6. Scan at target DPI
7. Save as TIFF (lossless)

## Camera Digitizing Setup

### Requirements

- Copy stand or tripod pointing down
- Consistent diffused lighting (two lights at 45°)
- Level surface
- Anti-reflective glass (optional, for curled prints)

### Settings

```
Mode: Manual
Aperture: f/8 (sharpest)
ISO: 100
WB: Match to lights
Focus: Manual, use magnification to confirm
```

### For Slides/Negatives

- Lightbox behind slide
- Macro lens or extension tubes
- Invert colors in post (for negatives)

## Restoration Basics

### Common Issues

| Problem | Solution |
|---------|----------|
| Faded | Levels/Curves adjustment |
| Yellow cast | Reduce Yellow in HSL |
| Scratches | Clone/Heal tool |
| Torn | Content-Aware Fill |
| Spots/Dust | Spot Healing Brush |

### Photoshop Restoration Workflow

1. Duplicate layer (preserve original)
2. Auto Tone (starting point)
3. Adjust Curves (S-curve for contrast)
4. Selective Color: Reduce Yellow in Whites
5. Spot Heal: Fix dust and scratches
6. Clone Stamp: Repair tears
7. Sharpen: Unsharp Mask gently

### AI-Powered Tools

- **Remini**: Mobile app for face enhancement
- **Photoshop Neural Filters**: Colorize, restore
- **MyHeritage**: Animate old photos
- **Topaz Photo AI**: Upscale and denoise

## Organization

### File Naming Convention

```
YYYY-MM_Event_Sequence.tif
Example: 1985-12_Christmas_001.tif
```

### Metadata

Add information in Lightroom/Bridge:

- Date (approximate)
- People (keywords)
- Location
- Event/occasion
