# HDR Photography Guide

**Master High Dynamic Range for stunning landscapes and cityscapes**

Capture every detail from shadows to highlights in a single image!

---

## 📋 What is HDR Photography?

### The Dynamic Range Problem

**Camera limitation**: Can only capture ~12-14 stops of dynamic range
**Human eye**: Can see ~20 stops

**Example scene**:
- Dark forest interior: -5 EV
- Bright sky: +8 EV
- Total range: 13 stops

**Single exposure result**:
- ✅ Expose for sky → ❌ Forest too dark (black)
- ✅ Expose for forest → ❌ Sky blown out (white)

**HDR solution**: Capture multiple exposures, merge into single image with full range

---

## 📸 Equipment Needed

### Minimum Setup ($0-100)

**Essential**:
- Any camera with manual mode
- Tripod ($40-100) - **CRITICAL!**
- Free software (Lightroom, Photomatix trial, Luminance HDR)

---

### Professional Setup ($500-3,000)

**Optimal gear**:
- Full-frame DSLR/mirrorless ($1,200-2,500)
- Wide-angle lens (16-35mm f/4) ($600-1,200)
- Sturdy tripod + ball head ($150-300)
- Remote shutter release ($20-50)
- Graduated ND filters ($80-150) - Reduce need for HDR

---

## 🎯 HDR Shooting Technique

### Step 1: Composition & Setup

**Stable tripod**:
- Level horizon
- Sturdy surface (no wind shake)
- Mirror lock-up (DSLRs) to reduce vibration

**Best subjects** for HDR:
- ✅ Landscapes (bright sky + dark foreground)
- ✅ Interiors (windows + dark rooms)
- ✅ Cityscapes at sunset
- ✅ Architecture
- ❌ Moving subjects (people, cars, trees in wind)

---

### Step 2: Camera Settings

**Mode**: Manual (M)
- Control aperture AND shutter speed

**Aperture**: f/8-f/11
- Consistent across all brackets
- Sweet spot for sharpness

**ISO**: 100-400 (lowest possible)
- Minimize noise

**White Balance**: Manual (5500K or custom)
- ❌ Auto WB changes between exposures
- ✅ Fixed WB keeps colors consistent

**Focus**: Manual focus
- Focus once, lock
- Don't refocus between brackets

**Shoot RAW**: Maximum editing flexibility

---

### Step 3: Bracketing Settings

**How many exposures?**:
- **3 exposures** (most common): -2 EV, 0 EV, +2 EV
- **5 exposures** (extreme range): -4, -2, 0, +2, +4 EV
- **7 exposures** (rarely needed): -6, -4, -2, 0, +2, +4, +6 EV

**Auto-bracketing** (AEB):
- Enable on camera (check menu)
- Set to 2 EV spacing
- Shoot 3-5 frames in burst

**Manual bracketing**:
- Base exposure: 0 EV
- Underexposed: Shutter speed 2 stops faster (-2 EV)
- Overexposed: Shutter speed 2 stops slower (+2 EV)

**Example** (base: f/8, 1/60s, ISO 100):
- Underexposed: f/8, **1/250s**, ISO 100 (-2 EV)
- Base: f/8, **1/60s**, ISO 100 (0 EV)
- Overexposed: f/8, **1/15s**, ISO 100 (+2 EV)

**Why vary shutter speed only?**:
- Aperture change = different depth of field (alignment issues)
- ISO change = different noise levels
- Shutter speed = no optical changes

---

### Step 4: Shooting Sequence

**Use remote shutter** or 2-second timer:
- Avoids camera shake
- Critical for sharp HDR

**Check histogram**:
- Underexposed shot: No blown highlights (right edge)
- Overexposed shot: No clipped shadows (left edge)
- Base exposure: Middle

**Shoot quickly** (if outdoors):
- Clouds move fast
- Lighting changes
- Goal: All brackets within 5-10 seconds

