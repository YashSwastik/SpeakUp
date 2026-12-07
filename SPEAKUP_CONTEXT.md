# SPEAKUP — MASTER PROJECT CONTEXT

> This file is the permanent source of project context for all AI coding agents working on SpeakUp.
> Read this file before making changes. Update it after completing meaningful work.

## 1. PROJECT OVERVIEW

**Project name:** SpeakUp  
**Tagline:** Find your voice. Express yourself.

SpeakUp is an AI-powered speaking coach designed to help people become confident, fluent and articulate speakers.

The initial focus is English speaking. Multilingual support may be introduced later.

The platform will eventually support both web and mobile applications.

### Target audience
- Students
- Job seekers
- Working professionals
- English learners
- People who want to improve their communication skills

### Core product experience

SpeakUp should allow users to:
- Have natural conversations with an AI speaking partner.
- Practise English in realistic situations.
- Improve grammar and vocabulary.
- Improve pronunciation and speaking clarity.
- Identify hesitation, pauses and filler words.
- Practise interviews and presentations.
- Receive gentle corrections during or after conversations.
- Receive detailed post-session feedback.
- Track recurring mistakes and speaking progress.
- Get personalized exercises based on their weaknesses.

The central learning loop is:

**Conversation → Intelligence → Improvement**

The AI should identify recurring weaknesses and adapt future practice.

This is intended to become a polished hackathon/portfolio product, not merely a static demo.

---

## 2. PRODUCT MODULES

Planned major modules:

1. AI-powered real-time conversations.
2. Pronunciation and fluency coaching.
3. Grammar and vocabulary improvement.
4. Interview simulation.
5. Presentation and public-speaking practice.
6. Topic discussions and debates.
7. Personalized progress dashboard.
8. Initial speaking-level assessment.
9. Personalized learning recommendations.

### Practice modes
- Everyday conversations
- AI tutor
- Vocabulary practice
- Confidence building
- HR interviews
- Technical interviews
- Group discussions
- Presentations
- Public speaking
- Business communication
- Debates

### Feedback philosophy

Feedback should be constructive and encouraging.

Do not shame users for mistakes.

Do not treat a particular accent as inherently better than another. Assess pronunciation based on clarity and intelligibility, not imitation of a British or American accent.

Do not pretend that transcript-only analysis can accurately measure pronunciation.

---

## 3. DESIGN DIRECTION — IMPORTANT

The visual identity has already been decided.

SpeakUp must have a premium, minimalist, editorial design.

### Colour palette

- Black: #111111
- White: #FFFFFF
- Warm off-white: #F5F5F2
- Muted grey: #858585
- Light border: #E8E8E5

### Typography

- Manrope for headings.
- DM Sans for body text.

### Design principles

- Generous whitespace.
- Strong typography hierarchy.
- Editorial layouts.
- Thin borders.
- Subtle animations.
- Carefully balanced proportions.
- Clean and accessible interfaces.
- Premium, understated appearance.

### Strictly avoid

- Purple, blue, pink or neon colours.
- Gradients.
- Glassmorphism.
- Glowing orbs.
- Generic AI illustrations.
- Excessive rounded cards.
- Heavy shadows.
- Repetitive three-column feature cards.
- Generic AI-generated SaaS website layouts.

The result should feel like a carefully designed communication and learning product.

---

## 4. TECHNOLOGY STACK

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS v4
- Framer Motion
- Lucide React
- React Router

### Planned backend
- Python
- FastAPI

### Planned database and authentication
- Supabase
- PostgreSQL
- Supabase Auth

### Planned real-time communication
- WebRTC / WebSockets
- A suitable real-time AI voice API

### Planned speech assessment
- Audio-based speech and pronunciation analysis.
- Separate transcript-based grammar and vocabulary analysis.

### Planned deployment
- Vercel for frontend.
- Render or another suitable backend hosting service.

These are architectural decisions and plans, not claims that these services have already been integrated.

Never expose permanent AI API keys in frontend code.

---

## 5. CURRENT DEVELOPMENT STATUS

Development is being done from scratch using Google Antigravity IDE and Claude as the coding agent.

### Project creation

The project was created using:

`npm create vite@latest speakup -- --template react-ts`

Selections made:
- React
- TypeScript
- ESLint
- Vite DevTools: Yes
- Install with npm and start now: Yes

The repository and actual application root are:

`C:\Users\Yash\Desktop\SpeakUp`

This root contains:
- node_modules
- public
- src
- package.json
- package-lock.json
- vite.config.ts
- tsconfig files
- eslint.config.js
- index.html

### Confirmed completed work

- Vite React + TypeScript project created.
- npm installation completed during project creation.
- Development server was successfully started.
- Vite displayed `http://localhost:5173/`.
- Default CSS in `src/index.css` was replaced with a minimalist global stylesheet.
- The previous default CSS included purple styling and automatic dark mode, which are not part of the SpeakUp design.

