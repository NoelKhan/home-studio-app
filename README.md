# 📸 Home Studio Photography Guide & Planner

A comprehensive web application for planning portfolio photoshoots in home apartment settings with a Canon 550D camera. This guide covers equipment assessment, lighting setups, posing techniques, backgrounds, and space optimization for photography enthusiasts with limited space.

## Features

### 🎯 Equipment Assessment

- Canon EOS 550D (Rebel T2i) detailed specifications
- Recommended lenses with use cases and price ranges
- Essential accessories for home studio work
- Budget-tier equipment recommendations ($0 - $1000+)
- Equipment readiness scoring and next purchase recommendations

### 💡 Lighting Setups

- 12+ professional lighting configurations
- Natural light techniques (window light, golden hour, overcast)
- One-light setups (ring light, LED panels, bounce flash)
- Two-light and multi-light configurations
- Apartment-specific lighting guides by space size
- Problem-solving for common lighting challenges
- Noise limitation guidance for sound-sensitive apartments
- Budget lighting options from free to professional

### 🎭 Poses & Posing Guide

- 30+ flattering poses organized by genre:
  - Portraits (headshots, classic, profile, 3/4 view)
  - Couples photography
  - Product photography
  - Self-portraits
  - Lifestyle photography
- Genre-specific photography guides
- Flattering tips for each pose
- Focus point recommendations
- Small space pose strategies

### 🎨 Backgrounds & Backdrops

- 20+ backdrop options:
  - Professional seamless backgrounds
  - DIY backdrop tutorials with materials & instructions
  - Natural apartment backgrounds
  - Virtual/digital backgrounds
- 6 detailed DIY backdrop guides
- Space optimization tips
- Furniture-as-props ideas

### 📐 Space Planning

- Apartment-specific setups (studio, 1-bed, 2-bed)
- Equipment recommendations per space type
- Equipment storage solutions
- Natural light maximization strategies
- Creative apartment furniture usage

### 📋 Portfolio Shoot Planner

- Interactive shoot planning tool
- Select genre, apartment size, lighting, backgrounds, poses
- Real-time plan summary
- Export shoot plans as JSON
- Recommended equipment lists

## Tech Stack

- **Framework**: Next.js 16 with TypeScript
- **Styling**: Tailwind CSS
- **Runtime**: Node.js
- **Package Manager**: npm

## Installation & Setup

1. **Navigate to the project:**

   ```bash
   cd home-studio-app
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Run development server:**

   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Home dashboard
│   ├── equipment/page.tsx    # Equipment assessment
│   ├── lighting/page.tsx     # Lighting setups
│   ├── poses/page.tsx        # Poses guide
│   ├── backgrounds/page.tsx  # Backgrounds & DIY
│   ├── space-planning/page.tsx
│   ├── shoot-planner/page.tsx
│   ├── layout.tsx
│   └── globals.css
├── data/
│   ├── equipment.ts
│   ├── lighting.ts
│   ├── poses.ts
│   └── backgrounds.ts
└── types/
    └── index.ts
```

## Quick Start

1. **Review Equipment** - Check Canon 550D specs and lens recommendations
2. **Plan Space** - Select your apartment size and layout
3. **Choose Genre** - Pick portrait, product, couple, or lifestyle
4. **Explore Lighting** - Select appropriate lighting setup
5. **Browse Poses** - Find flattering poses for your genre
6. **Select Background** - Choose or DIY your backdrop
7. **Create Shoot Plan** - Export complete plan with equipment list

## Build Commands

```bash
# Development
npm run dev

# Build
npm run build

# Production
npm run start

# Lint
npm run lint
```

## Canon 550D in Home Studio

The Canon 550D is ideal for apartment photography:

- ✅ Lightweight & compact
- ✅ Excellent 18MP sensor
- ✅ Articulating screen
- ✅ Full HD video capable
- ✅ Reliable and affordable
- ✅ Compatible with extensive lens ecosystem

## Budget Tiers

**Minimal ($100-200)** - Basic portrait setup
**Starter ($200-500)** - Ring light + backdrop
**Intermediate ($500-1000)** - Multi-light system

## Space-Optimized Features

- All poses adjusted for apartment constraints
- Equipment recommendations for limited space
- Noise-aware lighting guidance
- Natural light utilization
- DIY solutions with minimal materials
- Furniture reuse strategies

---

**Home Studio Photography Guide v1.0** - Optimize your apartment for photography.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