---

## 🖥️ HDR Merging in Lightroom

### Method 1: Lightroom Classic (Natural HDR)

**Steps**:

1. Import all bracket shots
2. Select all 3-7 images (Cmd/Ctrl + Click)
3. Right-click → Photo Merge → HDR (Cmd/Ctrl + H)
4. HDR Merge Preview window appears

**Settings**:
- **Auto Align**: ✅ Check (compensates for slight movement)
- **Auto Settings**: ❌ Uncheck (gives you full control)
- **Deghost Amount**: 
  - None: No movement in scene
  - Low: Slight cloud movement
  - Medium: Trees swaying
  - High: People/cars moving
  - **Deghost Overlay**: Red overlay shows what's being removed
- **Create Stack**: ✅ Check (organizes brackets)

5. Click **Merge**
6. Result: Single DNG file (32-bit, editable like RAW)

---

### Editing Merged HDR

**Tone mapping** (bring out detail):

**Exposure**: -0.5 to +0.5
- Usually needs slight adjustment

**Highlights**: -70 to -100
- ⭐ Key setting: Recovers bright sky

**Shadows**: +50 to +80
- ⭐ Key setting: Lifts dark foreground

**Whites**: +20 to +40
- Adds punch to bright areas

**Blacks**: -20 to -40
- Deepens darkest areas

**Contrast**: -10 to +20
- HDR often lacks contrast (add back)

**Clarity**: +10 to +30
- Midtone contrast (makes image "pop")
- ⚠️ Don't overdo (looks artificial)

**Vibrance**: +20 to +40
- Boosts colors naturally

**Saturation**: 0 to +10
- Use sparingly (vibrance is better)

**Result**: Natural-looking image with full dynamic range

---

## 🎨 HDR in Photoshop (More Control)

### Method 1: Merge to HDR Pro

**Steps**:

1. File → Automate → Merge to HDR Pro
2. Add Files → Browse for bracket shots
3. Click OK
4. Photoshop analyzes exposures (30 seconds)

**32-bit HDR window**:
- Mode: **32 Bit** (keeps all data)
- Response Curve: **Linear** (default)
- Check **Remove ghosts** (if movement)
- Click OK

**Result**: 32-bit HDR image (huge file, 100+ MB)

---

### Tone Mapping (32-bit → 8/16-bit)

**Steps**:

1. Image → Mode → 8 Bits/Channel (or 16 Bits)
2. Choose **Local Adaptation** (most control)

**Settings**:
- **Radius**: 50-150
  - Controls how far adjustments spread
  - Higher = more dramatic
- **Strength**: 0.5-1.0
  - How much tone mapping applied
  - Lower = more natural
- **Gamma**: 0.8-1.2
  - Midtone brightness
- **Exposure**: -1 to +1
  - Overall brightness
- **Detail**: 50-100
  - Local contrast (sharpness feel)
- **Shadow**: 0 to +50
  - Lift dark areas
- **Highlight**: -50 to 0
  - Recover bright areas

**Curve**: Adjust S-curve for final contrast

**Result**: More stylized HDR (can look "HDR-ish" if overdone)

---

## 🎨 HDR in Photomatix (Professional)

**Why Photomatix Pro** ($100)?:
- More tone mapping presets
- Better ghost removal
- Faster processing
- Dedicated HDR tool

**Steps**:

1. Load bracket shots
2. Choose ghosting strength
3. Select tone mapping style:

   - **Details Enhancer**: Dramatic HDR
   - **Contrast Optimizer**: Natural HDR
   - **Tone Compressor**: Subtle HDR

**Presets**:
- Natural
- Painterly
- Grunge
- Surreal
- Custom (save your own)

---

## 🛠️ Fixing Common HDR Issues

### Problem 1: Halos Around Objects

**Cause**: Aggressive tone mapping, high radius/strength

**Symptoms**: Bright glow around dark objects (trees, buildings)

