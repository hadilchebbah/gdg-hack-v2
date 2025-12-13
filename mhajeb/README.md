# Structura Landing Page

A modern, responsive landing page for the Structura learning platform built with [Next.js 14](https://nextjs.org) and [shadcn/ui](https://ui.shadcn.com).

## Features

- ✨ **Responsive Design** - Mobile, tablet, and desktop optimized
- 🎨 **Modern UI** - Built with shadcn/ui components and Tailwind CSS
- 📱 **Mobile Menu** - Smooth navigation for all screen sizes
- 🎯 **8 Complete Sections**:
  - Navigation with sticky header
  - Hero section with gradient background and animations
  - Features grid showcasing key benefits
  - About section with learning pathways
  - FAQ accordion with 6 expandable items
  - Contact section with form and info cards
  - Call-to-action section
  - Rich footer with social media links
- 📝 **Contact Form** - Functional form structure ready for backend integration
- 🎭 **Smooth Animations** - Gradient effects, transitions, and hover states

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui (Button, Card, Accordion, Input, Textarea)
- **Icons**: Lucide React
- **Language**: TypeScript

## Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation & Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the page.

The page auto-updates as you edit `app/page.tsx`.

## Project Structure

```
app/
├── layout.tsx          # Root layout
├── page.tsx           # Landing page (563 lines)
├── globals.css        # Global styles
├── learning/
│   └── page.tsx       # Learning page (example)
└── ...

public/
└── images/            # Place your images here
```

## Customization

### Updating Colors
All colors are defined as hex values in the Tailwind classes. Common colors:
- Primary: `#9810FA` and `#7F22FE` (purple gradient)
- Highlight: `#FFDF20` (yellow)
- Text: `#1E2939` (dark), `#364153` (medium)

### Adding Images
1. Place image files in `public/images/`
2. Replace emoji placeholders in `app/page.tsx` with:
   ```tsx
   <Image src="/images/your-image.png" alt="..." width={400} height={300} />
   ```

### Modifying Sections
Edit the data arrays in `app/page.tsx`:
- `faqs` - FAQ items (questions and answers)
- `features` - Feature cards (title, description, icon)
- `aboutItems` - About section cards

### Contact Form
The form is ready for backend integration. To enable submissions:
1. Create an API route: `app/api/contact/route.ts`
2. Add form submission handler in `app/page.tsx`
3. Integrate with your email service (SendGrid, Brevo, etc.)

## Building & Deployment

### Local Build
```bash
npm run build
npm run start
```

### Deploy on Vercel (Recommended)
```bash
vercel deploy
```

Or connect your GitHub repo to Vercel for automatic deployments.

### Other Platforms
- **Netlify**: Connect your repo for automatic CI/CD
- **Docker**: Standard Next.js Docker setup
- **Traditional Hosting**: Build and deploy static assets

For more details, see [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).

## Component Details

### Page Sections
- **Navigation** (103-137 lines): Sticky header with mobile menu toggle
- **Hero** (139-270 lines): Large gradient background with CTA buttons and stats
- **Features** (272-295 lines): 3-column responsive grid
- **About** (297-330 lines): 2x2 responsive grid
- **FAQ** (332-346 lines): Accordion component with expandable items
- **Contact** (348-390 lines): Info cards and contact form
- **CTA** (392-410 lines): Call-to-action section
- **Footer** (412-563 lines): Multi-column layout with social links

## Documentation

For more detailed information, see:
- `LANDING_PAGE_SETUP.md` - Complete setup guide
- `COMPLETE_LANDING_PAGE_GUIDE.md` - Feature breakdown and customization

## Learn More

- [Next.js Documentation](https://nextjs.org/docs) - Features and API
- [shadcn/ui Documentation](https://ui.shadcn.com) - Component library
- [Tailwind CSS](https://tailwindcss.com) - Styling framework
- [Lucide Icons](https://lucide.dev) - Icon library

## Support

Need help? Check the documentation files or refer to the original design mockup included with the project.
