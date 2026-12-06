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

The project is located inside an outer folder named `SpeakUp`.

The actual application folder is:

`SpeakUp/speakup/`

This inner `speakup` folder contains:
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

### Items that MUST be inspected before proceeding

The following steps were previously instructed but their final completion has not been independently verified:

1. Whether `react-router-dom`, `lucide-react`, and `framer-motion` have been installed.
2. Whether `tailwindcss` and `@tailwindcss/vite` have been installed.
3. Whether `vite.config.ts` has been updated to include the Tailwind Vite plugin.
4. Whether the default contents of `src/App.css` have been removed.
5. Whether the application currently passes `npm run build`.

Do not blindly repeat installation or overwrite files. Inspect the existing project first.

### Important current milestone

The project is at the initial frontend foundation stage.

The complete SpeakUp landing page has NOT yet been confirmed as implemented.

Do not assume authentication, onboarding, AI conversations, backend, database or speech analysis already exist.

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

**Current milestone:** Initial React frontend setup.

**Last confirmed result:** Vite development server successfully displayed at `http://localhost:5173/`.

**Last confirmed user action:** Replaced the default global CSS with the planned minimalist SpeakUp stylesheet.

**Not yet confirmed:** Additional dependency installation, Vite Tailwind plugin configuration, App.css cleanup, production build, and landing page implementation.

**Next task:**
1. Inspect the current project.
2. Verify the dependency and Tailwind configuration.
3. Fix only what is missing.
4. Implement the SpeakUp landing page.
5. Run `npm run build`.
6. Update this handoff with actual results.

**Do not restart or recreate the project. Continue from the existing files.**