**Fix**:
- Lower Radius in Photoshop (50-80 instead of 150)
- Lower Clarity in Lightroom (+10 instead of +40)
- Use layer masks to blend halos

**Prevention**: Less aggressive tone mapping

---

### Problem 2: "HDR Look" (Overly Dramatic)

**Cause**: Too much HDR processing

**Symptoms**:
- Overly bright shadows
- Dark, dramatic sky
- Oversaturated colors
- Unnatural contrast

**Fix**:
- Dial back Shadows (+30 instead of +80)
- Reduce Clarity (+10 instead of +50)
- Lower Vibrance (+20 instead of +50)
- Aim for **natural** look

**Rule**: If someone can tell it's HDR, you overdid it

---

### Problem 3: Ghosting (Moving Objects)

**Cause**: Subject moved between exposures

**Symptoms**: Transparent people, cars, clouds

**Fix in Lightroom**:
- Use **Deghost** (Low/Medium/High)
- Overlay shows what's removed
- Lightroom uses one exposure for ghosted area

**Fix in Photoshop**:
- Check **Remove ghosts**
- Photoshop selects best exposure for moving areas

**Fix manually**:
- Merge HDR without deghosting
- Add layer mask
- Paint out ghosted area from one exposure

**Prevention**: Shoot when scene is still, or avoid HDR for moving subjects

---

### Problem 4: Noise in Sky

**Cause**: Boosted shadows reveal noise

**Fix**:
- Apply noise reduction:
  - Lightroom: Luminance 30-50, Color 25
  - Photoshop: Filter → Noise → Reduce Noise
- Use sky replacement (if really bad)

**Prevention**: Shoot at ISO 100, use graduated ND filter

---

### Problem 5: Color Shifts

**Cause**: Auto white balance changed between exposures

**Fix in Lightroom** (before merging):

1. Select all bracket shots
2. Match white balance:

   - Adjust first image
   - Copy settings (Cmd/Ctrl + C)
   - Paste to all (Cmd/Ctrl + V)

3. Now merge HDR

**Prevention**: Manual white balance (5500K or custom)

---

## 🎨 HDR Editing Workflow

### Step-by-Step Natural HDR

**1. Merge HDR** (Lightroom):
- Select 3 brackets
- Photo Merge → HDR
- Deghost: Low
- Merge

**2. Basic Adjustments**:
- Highlights: -80
- Shadows: +60
- Whites: +30
- Blacks: -20
- Contrast: +15

**3. Tone Curve** (subtle S-curve):
- Lift shadows slightly
- Pull down highlights slightly
- Add contrast

**4. Color Grading**:
- Vibrance: +30
- Saturation: +5
- HSL adjustments:
  - Blues: +10 saturation, -10 luminance (deeper sky)
  - Greens: +15 saturation (richer foliage)
  - Yellows/Oranges: +10 saturation (warmer light)

**5. Detail**:
- Sharpening: Amount 60, Radius 1.0, Detail 30, Masking 50
- Noise Reduction: Luminance 20, Color 15

**6. Local Adjustments**:
- Graduated filter on sky (darken, add contrast)
- Radial filter on foreground interest (brighten, clarity)
- Adjustment brush to dodge/burn

**7. Export**:
- JPEG: Quality 90%, sRGB
- Sharpen for screen/print

---

## 📐 HDR vs. Single Exposure + Editing

### When HDR is Better

**Extreme dynamic range** (>10 stops):
- Bright sky + dark cave entrance
- Sunset with dark mountains
- Interior with bright windows

**Architectural photography**:
- Needs detail in shadows AND highlights
- Real estate photography

---

### When Single Exposure + Editing is Better

**Moderate dynamic range** (<8 stops):
- Graduated ND filter can handle
- Single RAW has enough data

**Moving subjects**:
- People, cars, animals
- HDR causes ghosting

