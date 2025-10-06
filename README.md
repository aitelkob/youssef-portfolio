# Youssef Aitelkob - Portfolio Website

A modern, responsive portfolio website built with Next.js, Tailwind CSS, and TypeScript. Showcasing machine learning and AI engineering projects with interactive demos and case studies.

## 🚀 Features

- **Modern Design**: Clean, professional layout with dark/light mode support
- **Interactive Elements**: Animated SVG pipeline, particle background, smooth transitions
- **Case Studies**: Detailed project showcases with MDX support
- **Responsive**: Mobile-first design that works on all devices
- **SEO Optimized**: Structured data, sitemap, and meta tags
- **Performance**: Optimized for speed and Core Web Vitals

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS v4
- **Language**: TypeScript
- **Content**: MDX for case studies and blog posts
- **Animations**: Framer Motion (ready to add)
- **Deployment**: Vercel-ready

## 📁 Project Structure

```
youssef-portfolio/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── projects/          # Project pages
│   ├── expertise/         # Skills page
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── blog/              # Blog pages
│   └── api/               # API routes
├── components/            # React components
├── content/              # MDX content
│   ├── projects/         # Project case studies
│   └── blog/             # Blog posts
├── lib/                  # Utility functions
└── styles/               # Global styles
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/youssefaitelkob/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Content Management

### Adding New Projects

1. Create a new MDX file in `content/projects/`:
```mdx
# Project Name

**Role:** Your Role (Year)

## Challenge
Brief description of the problem.

## Solution
How you solved it.

## Impact
Results and metrics.

## Stack
Technologies used.
```

2. Add the project to `lib/projects.ts`:
```typescript
{
  slug: 'project-name',
  title: 'Project Name',
  excerpt: 'Brief description',
  tags: ['Tag1', 'Tag2'],
  metrics: [{ label: 'Metric', value: 'Value' }]
}
```

### Adding Blog Posts

1. Create a new MDX file in `content/blog/`:
```mdx
# Blog Post Title

Your blog post content here...
```

2. The blog post will automatically appear on the blog page.

## 🎨 Customization

### Colors and Theme

Edit `app/globals.css` to customize colors:
```css
:root {
  --background: #ffffff;
  --foreground: #171717;
  /* Add your custom colors */
}
```

### Typography

Update `styles/prose.css` for MDX content styling:
```css
.prose h1 {
  /* Custom heading styles */
}
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

### Environment Variables

Create a `.env.local` file for production:
```env
NEXT_PUBLIC_SITE_URL=https://youssefaitelkob.com
FORMSPREE_ENDPOINT=your_formspree_endpoint
```

## 📊 Performance

The site is optimized for performance with:
- Static generation where possible
- Image optimization
- Minimal JavaScript bundle
- Efficient CSS with Tailwind
- Core Web Vitals optimization

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Style

The project uses:
- ESLint for code linting
- Prettier for code formatting
- TypeScript for type safety

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Contact

- **Email**: youssef@aitelkob.com
- **LinkedIn**: [youssefaitelkob](https://linkedin.com/in/youssefaitelkob)
- **GitHub**: [youssefaitelkob](https://github.com/youssefaitelkob)

---

Built with ❤️ by Youssef Aitelkob