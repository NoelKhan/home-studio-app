# 🌄 Panorama Photography Guide

**Capture ultra-wide landscapes that wow viewers**

Master multi-shot stitching, equipment, and perfect execution!

---

## 📋 What is Panorama Photography?

### Types of Panoramas

| Type | Field of View | Shots Needed | Difficulty | Best For |
|------|---------------|--------------|------------|----------|
| **Horizontal** | 120-180° | 3-5 shots | Easy | Landscapes, cityscapes |
| **Vertical** | 2-3 rows | 6-15 shots | Medium | Tall buildings, mountains |
| **360° Spherical** | Full sphere | 20-50 shots | Hard | Virtual tours, VR |
| **Gigapixel** | 100-1000+ shots | 100-1000 | Expert | Extreme detail |

---

## 📸 Essential Gear

### Minimum Setup ($50-150)

**Budget Approach**:
- Any camera with manual mode
- Tripod ($40-100) - CRITICAL!
- Free stitching software (Lightroom, Hugin)

**Why tripod is essential**: Keeps camera level, consistent nodal point, perfect alignment

---

### Professional Setup ($500-2,000)

**Optimal gear**:
- **Camera**: Full-frame DSLR/mirrorless ($1,200-2,500)
- **Lens**: 24-70mm f/2.8 or 16-35mm f/4 ($600-1,500)
- **Tripod**: Sturdy with center column ($150-300)
- **Panoramic head**: Nodal Ninja or Really Right Stuff ($200-600)
- **Remote shutter**: Wired or wireless ($20-50)

**Why panoramic head?**: Rotates around nodal point (prevents parallax errors)

---

### Lens Selection

**Wide-angle (16-24mm)**:
- ✅ Fewer shots needed (3-4 for 180°)
- ❌ More distortion to correct
- **Best for**: Fast panoramas, landscapes

**Standard (35-50mm)**:
- ✅ Less distortion
- ✅ Better detail
- ❌ More shots needed (5-7 for 180°)
- **Best for**: High-quality panoramas

**Telephoto (70-200mm)**:
- ✅ Incredible detail (gigapixel potential)
- ❌ Many shots needed (10-20+)
- **Best for**: Distant subjects, architectural details

---

## 🎯 Shooting Technique (Step-by-Step)

### 1. Setup & Composition

**Find strong composition**:
- Foreground interest (rocks, flowers, fence)
- Midground (landscape feature)
- Background (mountains, sky, buildings)
- Strong leading lines

**Level your tripod**:
- Use bubble level (built-in or hot shoe level)
- Level side-to-side and front-to-back
- **Critical**: Tilted horizons are hard to fix!

---

### 2. Camera Settings (MANUAL MODE!)

**Aperture**: f/8-f/11
- Sweet spot for sharpness
- Good depth of field
- Avoids diffraction

**Shutter Speed**: Set for proper exposure
- Use histogram, not LCD
- Consistent across all shots

**ISO**: Lowest possible (100-400)
- Minimize noise
- Maximum dynamic range

**White Balance**: Manual (5500K or custom)
- ❌ Auto WB = color shifts between shots
- ✅ Fixed WB = consistent colors

**Focus**: Manual focus
- Focus 1/3 into scene (hyperfocal distance)
- Lock focus, don't refocus between shots
- Use Live View to verify sharpness

**Shoot RAW**: Maximum editing flexibility

---

### 3. Overlap Each Shot

**30-40% overlap** between adjacent shots:

```
Shot 1: [--------]
Shot 2:     [--------]
Shot 3:         [--------]
Shot 4:             [--------]
```

**Why overlap?**:
- Gives stitching software reference points
- Compensates for parallax errors
- Allows better blending

**How to overlap**:

1. Note landmark at right edge of frame
2. Move camera so landmark is at left 1/3 of next frame
3. Shoot
4. Repeat

---

### 4. Shooting Order

**Horizontal panorama**:
- Start left → right (or right → left)
- Keep consistent direction

**Vertical panorama** (multiple rows):
- Top row: Left → right
- Second row: Right → left (opposite direction)
- Bottom row: Left → right
- **Why alternate?**: Minimizes time, keeps exposure consistent

---

