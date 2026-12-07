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

### Milestone 2 checkpoint — Stage 1: routing and shell

**Completed:** Added React Router routes for `/`, `/onboarding`, and `/onboarding/assessment`. Landing-page content/styles remain intact; only Start speaking and Get started CTAs now navigate to onboarding. Added the onboarding frame, progress indicator, welcome screen, typed draft model, local-storage hook, validation scaffold, and clearly labelled assessment-not-ready destination.

**Files created:** `src/pages/OnboardingPage.tsx`, `src/pages/AssessmentIntroPage.tsx`, `src/onboarding/Onboarding.css`, `src/onboarding/types/onboarding.ts`, `src/onboarding/data/options.ts`, `src/onboarding/useOnboardingDraft.ts`, `src/onboarding/validation.ts`, `src/onboarding/components/OnboardingFrame.tsx`, `src/onboarding/steps/WelcomeStep.tsx`.

**Files modified:** `src/main.tsx`, `src/App.tsx`, `src/components/Navbar.tsx`, `src/sections/Hero.tsx`, `src/sections/FinalCTA.tsx`, `SPEAKUP_CONTEXT.md`.

**Verification:** `npm run build` passes. Full form screens and interaction validation remain to be implemented.

**Next task:** Implement profile fields and multi-select goals with required-field validation.

### Milestone 2 checkpoint — Stage 2: profile and goals

**Completed:** Added first name, native language suggestions/free entry, optional other languages, and all nine requested multi-select goals. Required profile fields and at least one goal are validated before continuing. Draft updates are persisted locally.

**Files created:** `src/onboarding/steps/ProfileStep.tsx`, `src/onboarding/steps/GoalsStep.tsx`.

**Files modified:** `src/pages/OnboardingPage.tsx`, `src/onboarding/Onboarding.css`, `SPEAKUP_CONTEXT.md`.

**Verification:** `npm run build` and `npm run lint` pass.

**Remaining:** Challenges, self-selected level, completion summary, and responsive validation.

**Next task:** Implement the challenges and self-assessment steps.

### Milestone 2 checkpoint — Stage 3: challenges and self-assessment

**Completed:** Added all ten challenge choices, optional free text, all six learner-friendly level descriptions, and a clear disclaimer that the selected level is self-reported and not verified. Goal/challenge selections use accessible labelled checkboxes; level uses a labelled radio group. Level selection is required; challenges may be skipped.

**Files created:** `src/onboarding/steps/ChallengesStep.tsx`, `src/onboarding/steps/LevelStep.tsx`.

**Files modified:** `src/pages/OnboardingPage.tsx`, `src/onboarding/Onboarding.css`, `SPEAKUP_CONTEXT.md`.

**Verification:** `npm run build` and `npm run lint` pass.

**Remaining:** Personalized summary, assessment handoff, final responsive/refresh/navigation checks.

**Next task:** Implement the completion summary and assessment introduction navigation.

### Milestone 2 checkpoint — Stage 4: summary and assessment handoff

**Completed:** Added a personalized summary for name/profile, goals, challenges (including optional text), and self-selected level. Summary Edit actions jump to their corresponding saved steps. Continue opens `/onboarding/assessment`, which clearly labels spoken assessment as a future stage and states no audio/result exists.

**Files created:** `src/onboarding/steps/SummaryStep.tsx`.

**Files modified:** `src/pages/OnboardingPage.tsx`, `src/onboarding/Onboarding.css`, `SPEAKUP_CONTEXT.md`.

**Verification:** `npm run build` and `npm run lint` pass.

**Remaining:** Final responsive and interaction validation, direct route checks, persistence verification, and handoff update.

**Next task:** Validate all onboarding step states, local draft persistence and route behavior; fix any issues.

### Milestone 2 handoff — onboarding experience complete

**Completed:** Six-step onboarding flow (welcome, profile, goals, challenges, self-selected level, personalized summary), editable summary, local draft persistence, and a separate spoken-assessment next-stage screen. Added React Router routes for `/`, `/onboarding`, and `/onboarding/assessment`. Landing page remains as approved; only its Start speaking/Get started CTA destinations changed to `/onboarding`.