**Fast-changing light**:
- Golden hour (light changes rapidly)
- HDR brackets may not match

**Simplicity**:
- Faster workflow
- No merging, no ghosting issues

---

## 🌅 HDR Practice Challenges

### Week 1: Sunset Landscape

**Setup**:
- Bright sky + dark foreground
- 3 exposures: -2, 0, +2 EV
- Merge in Lightroom

**Goals**:
- Recover sky detail
- Lift foreground
- Natural look (no halos)

---

### Week 2: Interior with Windows

**Setup**:
- 5 exposures: -4, -2, 0, +2, +4 EV
- Extreme range (window vs. room)

**Goals**:
- See outside view through window
- Details in dark corners
- No blown highlights

---

### Week 3: Cityscape at Blue Hour

**Setup**:
- 3 exposures: -2, 0, +2 EV
- City lights + sky
- Tripod essential (long exposures)

**Goals**:
- Detail in lit buildings
- Rich blue sky
- No light halos

---

### Week 4: Architecture

**Setup**:
- 3-5 exposures
- Building exterior + bright sky

**Goals**:
- Architectural details in shadows
- Sky texture retained
- Straight lines (no distortion)

---

## 💰 Monetize HDR Photography

### 1. Real Estate Photography

**HDR essential**:
- Interior shots with windows
- $200-500 per property shoot
- 20-30 shots per property
- Deliver within 24 hours

**Gear needed**:
- Wide-angle lens (16-35mm)
- Flash (fill shadows)
- Fast turnaround

---

### 2. Stock Photography

**HDR landscapes sell**:
- Getty Images, Alamy
- $50-500 per download
- Exclusive = higher prices

**Best sellers**:
- Cityscapes at sunset
- Dramatic landscapes
- Travel destinations

---

### 3. Fine Art Prints

**HDR creates impact**:
- Large prints (24×36" to 40×60")
- Metal prints ($200-1,000)
- Canvas ($150-600)

**Where to sell**:
- Own website
- Etsy
- Local galleries
- Art fairs

---

### 4. Commercial Clients

**Architecture firms**:
- Building photography
- $500-2,000 per project
- Portfolio website images

**Hotels/restaurants**:
- Interior photography
- $300-1,000 per shoot
- Marketing materials

---

## 📚 Software Comparison

| Software | Price | Pros | Cons | Best For |
|----------|-------|------|------|----------|
| **Lightroom Classic** | $10/mo | Easy, integrated workflow, natural results | Less control than Photoshop | Most photographers |
| **Photoshop** | $10/mo | Full control, 32-bit editing | Steeper learning curve | Advanced users |
| **Photomatix Pro** | $100 | Dedicated HDR tool, presets, fast | Costs extra | HDR specialists |
| **Aurora HDR** | $100 | Beautiful presets, layers, easy | Mac only (was) | Mac users |
| **Luminance HDR** | Free | Open-source, capable | Complex interface | Budget users |

---

## 🎯 HDR Best Practices

**✅ DO**:
- Use tripod (always)
- Shoot in RAW
- Manual mode (aperture + shutter + WB)
- Check histograms
- Aim for natural look
- Use deghosting for movement

**❌ DON'T**:
- Overdo tone mapping (no halos)
- Forget to level horizon
- Auto white balance
- Change aperture between brackets
- Move camera between shots
- Oversaturate colors

---

## 📖 Resources

**Software**:
- **Lightroom Classic** (easiest)
- **Photoshop** (most control)
- **Photomatix Pro** (HDR-specific)
- **Luminance HDR** (free)

**YouTube**:
- Serge Ramelli (HDR citysc

apes)

- Thomas Heaton (natural HDR landscapes)
- Fstoppers (HDR tutorials)

**Books**:
- "HDR Photography: From Snapshots to Great Shots"
- "The HDR Book" by Rafael Concepcion

---

**🌄 Capture the full scene, shadows to highlights!** 📸
