# Generate Favicons for LaunchLayer

## Quick Options

### Option 1: Use AI (Gemini Pro / ChatGPT / DALL-E) ✅ Recommended for Design

**Prompt to use:**
```
Create a modern, minimalist logo for "LaunchLayer" - a SaaS platform. 
The logo should be:
- Simple geometric design
- Use blue gradient (#2563FF to #1E40AF)
- Include an "L" letter or rocket/launch symbol
- Modern, professional, tech-forward
- Suitable for favicon (32x32px)
- SVG format preferred
- Clean, minimal, works at small sizes
```

**Then:**
1. Generate the logo
2. Export as SVG
3. Use https://realfavicongenerator.net/ to create all favicon formats
4. Replace files in `public/` folder

### Option 2: Use Online Logo Generators

**Free Tools:**
- **Canva** (https://canva.com) - Free, easy to use
- **LogoMaker** (https://logomaker.com) - Free logo generator
- **Hatchful** (https://hatchful.shopify.com) - Free, by Shopify

**Steps:**
1. Create logo with "LaunchLayer" text
2. Export as PNG/SVG
3. Use favicon generator to create all sizes

### Option 3: Use Design Tools

**Professional:**
- **Figma** (https://figma.com) - Free, browser-based
- **Adobe Illustrator** - Paid, professional
- **Inkscape** (https://inkscape.org) - Free, open source

### Option 4: Use the Simple SVG I Created

I've created a basic SVG logo in `public/icon.svg`. You can:
1. Customize it (colors, design)
2. Use it as-is
3. Generate favicons from it

## Generate All Favicon Formats

Once you have your logo (SVG or PNG):

1. **Go to**: https://realfavicongenerator.net/
2. **Upload** your logo (SVG or high-res PNG)
3. **Configure**:
   - iOS: Enable
   - Android: Enable
   - Windows: Enable
   - Safari: Enable
4. **Download** the package
5. **Extract** and replace files in `public/`:
   - `icon.svg`
   - `icon-32x32.png` (rename to `icon-light-32x32.png`)
   - `icon-dark-32x32.png` (create dark version)
   - `apple-touch-icon.png` (rename to `apple-icon.png`)

## Recommended Logo Specs

- **Size**: 512x512px minimum (for favicon generation)
- **Format**: SVG (scalable) or PNG (high-res)
- **Colors**: 
  - Primary: #2563FF (blue)
  - Secondary: #1E40AF (darker blue)
  - Background: Transparent or white
- **Style**: Modern, minimal, tech-forward
- **Works at**: 16x16px (favicon) to 200x200px (app icon)

## Quick AI Prompt Variations

### For Gemini Pro:
```
Design a modern SaaS logo for "LaunchLayer" - a platform for building web applications. 
Create a minimalist icon that combines:
- An "L" letterform
- A rocket or upward arrow (representing launch/growth)
- Blue gradient (#2563FF to #1E40AF)
- Clean, geometric shapes
- Works as favicon (readable at 16x16px)
Export as SVG with transparent background.
```

### For DALL-E / Midjourney:
```
Minimalist tech logo, "L" letter with rocket accent, blue gradient, 
modern SaaS style, clean geometric design, favicon-friendly, 
vector style, professional, tech startup aesthetic
```

## Files to Replace

After generating favicons, replace these in `public/`:
- `icon.svg` - Main SVG icon
- `icon-light-32x32.png` - Light mode favicon
- `icon-dark-32x32.png` - Dark mode favicon  
- `apple-icon.png` - Apple touch icon

## Testing

After replacing files:
```bash
pnpm dev
# Visit http://localhost:3000
# Check browser tab for favicon
# Test in dark/light mode
```

