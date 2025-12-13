# Structura 🎮

**Master Algorithms Through Interactive Learning**

Structura is a gamified, interactive platform designed to make learning data structures and algorithms engaging, intuitive, and effective. With drag-and-drop challenges, visual explanations, and comprehensive progress tracking, Structura transforms algorithm learning from boring to exciting.

## ✨ Features

### 🎯 Core Features
- **Drag & Drop Learning**: Arrange algorithm steps visually to understand execution flow
- **Progress Tracking**: Track your learning journey with levels, stars, and achievements
- **Gamified Experience**: Earn XP, unlock levels, and compete on leaderboards
- **Interactive Challenges**: Solve real-time problems with instant feedback
- **Visual Explanations**: See algorithms in action with animated visualizations
- **Mobile Friendly**: Learn on any device, anywhere, anytime

### 🌍 Multilingual Support
- **English** (English)
- **French** (Français)
- **Arabic** (العربية) with RTL support
- Language preference saved to browser storage
- Instant language switching without page reload

### 📚 Learning Content
- **10 Core Algorithm Lessons**:
  - Sorting Algorithms (Bubble Sort, Quick Sort, Merge Sort)
  - Searching Algorithms (Linear Search, Binary Search)
  - Graph Algorithms (BFS, DFS, Dijkstra)
  - Dynamic Programming (Fibonacci, Longest Common Subsequence)
  
- **Interactive Lessons**: Drag-and-drop instruction ordering with instant feedback
- **Algorithm Visualization**: See step-by-step execution of algorithms
- **Progress Tracking**: Complete lessons to unlock new levels

### 💻 Interactive Mode
- **Multiple Challenge Types**:
  - 🔄 Drag & Drop challenges
  - 🎯 Multiple Choice questions
  - ✍️ Fill in the Blank
  - 🔗 Matching Concepts
  
- **Real-time Feedback**: Immediate validation and explanations
- **Streak System**: Maintain your learning momentum
- **Level Progression**: Advance through difficulty levels

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Clone the repository**:
```bash
git clone https://github.com/hadilchebbah/gdg-hack-v2.git
cd gdg-hack-v2/mhajeb
```

2. **Install dependencies**:
```bash
npm install
```

3. **Start the development server**:
```bash
npm run dev
```

4. **Open in browser**:
Navigate to `http://localhost:3000`

### Build for Production
```bash
npm run build
npm start
```

## 📁 Project Structure

```
mhajeb/
├── app/
│   ├── page.tsx                 # Landing page
│   ├── layout.tsx               # Root layout with LanguageProvider
│   ├── globals.css              # Global styles
│   ├── interactive/
│   │   └── page.tsx             # Interactive challenges page
│   └── learning/
│       ├── page.tsx             # Learning dashboard
│       ├── lessons/
│       │   └── page.tsx         # Lesson content & drag-drop interface
│       │   └── [lessonId]/
│       │       └── page.tsx     # Individual lesson page
│       └── lessons/
│           └── page.tsx         # Lessons listing
│
├── components/
│   ├── language-switcher.tsx    # Language selection dropdown (🌐)
│   ├── navigation.tsx           # Main navigation with logo & links
│   └── ui/
│       ├── accordion.tsx        # Accordion component (for FAQ)
│       ├── button.tsx           # Button component
│       ├── card.tsx             # Card component
│       ├── input.tsx            # Input component
│       └── textarea.tsx         # Textarea component
│
├── lib/
│   ├── language-context.tsx     # Language state management & RTL support
│   ├── translations.ts          # Translation dictionary (EN, FR, AR)
│   └── utils.ts                 # Utility functions
│
├── public/
│   └── images/                  # Static assets
│
├── package.json                 # Project dependencies
├── tsconfig.json                # TypeScript configuration
├── next.config.ts               # Next.js configuration
├── tailwind.config.ts           # Tailwind CSS configuration
├── postcss.config.mjs           # PostCSS configuration
└── eslint.config.mjs            # ESLint configuration
```

## 🌐 Multilingual Implementation

### How Language Switching Works

1. **Language Context Provider** (`lib/language-context.tsx`):
   - Global state management for current language
   - localStorage persistence
   - Automatic RTL/LTR direction updates

2. **Translation System** (`lib/translations.ts`):
   - Centralized translation dictionary
   - Supports: English, French, Arabic
   - 600+ translation keys organized by page

3. **Language Switcher Component** (`components/language-switcher.tsx`):
   - Globe icon (🌐) in navigation
   - Dropdown with language options
   - Flags: 🇬🇧 English, 🇫🇷 Français, 🇸🇦 العربية

4. **Usage in Components**:
```tsx
import { useLanguage } from '@/lib/language-context';
import { translations } from '@/lib/translations';

export default function MyComponent() {
  const { language } = useLanguage();
  const t = translations[language];
  
  return <h1>{t.landing.tagline}</h1>;
}
```

