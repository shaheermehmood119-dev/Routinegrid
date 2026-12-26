# RoutineGrid — Focus Timer & Gamified Habit Tracker

RoutineGrid is a calm, minimalist Progressive Web App (PWA) designed to turn daily discipline into measurable visual momentum. Combining a distraction-free Pomodoro timer with a percentage-scaled consistency heatmap, it rewards every completed focus session and daily habit with XP, levels, and streak milestones.

## Key Features

- **Offline-First & Optional Cloud Sync:** Works instantly with zero login required via localStorage, plus optional Supabase cloud sync across devices.
- **Installable PWA:** Install directly onto Android, iOS, or desktop home screens for instant loading and a native app-like experience.
- **Pomodoro Focus Engine:** Structured work and recovery intervals with custom presets, cycle dots, and session history.
- **Visual Habit Matrix & Heatmap:** 7-day tracker cards, percentage-scaled monthly heatmap, XP progression, and consistency insights.
- **Light & Dark Themes:** Warm cream light mode and warm obsidian charcoal dark mode with zero-flash theme loading.
- **Lightweight Architecture:** Pure semantic HTML5, modular CSS design tokens, and vanilla JavaScript for fast, zero-bloat performance.

## Tech Stack

- **Frontend:** HTML5, Responsive CSS3, Vanilla JavaScript (ES6+)
- **Authentication & Sync:** Optional Supabase Auth & Sync
- **App Experience:** Web App Manifest & Service Worker (PWA)

## Quick Start

1. **Live App:** Open [routinegrid.netlify.app](https://routinegrid.netlify.app) and tap **Install App** or **Add to Home Screen**.
2. **Local Run:**
   ```bash
   git clone https://github.com/shaheermehmood119-dev/Routinegrid.git
   cd Routinegrid
   python3 -m http.server 8080
   ```
   Then visit `http://localhost:8080` in your browser.
