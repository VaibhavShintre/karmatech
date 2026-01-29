# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

KarmaTech is an ERP systems and AI integration company serving SMBs. The website showcases their Agentic AI solutions and products (Karma EDR, Karma EAR) across six industries: Construction, Manufacturing, HR Services, Water Utilities, EPC, and IT Services.

## Commands

All commands must be run from the `client/` directory:

```bash
npm start       # Start dev server at http://localhost:3000
npm test        # Run tests in interactive watch mode
npm run build   # Create production build
```

## Architecture

- **Entry point:** `client/src/index.js` renders the app to the DOM
- **Main component:** `client/src/App.js` contains all page components and routing
- **Routing:** React Router DOM with 7 routes:
  - `/` - HomePage (hero with background image, partner logos, value proposition, what we do, explore products, by industry, CTA)
  - `/products` - ProductsPage (hero, value props, differentiators, AI solutions, industry use cases, how it works, CTA)
  - `/solutions` - SolutionsPage (exists but not in navbar)
  - `/industries` - IndustriesPage (6 industry sections with descriptions)
  - `/resources` - ResourcesPage (case studies with industry badge, challenge, result)
  - `/about` - AboutPage (company story, partner logos, contact CTA)
  - `/contact` - ContactPage (simple form + contact info)
- **Navbar:** Products, Resources, About, Contact (Solutions removed from nav)
- **Styling:** Tailwind CSS v3 with directives in `client/src/index.css`
- **Config:** `tailwind.config.js` and `postcss.config.js` in client root
- **State:** Local React hooks (useState) - no global state management

## Tech Stack

- React 19 with React Scripts 5 (Create React App)
- React Router DOM 7 for routing
- Tailwind CSS 3 for styling (configured with PostCSS)
- Express backend planned (server/ directory exists but empty)

## Design System

- **Colors:** Professional blue palette (primary: blue-600, blue-700; dark: blue-900, slate-900)
- **Typography:** Light font weights (`font-light`), clean hierarchy (text-4xl/3xl/2xl/lg/sm)
- **Buttons:** Rounded-full pill buttons for CTAs, rounded-lg for forms
- **Cards:** Rounded-2xl with subtle borders (`border-slate-200`) and hover effects
- **Layout:** Horizontal scrollable rows for card sections (`overflow-x-auto` with fixed-width cards)
- **Style:** Minimal, corporate - inspired by SAS website. No emojis, no grids, no unnecessary features.
- **Important:** Do not change styles unless explicitly requested by user.

## Images

Located in `client/public/images/`:
- `karmatech.jpg` - Logo displayed in navbar
- `conny-schneider-*.jpg` - Blue network mesh (hero background, faded with gradient overlay)
- `austin-distel-*.jpg` - Office scene
- `priscilla-du-preez-*.jpg` - Laptop/work scene
- `steve-johnson-*.jpg` - AI brain visualization
- `luke-jones-*.jpg` - Fiber optics
- `headway-*.jpg` - Team meeting

## Content Structure

**Products Page (Agentic AI focus):**
- Karma EDR - Intelligent Project Management
- Karma EAR - Enterprise Automation Platform
- What Differentiates: Data Integration, Enterprise Scalability, Industry Specificity (horizontal cards with images)
- Industry Use Cases: Construction, Manufacturing, HR Services, Water Utilities, EPC, IT Services
- How It Works: Connect, Analyze, Automate, Optimize (horizontal cards)

**Homepage Sections:**
- Hero with blue network mesh background
- Partner logos (Oracle, SAP, Salesforce, ServiceNow, Microsoft, IBM)
- Value Proposition: "Value. Performance. Trust. Speed."
- What We Do (3 service cards)
- Explore Our Products (links to Products page)
- By Industry (6 horizontal scrollable cards)
- CTA

**Target industries:**
- Construction, Manufacturing, HR Services, Water Utilities, EPC, IT Services

## Testing

```bash
npm test -- --testPathPattern="App.test"
```