### 5. Test Shot Sequence

**Before committing**:

1. Shoot quick test panorama
2. Check overlap on LCD
3. Verify exposure consistency
4. Adjust if needed
5. Shoot final panorama

---

## 🖥️ Stitching in Lightroom

### Method 1: Lightroom Classic (Easiest)

**Steps**:

1. Import all panorama shots
2. Select all images (Cmd/Ctrl + Click)
3. Right-click → Photo Merge → Panorama (Cmd/Ctrl + M)
4. Choose projection:

   - **Spherical**: Most common, natural look
   - **Cylindrical**: Landscapes with horizontal lines
   - **Perspective**: Architecture (keeps lines straight)

5. Check **Auto Crop** (removes empty edges)
6. Click **Merge**

**Result**: Single DNG file (editable like any RAW)

---

### Method 2: Photoshop (More Control)

**Steps**:

1. File → Automate → Photomerge
2. Add Files → Browse for panorama shots
3. Layout:

   - **Auto**: Let Photoshop decide
   - **Cylindrical**: For landscapes
   - **Spherical**: For wide panoramas
   - **Perspective**: For architecture

4. Check **Blend Images Together**
5. Check **Vignette Removal** (if using wide-angle lens)
6. Click **OK**
7. Wait 1-5 minutes (depends on file size)

**Result**: Multi-layer PSD file (flatten later)

---

### Method 3: PTGui (Professional)

**Why PTGui** ($100-200)?:
- Handles difficult panoramas (moving subjects)
- Manual control point editing
- Gigapixel support
- Masking tools (remove people)

**Steps**:

1. Load images
2. Align images (automatic)
3. Create panorama
4. Optimize
5. Export TIFF/JPEG

---

## 🛠️ Fixing Common Issues

### Problem 1: Curved Horizons

**Cause**: Camera tilted during shooting

**Fix in Lightroom**:

1. Select panorama
2. Crop tool (R)
3. Enable **Guided Upright**
4. Draw line along horizon
5. Lightroom straightens

**Prevention**: Use bubble level, tripod

---

### Problem 2: Color/Exposure Shifts

**Cause**: Auto settings changed between shots

**Fix in Lightroom**:

1. Before stitching, select all shots
2. Match exposure:

   - Adjust first image
   - Copy settings (Cmd/Ctrl + C)
   - Paste to all others (Cmd/Ctrl + V)

3. Now stitch

**Prevention**: Shoot manual mode, lock WB

---

### Problem 3: Parallax Errors (Ghosting)

**Cause**: Camera not rotated around nodal point

**Symptoms**: Objects at different distances appear doubled

**Fix in Photoshop**:

1. After Photomerge, use layer masks
2. Paint out ghosted areas
3. Blend manually

**Prevention**: Use panoramic head, rotate around nodal point

**Nodal point**: Optical center of lens (where light converges)

---

### Problem 4: Moving Subjects (People, Cars)

**Cause**: Subject moved between shots

**Fix in PTGui**:
- Use **Masking** to hide subject in some shots
- Software blends from shots without subject

**Fix in Photoshop**:

1. After merge, clone stamp tool
2. Remove duplicate people/cars

**Prevention**: Shoot when scene is empty, or embrace movement (artistic effect)

---

## 🎨 Editing Panoramas

### 1. Crop & Straighten

**After stitching**, panorama has irregular edges:

1. Crop tool (R in Lightroom)
2. Drag corners to remove empty areas
3. Keep composition strong (rule of thirds)

---

### 2. Adjust Exposure & Contrast

**Common adjustments**:
- Exposure: +0.3 to +0.7 (brighten)
- Contrast: +20 to +30
- Highlights: -30 to -50 (recover sky)
- Shadows: +30 to +50 (lift foreground)
- Whites: +10 to +20
- Blacks: -10 to -20

---

### 3. Enhance Sky

**Graduated filter** (M in Lightroom):

1. Drag from top down to horizon
2. Lower exposure: -0.5 to -1.0
3. Increase contrast: +20
4. Boost blues/cyans (HSL panel)

**Result**: Dramatic sky, separates from foreground

---

### 4. Sharpening (Critical for Panoramas!)