**Files created:** `src/pages/OnboardingPage.tsx`, `src/pages/AssessmentIntroPage.tsx`; `src/onboarding/Onboarding.css`, `useOnboardingDraft.ts`, `validation.ts`; `src/onboarding/components/OnboardingFrame.tsx`; `src/onboarding/data/options.ts`; `src/onboarding/types/onboarding.ts`; `src/onboarding/steps/WelcomeStep.tsx`, `ProfileStep.tsx`, `GoalsStep.tsx`, `ChallengesStep.tsx`, `LevelStep.tsx`, `SummaryStep.tsx`.

**Files modified:** `src/main.tsx`, `src/App.tsx`, `src/components/Navbar.tsx`, `src/sections/Hero.tsx`, `src/sections/FinalCTA.tsx`, `SPEAKUP_CONTEXT.md`.

**Current behavior:** Required first name/native language, one or more goals, and self-selected level are validated. Challenges and other languages are optional. Back/Continue and summary Edit actions preserve answers. Draft answers and current step are stored under `speakup.onboarding.v1` in local storage. Storage parsing is defensive. The assessment page explicitly says the assessment is not available and no results were generated. No auth, backend, database, microphone capture, or AI assessment was added. No dependencies were installed.

**Validation results:** `npm run build` passed; `npm run lint` passed; `git diff --check` found no whitespace errors (Git reported its normal LF-to-CRLF notices). Rendered-route smoke checks confirmed all six step states, restored profile data, validation behavior, landing page anchors, and assessment disclaimer. Production preview returned HTTP 200 and the app shell for `/`, `/onboarding`, and `/onboarding/assessment`.

**Known validation limit:** No browser automation package or installed browser is available here, so actual click/keyboard flows and visual overflow at 320, 375, 768, and 1024 px were not measured in a browser. Responsive styles, labelled controls, Back/Continue handlers, and reduced-motion behavior are present in code and compile successfully.

**Next milestone:** Implement the separate spoken assessment as real functionality, including an explicit audio permission and capture experience and an honest assessment pipeline. Do not present the self-selected level as verified.

---

## 11. MILESTONE 3A — BACKEND FOUNDATION

**Status:** Implemented. The React landing page and onboarding screens were not redesigned or modified. The only frontend tooling adjustment is excluding `backend/**` from ESLint traversal because the frontend lint command should not scan Python files or local Python environment artifacts.

### Backend architecture and endpoints

- Added a standalone FastAPI service under `backend/app/` with Pydantic Settings, API route modules, and a Gemini Live token service.
- `GET /api/health` returns backend status.
- `POST /api/voice/session-token` uses the official Google Gen AI Python SDK to request an ephemeral token using `GEMINI_API_KEY`. It constrains the configured model, one use, audio responses, and session resumption. Session start expires after 60 seconds; token expiry is 15 minutes. The response contains the temporary token plus model/API-version/expiry metadata only.
- Live traffic is intended to connect directly from the browser to Gemini over WebSockets in the next milestone; FastAPI does not proxy audio.
- CORS accepts only the configured `FRONTEND_ORIGIN`, without credentials. No automatic retry is configured (SDK max attempts is one).

### Files added

- `backend/app/__init__.py`
- `backend/app/main.py`
- `backend/app/core/__init__.py`, `backend/app/core/config.py`
- `backend/app/api/__init__.py`, `backend/app/api/routes/__init__.py`, `health.py`, `voice.py`
- `backend/app/services/__init__.py`, `backend/app/services/gemini_live.py`
- `backend/tests/__init__.py`, `backend/tests/test_api.py`
- `backend/requirements.txt`, `backend/.env.example`, `backend/.gitignore`, `backend/README.md`

### Files modified

- `eslint.config.js` excludes the backend directory from frontend ESLint scans.
- `SPEAKUP_CONTEXT.md` records this milestone and handoff.

### Dependencies and configuration