### Global CSS currently intended

The global stylesheet uses:
- DM Sans and Manrope from Google Fonts.
- Tailwind CSS import.
- White background.
- #111111 text.
- Basic reset and box-sizing.
- Smooth scrolling.
- Minimal button and selection styling.

### Previously pending setup checks — verified during the project audit

- `react-router-dom`, `lucide-react`, and `framer-motion` are installed.
- `tailwindcss` and `@tailwindcss/vite` are installed; the Vite plugin and CSS import are configured.
- `src/App.css` was empty before the landing page implementation; it now contains the page styles.
- `npm run build` passes after the landing page implementation.

### Current implementation status

The complete first-pass landing page is implemented. Authentication, onboarding, live AI conversations, backend, database, and real speech analysis are not implemented. The conversation interfaces shown on the page are illustrative samples only.

---

## 6. FIRST FRONTEND MILESTONE: LANDING PAGE

Build the following sections:

1. Navigation bar.
2. Hero section.
3. Realistic AI conversation interface preview.
4. Problem section.
5. Product experience demonstration.
6. Features.
7. Practice modes.
8. How it works.
9. Final call to action.
10. Footer.

### Hero content

Headline:

"Find your voice. Express yourself."

Supporting text:

"Build confidence, improve your fluency, and become a better speaker through natural conversations with your personal AI speaking coach."

Buttons:
- Start speaking
- Explore how it works

The product preview should show:
- AI conversation transcript.
- User response.
- Subtle waveform.
- Microphone control.
- Session status.

Use React and CSS to create the preview. Do not use stock images.

### Problem section

"Knowing English is one thing. Speaking it is another."

Highlight:
- Difficulty expressing thoughts.
- Hesitation.
- Grammar and pronunciation anxiety.
- Lack of speaking confidence.

### Features

- Real conversations.
- Intelligent feedback.
- Pronunciation practice.
- Personalized improvement.

### Practice modes

- Everyday conversations.
- Interview preparation.
- Presentations and public speaking.
- Discussions and debates.

### How it works

01 — Choose your goal.  
02 — Start speaking.  
03 — Improve continuously.

### Final CTA

"Your next conversation starts here."

---

## 7. FUTURE ONBOARDING EXPERIENCE

After the landing page, implement a structured onboarding flow:

1. Welcome.
2. User profile.
3. Native language and other languages.
4. Learning goals.
5. Speaking difficulties.
6. Self-selected proficiency level.
7. Adaptive AI spoken assessment.
8. Assessment processing.
9. Personalized speaking profile.
10. Dashboard.

The initial level assessment should combine:
- User self-assessment.
- AI evaluation of spoken responses.

Keep perceived level and AI-estimated level separate.

Use CEFR-inspired descriptors, but do not claim official CEFR certification.

The assessment should evaluate:
- Fluency.
- Grammar.
- Vocabulary.
- Pronunciation.
- Coherence.
- Interaction.

Pronunciation must be evaluated from audio, not inferred from transcript text.

---

## 8. DEVELOPMENT RULES — VERY IMPORTANT

These rules apply to every AI coding session.

### Before editing

1. Read this entire context file.
2. Inspect the actual project directory.
3. Inspect package.json and installed dependencies.
4. Inspect the existing source files.
5. Check which features have already been implemented.
6. Identify what is complete, incomplete and broken.
7. Continue from the current implementation.

### Never do the following

- Never recreate the project from scratch unless explicitly requested.
- Never replace existing working code without a clear reason.
- Never repeat completed installation steps unnecessarily.
- Never create duplicate components or duplicate pages.
- Never overwrite files without inspecting their current contents.
- Never remove an existing feature just to implement a new one.
- Never assume a previous task was completed merely because it was suggested.
- Never claim that a backend, API or AI feature works unless it actually does.

### While working

- Make focused changes.
- Keep components reusable.
- Maintain a consistent design system.
- Preserve existing working functionality.
- Use TypeScript properly.
- Test after significant changes.
- Fix errors introduced by your changes.
- Avoid unnecessary dependencies.
- Do not spend tokens explaining obvious steps when implementation is requested.

### After working

Update this file with:
- Completed tasks.
- Files created.
- Files modified.
- Dependencies installed.
- Current working features.
- Known bugs.
- Remaining tasks.
- Exact next recommended step.
- Build/test results.

Keep the update concise but sufficiently detailed for another AI agent to continue.

---

## 9. SESSION HANDOFF

At the end of each meaningful development session, append or update a section called:

`## 10. LATEST DEVELOPMENT HANDOFF`

It must contain:

- Last completed task.
- Exact files modified.
- What currently works.
- What remains unfinished.
- Errors or issues encountered.
- Commands executed and their results.
- The next specific task to perform.

Do not erase useful historical decisions when updating this file.

If another Claude session starts, it must be able to continue using this file and the actual source code without asking the user to explain the project again.

---

