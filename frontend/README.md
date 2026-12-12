# Slider — Frontend (Phase 1: Premium UI Foundation)

Slider is an AI-powered presentation builder that converts topics into structured, presentation-ready decks. This repository contains the **Phase 1 Frontend Foundation**, designed with an editorial, human-crafted visual identity rather than a generic SaaS dashboard.

---

## 🎨 Design Philosophy & Identity

- **Editorial-Inspired Aesthetic**: High-legibility typography, balanced negative space, and architectural alignments.
- **Warm Neutral Palette**: Soft parchment and warm eggshell surfaces (`#FAF9F5`, `#F4F2EC`, `#FFFFFF`) grounded by deep charcoal text (`#1C1917`, `#57534E`).
- **Restrained Terracotta Accent**: A warm, artisanal terracotta tone (`#C25E38`) used purposefully for primary focal points, active states, and progress highlights.
- **Subtle Borders & Elevation**: Hairline dividers (`#E8E5DE`) and soft 2-layer ambient shadows instead of heavy blur or glassmorphism.
- **Purposeful Micro-Interactions**: Tactile button states, progress bars, and accessible animated slide drafting skeletons.

---

## 🚀 Key Features Implemented

### 1. Application Startup Animation (`StartupAnimation.jsx` + `useStartupAnimation.js`)
- Displays Slider branding and the tagline: *"Turn your ideas into presentations."*
- Minimalist animated progress line with smooth CSS transitions.
- Session-aware (`sessionStorage`) so users are not repeatedly interrupted during normal in-app navigation.
- Includes manual skip affordance and a "Replay Intro" button in the header and settings for evaluation.

### 2. Application Shell & Navigation (`AppShell.jsx` + `Header.jsx`)
- Distinctive brand mark and typography.
- Refined navigation bar highlighting **Create**, **Presentations**, and **Settings**.
- Profile dropdown with user information, subscription badge, and FastAPI engine status.
- Mobile drawer navigation ensuring seamless responsiveness across screen sizes.

### 3. Presentation Creation Form (`PresentationForm.jsx` + `usePresentationForm.js`)
- **Topic** (Required, min 3 characters, max 200 characters) with real-time validation and one-click suggestion presets.
- **Audience** (Optional, max 150 characters) for tailoring terminology and context.
- **Slide Count** (Between 5 and 15) with an interactive slider, stepper buttons, and estimated duration calculation.
- **Tone Selector** (Segmented cards for *Professional*, *Educational*, *Creative*, and *Simple*).
- **Additional Instructions** (Multiline textarea with character counter).
- Clear error states, field counters, focus rings, and reset capabilities.

### 4. AI Processing Animation Experience (`GenerationProgress.jsx` + `SlidePreviewMock.jsx`)
- Activated upon form submission.
- Reusable, accessible (`role="status"`, `aria-live="polite"`) processing view.
- Rotating status stages:
  1. *Understanding your topic*
  2. *Organizing ideas*
  3. *Structuring your presentation*
  4. *Preparing your slides*
  5. *Refining your presentation*
- Animated miniature presentation deck skeleton showing active slide drafting in real time.
- Clear cancellation affordance allowing users to return to their configured form.

### 5. Navigation Placeholders (`PresentationsPage.jsx` & `SettingsPage.jsx`)
- **My Presentations**: Thoughtful empty state with library description and quick creation call-to-action.
- **Settings**: Presentation generation defaults (tone, slide count), backend configuration, and animation replay controls.

### 6. Future Integration Readiness (`api.js` + `presentationService.js`)
- Pre-configured Axios instance pointing to `VITE_API_URL` or `http://localhost:8000`.
- Typed schema alignment with backend `PresentationRequest` (`topic`, `audience`, `slide_count`, `tone`, `additional_instructions`).
- No fake databases or mocked data created in Phase 1.

---

## 📁 Project Architecture

```
frontend/
├── public/
│   └── logo.svg                 # Brand SVG icon
├── src/
│   ├── components/
│   │   ├── generation/
│   │   │   ├── GenerationProgress.jsx   # Dedicated processing & rotating status
│   │   │   └── SlidePreviewMock.jsx     # CSS-animated miniature slide drafting
│   │   ├── presentation/
│   │   │   ├── PresentationForm.jsx     # Main generation form
│   │   │   ├── SlideCountControl.jsx    # Slider & stepper (5-15 slides)
│   │   │   └── ToneSelector.jsx         # Segmented tone options
│   │   ├── startup/
│   │   │   └── StartupAnimation.jsx     # Startup brand intro animation
│   │   └── ui/
│   │       ├── Badge.jsx                # Reusable badge tags
│   │       └── Button.jsx               # Tactile editorial buttons
│   ├── hooks/
│   │   ├── usePresentationForm.js       # Form state & validation logic
│   │   └── useStartupAnimation.js       # Startup lifecycle & storage hook
│   ├── layout/
│   │   ├── AppShell.jsx                 # Global shell, grid backdrop, and footer
│   │   └── Header.jsx                   # Sticky navigation, profile, and mobile drawer
│   ├── pages/
│   │   ├── CreatePresentationPage.jsx   # Primary creation experience
│   │   ├── PresentationsPage.jsx        # Library placeholder & empty state
│   │   └── SettingsPage.jsx             # Preferences & backend configuration
│   ├── services/
│   │   ├── api.js                       # Axios client instance
│   │   └── presentationService.js       # Contract for POST /api/presentations/generate
│   ├── utils/
│   │   ├── cn.js                        # Tailwind class merger
│   │   └── validation.js                # Form & Pydantic schema validation rules
│   ├── App.jsx                          # Route provider & startup integration
│   ├── index.css                        # Design tokens, typography, and animations
│   └── main.jsx                         # React entrypoint
├── index.html                           # Google Fonts (Newsreader, Plus Jakarta Sans)
├── package.json
└── vite.config.js                       # Tailwind CSS v4 & path alias configuration
```

---

## 🛠️ Installed Dependencies

### Production Dependencies
- `react` (`^19.3.1`) & `react-dom`: Core UI library.
- `react-router-dom`: Client-side routing for Create, Presentations, and Settings.
- `lucide-react`: High-quality, consistent minimalist iconography.
- `axios`: HTTP client ready for backend FastAPI integration.
- `clsx` & `tailwind-merge`: Utility functions for conditional CSS classes.

### Development Dependencies
- `vite` (`^8.4.0`): Lightning-fast build tool and dev server.
- `@vitejs/plugin-react`: React Fast Refresh and JSX transformation.
- `tailwindcss` & `@tailwindcss/vite`: Tailwind CSS v4 engine.
- `oxlint`: High-performance linter for code health.

---

## 💻 Running the Application

### 1. Navigate to the frontend directory
```bash
cd frontend
```

### 2. Install dependencies (if not already installed)
```bash
npm install
```

### 3. Run development server
```bash
npm run dev
```
The server will start at `http://localhost:5173`.

### 4. Build for production
```bash
npm run build
```

### 5. Preview production build
```bash
npm run preview
```
