# Ajay B - Portfolio Website

A modern, production-ready portfolio website built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

🔗 **Live Portfolio**: [Deploy on Vercel/Netlify after setup]
🔗 **AI RAG Chatbot Demo**: [aisdk-rag-chatbot-five.vercel.app](https://aisdk-rag-chatbot-five.vercel.app)
🔗 **GitHub**: [github.com/AjayViki](https://github.com/AjayViki)
🔗 **LinkedIn**: [linkedin.com/in/ajay-balaraman-37274b223](https://www.linkedin.com/in/ajay-balaraman-37274b223/)

## 🚀 Tech Stack (Your Actual Skills)

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Static Export (ready for Vercel/Netlify)

## 📦 Project Structure

```
ajay-portfolio/
├── src/
│   ├── app/
│   │   ├── globals.css      # Global styles & Tailwind directives
│   │   ├── layout.tsx       # Root layout with SEO metadata
│   │   └── page.tsx         # Main page composing all sections
│   ├── components/
│   │   ├── Navbar.tsx       # Fixed navigation with scroll spy
│   │   ├── Hero.tsx         # Animated hero with AI project CTA
│   │   ├── About.tsx        # Professional summary & achievements
│   │   ├── Skills.tsx       # Categorized tech stack with icons
│   │   ├── Projects.tsx     # Filterable project showcase
│   │   ├── Experience.tsx   # Timeline work history
│   │   ├── Contact.tsx      # Contact links & quick facts
│   │   └── Footer.tsx       # Footer with social links
│   └── lib/
│       ├── utils.ts         # Utility functions (cn helper)
│       └── data.ts          # All your resume data
├── public/
│   ├── images/              # Add your project screenshots here
│   └── resume/
│       └── Ajay_B_Resume.pdf # Add your resume PDF here
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── postcss.config.js
```

## 🛠️ Setup & Run

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# 1. Navigate to project directory
cd ajay-portfolio

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev

# 4. Open http://localhost:3000
```

### Build for Production

```bash
npm run build
```

This creates a `dist/` folder with static files ready for deployment.

## 🚀 Deployment Options

### Option 1: Vercel (Recommended - Free)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Option 2: Netlify
1. Build the project: `npm run build`
2. Drag the `dist` folder to Netlify Drop

### Option 3: GitHub Pages
1. Push to GitHub
2. Enable GitHub Pages in repo settings
3. Set source to GitHub Actions or branch

## 📝 Customization Guide

### 1. Update Personal Data
Edit `src/lib/data.ts` to update:
- Personal info (name, email, phone, location)
- Skills (add new technologies)
- Projects (add new projects with descriptions)
- Experience (update job details)
- Achievements

### 2. Add Project Images
1. Take screenshots of your projects
2. Save them to `public/images/`
3. Reference them in project cards (update components)

### 3. Update Resume PDF
Replace `public/resume/Ajay_B_Resume.pdf` with your latest resume

### 4. Update Links
In `src/lib/data.ts`, update:
- `github`: Your actual GitHub URL
- `linkedin`: Your actual LinkedIn URL
- Project GitHub/demo URLs

### 5. Change Colors
Edit `tailwind.config.ts` to modify the color scheme:
```ts
colors: {
  primary: { ... },  // Your brand color
  dark: { ... },     // Background colors
}
```

## 🎯 SEO Optimized

The portfolio includes:
- Semantic HTML structure
- Meta tags for LinkedIn/Twitter cards
- Structured data ready for search engines
- Fast loading with static export
- Mobile responsive design

## ✨ Features

- **Smooth Scroll Navigation** with active section highlighting
- **Framer Motion Animations** - scroll-triggered reveals
- **Project Filtering** by category (AI, Full Stack, Frontend)
- **Private Source Badge** - gracefully handles company/client projects without public repos
- **AI Project Highlight** - prominent CTA to your RAG chatbot demo
- **Responsive Design** - works on all devices
- **Dark Theme** - professional developer aesthetic
- **Performance Optimized** - static export, minimal JS

## 📱 Sections Included

1. **Hero** - Name, title, tech stack badges, AI project CTA, resume download
2. **About** - Professional summary, education, availability, key achievements
3. **Skills** - Categorized tech stack with animated cards + AI specialization banner
4. **Projects** - 5 projects with filtering:
   - **AI RAG Chatbot** (with live demo link)
   - **ResultsForBroward** (Private Source badge)
   - **Inmate** (Private Source badge)
   - **Cirque** (Private Source badge)
   - **Icube** (Private Source badge)
5. **Experience** - Timeline with Majestic People InfoTech
6. **Contact** - Email, phone, social links, quick facts, "Send Job Opportunity" button

## 🎨 Design Highlights

- Gradient backgrounds with animated orbs
- Glass morphism cards with hover effects
- Custom scrollbar styling
- Selection highlighting
- Reduced motion support for accessibility
- "Private Source" badges for client projects (professional way to show closed-source work)

---

**Built by Ajay B** | Full Stack Developer (MERN + AI Integration)
