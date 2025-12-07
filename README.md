# LaunchLayer – Enterprise SaaS Landing Page Template

Premium Next.js 16 + Tailwind CSS landing page template for SaaS, AI tools, and developer platforms.

## ✨ Features

### Previews

<div align="center">
  <img src="public/screenshots/landing-desktop.png" alt="Landing Page" width="800" />
</div>

<div align="center"> 
  <img src="public/screenshots/dashboard.png" alt="Dashboard" width="400" />
  <img src="public/screenshots/auth.png" alt="Auth Page" width="400" />
</div>

### Landing Page Sections
- **Hero section** with stats and dual CTAs
- **Features grid** (6 cards with hover effects)
- **Product interface preview** with tabs (Dashboard, Analytics, Team)
- **Pricing section** with monthly/annual toggle
- **Feature comparison table**
- **Testimonials carousel** (5 testimonials)
- **FAQ accordion** (6 questions)
- **Footer** with product/company/resources/legal links

### Additional Pages
- **Auth pages**: Sign in / Sign up / Forgot password
- **Dashboard preview** page with sidebar, stats cards, and charts
- **Docs layout** page with sidebar navigation

### Hero Layout Variants
- **Default**: Centered text with gradient orbs
- **Split**: Left text, right screenshot
- **Background Image**: Full-width screenshot behind heading

Switch between variants via `config/layout.ts`:
```typescript
export const layoutConfig = {
  heroVariant: "default" | "split" | "backgroundImage",
}
```

### Configuration System
All content is configurable through central config files:
- `config/site.ts` - Site name, tagline, features, pricing, testimonials, FAQs
- `config/navigation.ts` - Navigation links
- `config/theme.ts` - Color tokens for dark/light mode
- `config/layout.ts` - Layout preferences (hero variant, etc.)

### Design System
- **Premium color scheme** optimized for both dark and light modes
- **High contrast** - No washed out grays in light mode
- **Consistent spacing** - Unified spacing scale across all sections
- **Smooth animations** - Framer Motion powered transitions
- **Responsive design** - Mobile-first, fully responsive
- **Accessibility** - ARIA labels, semantic HTML

## 🛠 Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS 4** with custom theme
- **ShadCN UI** - 50+ accessible components
- **Framer Motion** - Smooth animations
- **Lucide React** - Icon library
- **Vercel Analytics** - Built-in analytics

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd LaunchLayer
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start development server**
   ```bash
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
pnpm build
pnpm start
```

## 📁 Project Structure

```
LaunchLayer/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Landing page
│   ├── signin/            # Auth pages
│   ├── signup/
│   ├── forgot-password/
│   ├── dashboard-preview/ # Dashboard preview
│   ├── docs/              # Documentation page
│   └── globals.css        # Global styles & theme
├── components/            # React components
│   ├── sections/          # Section components
│   │   └── hero/          # Hero variants
│   ├── ui/                # ShadCN UI components
│   └── ...                # Other sections
├── config/                # Configuration files
│   ├── site.ts            # Site content config
│   ├── navigation.ts      # Navigation links
│   ├── theme.ts           # Theme tokens
│   └── layout.ts          # Layout config
├── lib/                   # Utilities
└── public/                # Static assets
```

## ⚙️ Configuration

### Customize Site Content

Edit `config/site.ts` to update:
- Site name and tagline
- Features, pricing plans
- Testimonials and FAQs
- Footer links

### Customize Navigation

Edit `config/navigation.ts`:
```typescript
export const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  // Add your links
]
```

### Customize Theme

Edit `config/theme.ts` for color tokens:
```typescript
export const theme = {
  primary: "#2563FF",
  dark: { /* dark mode colors */ },
  light: { /* light mode colors */ },
}
```

### Switch Hero Variant

Edit `config/layout.ts`:
```typescript
export const layoutConfig = {
  heroVariant: "default" | "split" | "backgroundImage",
}
```

## 🎨 Theme Customization

The template uses CSS variables for theming. Colors are defined in `app/globals.css`:

### Dark Mode (Default)
- Background: `#020617`
- Card: `rgba(255,255,255,0.03)`
- Border: `rgba(255,255,255,0.1)`
- Text Primary: `#FFFFFF`
- Text Secondary: `#9CA3AF`

### Light Mode
- Background: `#F9FAFB`
- Card: `#FFFFFF`
- Border: `rgba(0,0,0,0.08)`
- Text Primary: `#0A0A0A`
- Text Secondary: `#4A4A4A`

### Primary Color
- Primary: `#2563FF` (Premium blue)

## 📱 Responsive Design

The template is fully responsive with breakpoints:
- Mobile: `< 640px`
- Tablet: `640px - 1024px`
- Desktop: `> 1024px`

## 🔧 Development

### Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

### Adding New Sections

1. Create component in `components/`
2. Add to `app/page.tsx`
3. Optionally add config to `config/site.ts`

### Adding New Hero Variant

1. Create component in `components/sections/hero/`
2. Export from `components/sections/hero/index.tsx`
3. Add to `heroVariants` object
4. Update `config/layout.ts` type

## 📄 License

MIT License - See [LICENSE](LICENSE) file for details.

## 🤝 Support

For questions or issues, please open an issue on GitHub.

## 🚀 Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions for:
- Vercel (Recommended)
- Netlify
- AWS Amplify
- Docker
- Static Export

## 🎯 What Makes This Template Special

1. **Fully Configurable** - All content in config files, not hardcoded
2. **Multiple Hero Variants** - 3 different hero layouts to choose from
3. **Complete SaaS Pages** - Auth, dashboard, and docs pages included
4. **Premium Design** - Linear/Vercel/Framer style quality
5. **Production Ready** - TypeScript, accessibility, responsive
6. **Easy to Customize** - Clear structure, well-documented

---

Built with ❤️ using Next.js and Tailwind CSS