**Detail panel**:
- **Amount**: 60-80 (higher than normal)
- **Radius**: 1.0-1.5
- **Detail**: 30-40
- **Masking**: Hold Alt while dragging, mask smooth areas (sky)

**Why more sharpening?**: Stitching slightly softens image

---

### 5. Final Touches

- **Vibrance**: +20 to +40 (boost colors naturally)
- **Clarity**: +10 to +20 (midtone contrast)
- **Dehaze**: +10 to +30 (if hazy day)
- **Vignette**: -10 to -20 (darken edges, draw eye to center)

---

## 📐 Panoramic Head Setup (Eliminate Parallax)

### What is Parallax?

**Example**: Hold finger in front of face, close one eye, then other
- Finger appears to "jump" relative to background
- Same happens if camera rotates around tripod mount instead of lens nodal point

**Solution**: Rotate camera around **nodal point** (optical center of lens)

---

### Finding Nodal Point

**Setup**:

1. Place two objects at different distances (e.g., pole 3m away, tree 10m away)
2. Align them vertically in viewfinder

**Test**:

1. Pan camera left and right
2. If objects shift relative to each other → Wrong rotation point
3. Adjust panoramic head forward/backward
4. Test again until objects stay aligned

**Once found**: Lock position, mark it (for future shoots with same lens)

---

### Popular Panoramic Heads

| Model | Price | Features | Best For |
|-------|-------|----------|----------|
| **Nodal Ninja 3 MKII** | $150 | Entry-level, adjustable | Beginners |
| **Nodal Ninja 5** | $300 | Heavy-duty, precise | Enthusiasts |
| **Really Right Stuff PG-02** | $600 | Precision machined, Arca-Swiss | Professionals |
| **GigaPan Epic Pro** | $900 | Motorized, gigapixel | Extreme panoramas |

**Budget alternative**: 2-way ball head + manual indexing (~$80)

---

## 🌍 Advanced: 360° Spherical Panoramas

### Shooting Technique

**Equipment needed**:
- Fisheye lens (8-15mm) OR
- Ultra-wide lens (16-24mm)
- Panoramic head with indexing marks

**Shot pattern** (with 16mm lens):
- **4 rows**:
  - Zenith (straight up): 1 shot
  - Top row: 6-8 shots around
  - Middle row: 6-8 shots around
  - Bottom row: 6-8 shots around
  - Nadir (straight down): 1 shot (with tripod visible)
- **Total**: 20-26 shots

**With fisheye (8mm)**:
- 2 rows: 6 shots around × 2 rows = 12 shots
- + Zenith + Nadir = 14 shots total

---

### Stitching Software

**PTGui** (best for 360°):
- Auto-detects fisheye lens
- Creates equirectangular projection
- Exports for Facebook 360, VR headsets

**Hugin** (free alternative):
- Open-source, powerful
- Steeper learning curve

---

### Remove Tripod from Nadir

**Method 1: Patch tool** (Photoshop):

1. Export 360° panorama as flat image
2. Clone stamp tool over tripod
3. Re-import to 360° viewer

**Method 2: Take extra shot**:

1. After panorama sequence, remove tripod
2. Handheld shot of ground directly below
3. Stitch this shot into nadir position

---

## 🚀 Extreme: Gigapixel Panoramas

### What is Gigapixel?

**Resolution comparison**:
- Normal photo: 24 megapixels (6000 × 4000)
- Panorama: 100-300 megapixels (3-5 shots)
- **Gigapixel**: 1,000-10,000+ megapixels (1-10 billion pixels!)

**Example**: 5 gigapixel cityscape = 100 shots with 70-200mm lens

---

### Equipment

**Essential**:
- Telephoto lens (70-200mm or longer)
- Sturdy tripod (no wind shake!)
- Motorized panoramic head ($500-2,000)
  - GigaPan Epic Pro
  - Clauss Rodeon
- Remote shutter release
- Laptop (preview progress)

---

### Shooting Process

**1. Compose scene** with telephoto lens

**2. Calculate shot grid**:
- GigaPan calculates automatically
- Example: 70-200mm @ 200mm
  - 10 shots across × 6 shots vertical = 60 shots
  - With 3 rows of exposure brackets = 180 shots total!

