# Serenity Flow - Mental Wellness Companion

Serenity Flow is a calm, emotionally intelligent mental wellness application designed to reduce cognitive load and eliminate the guilt often associated with habit-tracking. It prioritizes mood-aware adaptation over rigid productivity metrics.

## 🛠 Tech Stack

- **Frontend:** React 19 (ESM-based architecture)
- **Language:** TypeScript
- **Styling:** Tailwind CSS with a custom "Warm Neutral" design system
- **AI Engine:** Google Gemini API (`@google/genai`)
  - `gemini-3-flash-preview`: Powers immediate, empathetic journal reflections.
  - `gemini-3-pro-preview`: Synthesizes weekly themes and emotional growth patterns.
- **Persistence:** Local-first storage (Privacy-focused browser persistence)
- **Typography:** 
  - *Serif:* Crimson Pro (Selected for its calming, authoritative presence)
  - *Sans:* Inter (Selected for clarity and humanistic readability)

## ✨ Core Features

### 1. Mood-First Entry System
- **Contextual Onboarding:** Every session begins with a mood check-in rather than a task list.
- **Intensity Mapping:** A gentle slider captures the weight of an emotion without requiring text input.
- **Visual Feedback:** Mood selection triggers immediate subtle shifts in UI tone and affinity.

### 2. Adaptive Flow Engine
- **Micro-Action Suggestions:** Recommends 30–90 second exercises based on your current state (e.g., grounding for anxiety, stretching for low energy).
- **No-Shame Interactions:** Users can skip suggestions or choose new ones without penalties, broken "streaks," or red warnings.

### 3. Smart Journaling & "Mirroring"
- **Mood-Aware Prompts:** Gemini-generated prompts offer specific avenues for reflection based on how you feel.
- **Supportive Reflections:** Instant, non-diagnostic AI "mirroring" that validates your entries with warmth and empathy.
- **Privacy-First Processing:** Journaling is private; AI processing is ephemeral.

### 4. Deterministic Mood Aura
- **Abstract Visualization:** Instead of hard charts, a "Mood Aura" represents your recent history as a watercolor-style blend of colors.
- **Stable Representation:** Uses deterministic algorithms so your emotional landscape feels consistent and meaningful.
- **Fully Toggleable:** Can be hidden in Settings for users who prefer minimal visual data.

### 5. AI Weekly Synthesis
- **Thematic Discovery:** An opt-in feature that looks back at your week to identify recurring themes and growth moments.
- **Non-Clinical Language:** Summaries are written in human, supportive terms, avoiding diagnostic labels.

### 6. Gentle Reminders
- **Invitational Support:** Adaptive invitations that never exceed one per day.
- **Silent Days Mode:** Full control over which days you prefer to be left uninterrupted.
- **Browser Notifications:** Native support for desktop/mobile notifications with graceful in-app fallback.

### 7. Sleep Wind-Down
- **Warmer Spectrum UI:** A dedicated mode that dims the interface and shifts colors to deep, sleep-friendly tones.
- **Phone-Down Moment:** A guided transition designed to help you exit the digital space comfortably.

---

## 🚧 Roadmap (Phase 2)

- **Voice-to-Reflection:** Integrating the Live API for voice-based journaling and audio summaries.
- **Haptic Breathing:** Syncing the breathing circle animations with native device haptics for sensory grounding.
- **Seasonal Themes:** UI adjustments that reflect the emotional shifts associated with seasonal changes.
- **Crisis Resource Integration:** A subtle, non-intrusive portal for emergency mental health support.

## ⚖️ Ethics & Privacy
- **Zero Third-Party Tracking:** No data is shared with advertisers or third-party analytics.
- **User Ownership:** All data lives in your browser. Clearing browser data clears the app completely.
- **Non-Diagnostic:** The app is a companion for wellness, explicitly avoiding medical advice or scoring mechanisms.