- Backend requirements: FastAPI, Uvicorn, Pydantic Settings, Google Gen AI SDK, pytest, and HTTPX.
- The test environment used Python 3.14 and Google Gen AI SDK 2.34.0 (installed in ignored `backend/.venv`; other test dependencies were already available in the environment). Requirements are declared in `backend/requirements.txt` for a normal isolated Python 3.11+ setup.
- Environment variables: `GEMINI_API_KEY`, `GEMINI_LIVE_MODEL` (default `gemini-4-live`), `FRONTEND_ORIGIN` (default `http://localhost:5173`), and `ENVIRONMENT` (default `development`). `.env` is ignored; `.env.example` contains placeholders only.
- No real Gemini key was configured and no Google API call was made. Availability of `gemini-4-live` in the user's AI Studio project remains to be checked manually.

### Validation

- `backend/.venv/Scripts/python.exe -m pytest -q -p no:cacheprovider .\tests` from `backend/`: **7 passed**. Tests cover health, invalid origin configuration, missing key, mocked successful token creation and SDK constraints, mocked Gemini auth failure, safe token generation failure/no key leakage, and CORS origin restriction.
- `npm run build`: **passed**.
- `npm run lint`: **passed**.
- `git diff --check`: **no whitespace errors** (Git reports standard LF-to-CRLF notices for `eslint.config.js`).

### Security limits and remaining work

- The token endpoint is unauthenticated and has no rate limiting. It logs a development-only warning and is not production-ready. Add real user authentication and rate limiting before public exposure. CORS alone does not protect the endpoint.
- No WebSocket client, browser audio capture, backend audio proxy, or assessment behavior was implemented.
- Exact next milestone at Milestone 3A: **Milestone 3B (completed in section 12).**

---

## 12. MILESTONE 3B - REALTIME GEMINI LIVE VOICE

**Status:** Implemented in the frontend code. The approved landing page and onboarding screens were preserved. The existing `/onboarding/assessment` route now hosts the live voice experience. No commit or push was made.

### Implementation

- Replaced only the assessment placeholder with an introductory screen, microphone permission flow, connecting/active/error/ended states, retry and stop controls, transcript area, listening/speaking status, and a responsive SpeakUp-styled layout.
- Requests microphone access only after Start is clicked. Audio capture uses `public/audio-capture.worklet.js` to downmix/resample to mono PCM16 little-endian 16 kHz and sends roughly 100 ms chunks directly to Gemini using `sendRealtimeInput`.
- Gemini audio parts are decoded as PCM16 little-endian 24 kHz and scheduled through a single Web Audio playback queue. An interruption stops queued audio. Input/output transcription events populate the page transcript.
- The page requests `POST http://localhost:8000/api/voice/session-token`; it does not persist or log the returned ephemeral token. The permanent API key remains in the backend. Live SDK configuration uses the returned model, `v1beta`, AUDIO responses, optional session-resumption handles, and a concise coach instruction.
- Captures resumable handles when available. A retry creates a fresh one-use token and can resume from the prior handle; there is no automatic reconnect loop. Stop and unmount release the microphone, worklet, playback sources, audio contexts, and Live session.
- The Google SDK is dynamically imported when starting a conversation so it is not loaded on the landing page.

### Files created

- `public/audio-capture.worklet.js`
- `src/voice/VoiceExperience.tsx`
- `src/voice/audioUtils.ts`, `src/voice/sessionToken.ts`, `src/voice/liveSession.ts`
- `src/voice/voice.css`
- `src/voice/audioUtils.test.ts`
- `vitest.config.ts`

### Files modified

- `src/pages/AssessmentIntroPage.tsx` now renders the isolated voice experience.
- `package.json` and `package-lock.json` add the Google SDK, Vitest, and the test command. Installed versions at implementation: `@google/genai` **3.7.0** (satisfies the 3.2.0+ requirement) and Vitest **5.1.2**.
- `SPEAKUP_CONTEXT.md` records this implementation and handoff. Existing uncommitted Milestone 3A backend and ESLint changes were already present before this milestone and were preserved.

### Validation

- `npm run build`: **passed**. Vite produced separate frontend and SDK chunks; no size warning.
- `npm run lint`: **passed**.
- `npm test`: **7 passed**. Tests cover PCM16 conversion, base64 round-trip, mocked token endpoint success/failure/config validation, SDK configuration passed to a mocked connector, and mocked connection failure. No real Gemini calls or credentials are used.
- `backend/.venv/Scripts/python.exe -m pytest -q -p no:cacheprovider .\tests` from `backend/`: **7 passed**.
- `git diff --check`: **passed** (Git emits only standard CRLF conversion notices).
- Browser automation was not performed, but the user manually verified the live browser experience at `/onboarding/assessment`: microphone capture, audible Gemini response, continued two-way conversation, both sides of transcription, interruption of AI speech by user speech, and Stop ending the session and releasing the microphone all passed.