### Adding New Translations

1. Open `lib/translations.ts`
2. Add new key to all three language objects (en, fr, ar):
```typescript
export const translations = {
  en: {
    landing: {
      newFeature: 'New Feature',
      // ...
    }
  },
  fr: {
    landing: {
      newFeature: 'Nouvelle Fonctionnalité',
      // ...
    }
  },
  ar: {
    landing: {
      newFeature: 'ميزة جديدة',
      // ...
    }
  }
}
```

3. Use in your component:
```tsx
<h2>{t.landing.newFeature}</h2>
```

## 📖 Pages Overview

### Landing Page (`/`)
- Hero section with call-to-action
- Features showcase
- About Structura
- FAQ section
- Contact form
- Testimonials
- Footer with links

### Learning Dashboard (`/learning`)
- Current level display
- Progress overview
- Lesson cards with status (locked/in-progress/completed)
- Achievement badges
- Quick stats (algorithms learned, completion %)

### Lessons (`/learning/lessons`)
- All 10 algorithm lessons
- Categorized by type (Sorting, Searching, Graph, DP)
- Lesson details and prerequisites
- Start lesson button

### Lesson Detail (`/learning/lessons/[lessonId]`)
- Algorithm explanation
- Visual representation
- **Drag-and-drop interface**: Arrange steps in correct order
- Submit and validation
- Next lesson button with unlocking
- Completion tracking

### Interactive Challenges (`/interactive`)
- Challenge carousel
- Multiple challenge types
- Real-time scoring
- Difficulty levels
- Leaderboard
- Achievement system

## 🎨 Design System

### Colors
- **Primary Purple**: `#9810FA`
- **Dark Purple**: `#8200DB`
- **Light Purple**: `#7F22FE`
- **Success Green**: `#00C950`
- **Dark Text**: `#1E2939`
- **Light Text**: `#4A5565`

### Typography
- **Font Family**: Inter (system fonts fallback)
- **Responsive**: Mobile-first approach
- **Accessibility**: WCAG compliant

### Components
- Built with Tailwind CSS
- Responsive design (mobile, tablet, desktop)
- Dark mode ready
- Accessible (ARIA labels, semantic HTML)

## 🔧 Technologies Used

### Frontend
- **Next.js 16**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **React Context API**: State management
- **Lucide Icons**: Icon library

### Development
- **Turbopack**: Fast bundler for Next.js
- **ESLint**: Code quality
- **Prettier**: Code formatting
- **PostCSS**: CSS preprocessing

## 📝 Available Scripts

```bash
# Development
npm run dev          # Start dev server (port 3000)

# Building
npm run build        # Build for production
npm run build:watch  # Build in watch mode

# Running
npm start           # Start production server

# Code Quality
npm run lint        # Run ESLint
npm run format      # Format code with Prettier
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Other Platforms
- **Netlify**: Push to GitHub and connect repository
- **Docker**: Create Dockerfile based on Next.js docs
- **Self-hosted**: Build and deploy with Node.js

## 📚 Learning Paths

### Beginner Path
1. Bubble Sort
2. Linear Search
3. Introduction to Graphs
4. Simple Fibonacci

### Intermediate Path
1. Quick Sort
2. Binary Search
3. BFS Traversal
4. Longest Common Subsequence

### Advanced Path
1. Merge Sort
2. Dijkstra's Algorithm
3. DFS Traversal
4. Complex DP Problems

## 🎯 Future Features

- [ ] User accounts and progress sync
- [ ] Competitive leaderboards
- [ ] Code editor integration
- [ ] Video tutorials
- [ ] Community discussions
- [ ] Mobile app (React Native)
- [ ] Offline mode
- [ ] Dark mode
- [ ] More algorithms (50+)
- [ ] Algorithm complexity analysis

## 🐛 Troubleshooting

### Dev Server Not Starting
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run dev
```

### Build Errors
```bash
# Check TypeScript errors
npx tsc --noEmit

# Check ESLint errors
npm run lint
```

### Language Not Switching
- Check browser console for errors
- Verify localStorage is enabled
- Clear browser cache and reload

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/AmazingFeature`)
2. Commit changes (`git commit -m 'Add AmazingFeature'`)
3. Push to branch (`git push origin feature/AmazingFeature`)
4. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Team

- **Developers**: Full-stack team
- **Designers**: UI/UX team
- **Content**: Algorithm experts
- **QA**: Testing team

## 💬 Support

For support, email support@structura.com or join our community.

---

**Built with ❤️ for learners worldwide**

**Current Version**: 1.0.0  
**Last Updated**: December 13, 2025  
**Status**: 🚀 Production Ready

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
