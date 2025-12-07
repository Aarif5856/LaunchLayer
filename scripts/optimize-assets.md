# Asset Optimization Guide

## Quick Fix: Remove Real Person Photos

The template now uses **initials-only avatars** by default (no images needed). This is:
- ✅ Legal (no licensing issues)
- ✅ Professional
- ✅ Fast loading
- ✅ Privacy-friendly

## Image Optimization Steps

### 1. Optimize Existing Images

Use one of these tools to compress images:

**Online Tools:**
- **TinyPNG** (https://tinypng.com/) - Free, up to 20 images
- **Squoosh** (https://squoosh.app/) - Free, open source
- **ImageOptim** (Mac) - Free desktop app

**Target Sizes:**
- Dashboard screenshots: < 200KB
- Team illustrations: < 200KB
- Icons: < 10KB

### 2. Convert to WebP (Optional but Recommended)

WebP format provides 25-35% better compression:

```bash
# Using cwebp (install via: npm install -g webp)
cwebp input.png -q 80 -o output.webp
```

### 3. Remove Unused Placeholder Files

These files can be safely deleted:
- `public/placeholder-logo.png`
- `public/placeholder-logo.svg`
- `public/placeholder-user.jpg`
- `public/placeholder.jpg`

Keep `placeholder.svg` as it's used as a fallback.

### 4. Replace Product Screenshots

**Option A: Use Generic Mockups**
- Create dashboard mockups in Figma/Sketch
- Use free mockup templates
- Ensure they're generic (no real data/brands)

**Option B: Use Placeholder Services**
- Use services like: https://via.placeholder.com/
- Or create simple gradient backgrounds

### 5. Create Custom Favicon

**Quick Favicon Generator:**
- https://realfavicongenerator.net/
- Upload your logo
- Download all formats
- Replace files in `public/`

## Recommended Asset Sources

### Free Stock Photos (Commercial Use Allowed):
- **Unsplash** (https://unsplash.com/) - Free, no attribution required
- **Pexels** (https://www.pexels.com/) - Free, no attribution required
- **Pixabay** (https://pixabay.com/) - Free, no attribution required

### Avatar Services (No Licensing Issues):
- **UI Avatars** (https://ui-avatars.com/) - Free API
- **DiceBear** (https://dicebear.com/) - Free, MIT license
- **Boring Avatars** (https://boringavatars.com/) - Free

### Icon Resources:
- **Lucide Icons** (already included) - MIT license
- **Heroicons** - MIT license
- **Tabler Icons** - MIT license

## Before Selling Checklist

- [ ] All images optimized (< 200KB)
- [ ] No real person photos (using initials)
- [ ] All product screenshots are generic/mockups
- [ ] Custom favicon created
- [ ] All unused placeholder files removed
- [ ] Test all images load correctly
- [ ] Verify mobile performance

## Quick Commands

```bash
# Check image sizes
Get-ChildItem -Path "public" -File | Where-Object {$_.Extension -match '\.(jpg|jpeg|png|gif)$'} | Select-Object Name, @{Name="Size(KB)";Expression={[math]::Round($_.Length/1KB,2)}}

# Remove unused placeholders (after verifying they're not used)
Remove-Item "public/placeholder-logo.png"
Remove-Item "public/placeholder-logo.svg"
Remove-Item "public/placeholder-user.jpg"
Remove-Item "public/placeholder.jpg"
```