### Manual real-conversation check

1. Confirm `backend/.env` contains a valid server-side `GEMINI_API_KEY` and that `GEMINI_LIVE_MODEL=gemini-4-live` is available in that Google AI Studio project. Never copy the key to the frontend.
2. In PowerShell at the repository root run `Set-Location .\backend`, `..\.venv\Scripts\Activate.ps1`, then `python -m uvicorn app.main:app --reload`.
3. In another PowerShell at the repository root run `npm run dev`.
4. Open the Vite URL on `http://localhost:5173`, navigate to onboarding summary and choose Continue, or open `http://localhost:5173/onboarding/assessment` directly.
5. Select **Start conversation**, grant microphone access, speak after the coach greeting, confirm audio/transcript and listening/speaking status, then select **Stop conversation**. Also try a denied permission and a stopped backend to check the retry message.

### Limitations and next milestone

- The token endpoint remains unauthenticated and rate-unlimited for local development; do not expose it publicly without authentication and rate limiting.
- The implementation intentionally produces no score, CEFR result, pronunciation measurement, evaluation report, or stored conversation history. The transcript is in-memory for the current page session only.
- The experience currently assumes the local backend URL `http://localhost:8000`; a deployment-specific, non-secret API base URL setting should be added when deployment is planned.
- Exact next milestone: **Milestone 3C - design and implement a consent-based post-conversation transcript review and feedback flow, with explicit boundaries around what can and cannot be inferred from transcript/audio.**

---

## 13. MILESTONE 3B FINAL REVIEW

**Review result:** The user reports all listed manual browser checks passed. The permanent Gemini API key was not found in frontend source or generated frontend assets. `backend/.env` exists, remains ignored by `backend/.gitignore`, and is not tracked by Git. Its contents were not read.

### Review changes

- `src/voice/VoiceExperience.tsx`: register the microphone AudioContext for cleanup before constructing the playback context, guard message handling after unmount, and safely stop/clean up if streaming sends or playback decoding fail. Removed a duplicated connection guard.
- Landing page, onboarding screens, routing, and the working audio architecture were not changed.

### Verified architecture and behavior

- Browser requests `POST http://localhost:8000/api/voice/session-token`; permanent credentials remain in FastAPI configuration. The browser passes only the returned ephemeral token to `@google/genai` and does not persist or log it.
- `@google/genai` 3.7.0 connects using backend-returned model metadata and `v1beta`; audio enters directly over Live API as mono PCM16 little-endian 16 kHz and returns as PCM16 little-endian 24 kHz. FastAPI does not proxy audio.
- AudioWorklet capture, scheduled playback, interruption queue clearing, input/output transcripts, session resumption metadata, and microphone/audio context/session cleanup are implemented.
- The development token endpoint remains unauthenticated and rate-unlimited. Do not expose it publicly until authentication and rate limiting exist. No assessment score, CEFR result, pronunciation score, or conversation persistence is implemented.

### Final review validation

- `npm run build`: **passed**.
- `npm run lint`: **passed**.
- `npm test`: **7 passed** using mocked token/session connections; no real Gemini calls or credentials.
- From `backend/`, `..\.venv\Scripts\python.exe -m pytest -q -p no:cacheprovider .\tests`: **7 passed**.
- `git diff --check`: **passed** (only standard Git LF/CRLF notices).
- Manual browser/Gemini checks are user-reported, not automated. Six reported checks passed: capture, audible response, continued turns, both transcript sides, interruption, and stop/microphone release.

### Git checkpoint

- Current branch is `main`, tracking `origin/main`; no commit or push was made.
- Milestone 3A backend files are still untracked in the current working tree. Include the backend source, tests, requirements, README, `.gitignore`, and `.env.example` with the Milestone 3B checkpoint. The ignored `backend/.env` must remain excluded.
- Next milestone remains **Milestone 3C: consent-based post-conversation transcript review and feedback, with clear limits on transcript/audio inference**.
