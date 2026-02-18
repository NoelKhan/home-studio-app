# Photoshop Compositing Techniques

## Layer Fundamentals

### Blend Modes Quick Reference

| Mode | Use Case |
|------|----------|
| Multiply | Darken, add shadows |
| Screen | Lighten, add light effects |
| Overlay | Contrast + Color boost |
| Soft Light | Subtle contrast |
| Color | Change hue without affecting luminosity |
| Luminosity | Change brightness without affecting color |

### Layer Masks 101

- White = Visible
- Black = Hidden
- Gray = Partially transparent
- Paint with soft black brush to hide edges

## Selection Techniques

### Subject Selection (AI)

1. Select → Subject (one click)
2. Refine with Select and Mask
3. Use "Refine Hair" brush for flyaways

### Color Range

1. Select → Color Range
2. Click on color to select
3. Adjust Fuzziness for tolerance
4. Great for: Skies, backgrounds, specific colors

### Channels Method (Advanced)

1. Open Channels panel
2. Find channel with most contrast
3. Duplicate that channel
4. Levels to push contrast to pure B&W
5. Ctrl+Click channel to load as selection

## Compositing Workflow

### Step 1: Match Perspective

- Use Free Transform (Ctrl+T)
- Enable Perspective mode
- Match vanishing points

### Step 2: Match Lighting

- Analyze light direction in background
- Add shadows using Multiply layer
- Add highlights using Screen layer
- Use Curves adjustment clipped to subject

### Step 3: Match Color

```
1. Create Curves Adjustment Layer
2. Clip to subject layer
3. Use eyedropper to sample shadow/midtone/highlight from background
4. Apply to corresponding tones in subject
```

### Step 4: Edge Blending

- Soften edges with Gaussian Blur on mask
- Use Refine Edge brush
- Add subtle fringing using Inner Glow

## Frequency Separation (Skin Retouching)

### Setup

1. Duplicate layer twice
2. Name: "Low Frequency" (color/tone)
3. Name: "High Frequency" (texture)

### Low Frequency Layer

- Gaussian Blur: Radius until texture disappears (~10-20px)

### High Frequency Layer

- Image → Apply Image
- Layer: Low Frequency
- Blending: Subtract
- Scale: 2, Offset: 128
- Set blend mode to Linear Light

### Retouching

- Clone/Heal on High Frequency for texture
- Use soft brush on Low Frequency for color evening

## Dodge and Burn

### Non-Destructive Method

1. New Layer → Fill with 50% Gray
2. Blend Mode: Soft Light
3. Paint with white to brighten
4. Paint with black to darken
5. Use low opacity brush (5-15%)

### What to D&B

- Lighten: Cheekbones, nose bridge, chin, forehead
- Darken: Sides of nose, jawline, eye sockets