## 10. LATEST DEVELOPMENT HANDOFF

### Implementation checkpoint — Stage 1 complete

**Last completed task:** Replaced the Vite starter screen with the SpeakUp navigation and hero, including an illustrative speaking-session preview.

**Files created:** `src/components/Navbar.tsx`, `src/sections/Hero.tsx`.

**Files modified:** `src/App.tsx`, `src/App.css`, `src/index.css`, `SPEAKUP_CONTEXT.md`.

**Current working features:** Responsive desktop/mobile navigation with working section anchors and menu toggle; hero content and links; accessible session preview; subtle Framer Motion entrance; reduced-motion handling and focus styles. Preview controls are visual only and do not claim to access a microphone or AI.

**Remaining:** Problem section, product demonstration, features, practice modes, how-it-works, CTA, footer, responsive validation and production build.

**Dependencies installed:** None during this milestone; existing packages are used.

**Commands/results:** No build run yet; stage checkpoint saved before continuing.

**Next task:** Implement the problem section and sample coaching demonstration.

### Implementation checkpoint — Stage 2 complete

**Last completed task:** Added the editorial speaking-confidence problem section and a sample conversation with gentle rewrite feedback.

**Files created:** `src/sections/Problem.tsx`, `src/sections/ProductDemo.tsx`.

**Files modified:** `src/App.tsx`, `src/App.css`, `SPEAKUP_CONTEXT.md`.

**Current working features:** Sections are mounted in the page and have responsive layouts and entrance reveals. The demo is clearly an illustrative sample; it does not analyze a user's speech.

**Remaining:** Features, practice modes, how-it-works, CTA, footer, final responsive review and build.

**Commands/results:** No build run yet; implementation is continuing.

**Next task:** Add the product features and practice mode sections.

### Implementation checkpoint — Stage 3 complete

**Last completed task:** Added four product capabilities and four practice modes in varied editorial layouts.

**Files created:** `src/sections/Features.tsx`, `src/sections/PracticeModes.tsx`.

**Files modified:** `src/App.tsx`, `src/App.css`, `SPEAKUP_CONTEXT.md`.

**Current working features:** Feature and practice sections have in-page anchors, responsive layouts, icons, and reduced-motion-aware entrance animation. These are product descriptions, not claims that backend features already work.

**Remaining:** How-it-works, final CTA, footer, responsive review and production build.

**Commands/results:** No build run yet; implementation is continuing.

**Next task:** Complete the three-step flow, final CTA and footer.

### Implementation checkpoint — Stage 4 complete

**Last completed task:** Added the three-step guide, final call to action, and responsive footer with working section links and expandable preview privacy/terms summaries.

**Files created:** `src/sections/HowItWorks.tsx`, `src/sections/FinalCTA.tsx`, `src/sections/Footer.tsx`.

**Files modified:** `src/App.tsx`, `src/sections/Problem.tsx`, `src/App.css`, `SPEAKUP_CONTEXT.md`.

**Current working features:** All requested landing page sections are mounted. The Privacy/Terms disclosures accurately describe this nonfunctional product preview. Section navigation points to real destinations.

**Remaining:** Responsive/accessibility review, run `npm run build`, fix any reported issues, and record final result.

**Commands/results:** No build run yet; stage checkpoint saved before final review.

**Next task:** Validate mobile layout, anchors, reduced motion and production build.

---

**Current milestone:** SpeakUp landing page complete; next milestone is initial onboarding and practice flow planning/implementation.

**Last confirmed result:** `npm run build` and `npm run lint` both pass. Server-side React render confirms required section copy exists and every in-page anchor resolves to an ID.

**Files created:** `src/components/Navbar.tsx`; `src/sections/Hero.tsx`, `Problem.tsx`, `ProductDemo.tsx`, `Features.tsx`, `PracticeModes.tsx`, `HowItWorks.tsx`, `FinalCTA.tsx`, `Footer.tsx`.

**Files modified:** `src/App.tsx`, `src/App.css`, `src/index.css`, `index.html`, `public/favicon.svg`, `SPEAKUP_CONTEXT.md`.

**Current working features:** All nine requested page sections; responsive navigation with mobile menu toggle; in-page navigation; expandable Privacy/Terms preview notes; reduced-motion-aware Framer Motion reveals and CSS animation handling; matching metadata and monochrome favicon. No dependencies were installed.

**Known limitation:** No browser automation or installed browser was available, so viewport overflow was reviewed against the responsive CSS breakpoints rather than measured in a browser at 320/375/768/1024 widths. This should receive a visual browser pass when one is available. No live AI, microphone, authentication, or backend behavior is claimed.

**Commands/results:** `npm run build` — passed; `npm run lint` — passed; Vite SSR markup check — all expected sample copy present and zero broken in-page anchor targets.

**Next specific task:** Design and implement the first onboarding step(s), beginning with an explicit product decision about onboarding entry and practice goals.