**3. Set camera**:
- Manual mode
- Manual focus (focus 1/3 into scene)
- Aperture: f/8-f/11
- ISO: 100-200
- Shoot RAW

**4. Start automated sequence**:
- GigaPan rotates, triggers shutter automatically
- Takes 30 min to 2 hours
- **Don't touch anything!**

---

### Stitching

**PTGui Pro** or **Autopano Giga** (discontinued but still available):

1. Load all 60-1000 images
2. Auto-align (takes 1-4 hours on powerful PC!)
3. Create panorama (requires 32-64 GB RAM)
4. Export as TIFF (10-50 GB file!)

**Hardware needed**:
- 32-64 GB RAM minimum
- SSD storage (hundreds of GB)
- Powerful CPU (Ryzen 9 or Intel i9)
- Processing time: 4-24 hours

---

### Viewing Gigapixels

**Zoom.it** (Microsoft):
- Upload to zoom.it
- Creates zoomable viewer
- Share link

**Own website**: 
- Use **OpenSeadragon** library (free)
- Host tiled images
- Allows deep zoom

**Example uses**:
- City tourism sites
- Real estate (ultra-detailed property views)
- Art museums (examine paintings)
- Scientific documentation

---

## 💰 Monetize Panoramas

### 1. Stock Photography

**Getty Images / Alamy**:
- Panoramas sell for $50-500 each
- Cityscapes, landmarks popular
- Exclusive content = higher prices

**Shutterstock / Adobe Stock**:
- $5-50 per download
- Volume game (upload hundreds)

---

### 2. Fine Art Prints

**Panoramas are impressive as large prints**:
- 24" × 72" canvas: Sell for $200-600
- 40" × 120" metal print: $500-1,500
- Edition prints (limited series)

**Where to sell**:
- Own website
- Etsy (with mockups)
- Local galleries
- Art fairs

---

### 3. Real Estate / Commercial

**Virtual tours**:
- 360° panoramas for property listings
- $200-500 per property
- Hotels, restaurants, businesses

**Architectural photography**:
- Buildings, interiors
- $500-2,000 per project
- Architects, developers, magazines

---

### 4. Gigapixel Services

**Custom gigapixel panoramas**:
- Cityscapes: $1,000-5,000
- Stadiums: $2,000-10,000
- Special events: $1,500-5,000

**Sell prints** from gigapixel:
- Customers choose section to print
- Print any size (cropped from gigapixel source)
- Premium pricing ($500-2,000 per print)

---

## 📏 Aspect Ratios for Panoramas

**Common panorama ratios**:
- **2:1** (e.g., 6000 × 3000) - Classic panorama
- **3:1** (e.g., 9000 × 3000) - Wide panorama
- **5:1** or wider - Extreme panorama

**Print sizes**:
- 20" × 60" (1:3 ratio)
- 24" × 72" (1:3 ratio)
- 30" × 90" (1:3 ratio)
- 40" × 120" (1:3 ratio)

---

## 🎯 Practice Challenges

**Week 1**: 3-Shot Horizontal
- Use 24-50mm lens
- Landscape at sunset
- Stitch in Lightroom

**Week 2**: 5-Shot Cityscape
- Use tripod
- Manual mode, consistent exposure
- Edit with graduated filter on sky

**Week 3**: Vertical Panorama
- 2 rows × 4 shots = 8 shots
- Tall building or mountain
- Stitch in Photoshop

**Week 4**: 360° Spherical
- 20-30 shots
- Use PTGui
- Upload to Facebook 360

---

## 📚 Resources

**Software**:
- **Lightroom Classic** (stitching built-in)
- **Photoshop** (Photomerge)
- **PTGui** ($100-200) - Professional
- **Hugin** (free) - Open-source
- **Autopano Giga** (discontinued but findable)

**YouTube**:
- Thomas Heaton (landscape panoramas)
- Serge Ramelli (cityscape panoramas)
- Photographing The World (gigapixels)

**Gear**:
- Nodal Ninja (panoramic heads)
- Really Right Stuff (precision heads)
- GigaPan (motorized heads)

---

**🌅 Capture vistas that take their breath away!** 📸
