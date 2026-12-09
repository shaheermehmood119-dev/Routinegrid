# RoutineGrid — Design System & Architecture Specification

## 1. The North Star: "Calm Confidence"
RoutineGrid is designed to feel like a quiet, focused studio rather than a noisy gamification dashboard. Every pixel earns its place. We reject purple neon clichés, aggressive badges, and robotic metaphors in favor of refined surfaces, generous whitespace, tactile physics, and thoughtful microcopy.

---

## 2. Color System (60-30-10 Rule)
- **60% Neutral Background (`--bg`, `--surface-1`)**: Deep near-black `#0A0A0F` with subtle cool undertones (never pure `#000000`). In light mode: `#F7F7FA`.
- **30% Structure & Surfaces (`--surface-2`, `--surface-3`, `--border`)**: Layered elevation with 1px translucent borders (`rgba(255, 255, 255, 0.08)`).
- **10% Intentional Accent (`--accent`, `--success`, `--streak`)**:
  - **Indigo-Violet (`#7C6CFF`)**: Represents focus, clarity, and intelligence. Used for primary actions and active navigation.
  - **Cool Teal (`#4FD1C5`)**: Used sparingly for fresh moments and secondary focal points.
  - **Emerald Green (`#34D399`)**: The signature completion color. Checking a habit must feel like tangible relief.
  - **Warm Amber-Orange (`#FBBF24` → `#F97316`)**: Reserved exclusively for streaks and emotional rewards. Warm colors are never used for structure.

---

## 3. Typography & Hierarchy
- **Font Stack**: `Inter`, `-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, sans-serif.
- **Weights**: Regular (400) for body, Medium (500) for interactive elements, Semibold (600) for section titles. Heavy weights (800+) are eliminated.
- **Tabular Numerals**: Numerical data (streaks, percentages, timers, XP counters) use `font-variant-numeric: tabular-nums` to prevent layout shifts.
- **Rhythm**: Modular type scale with slight negative tracking on headings (`-0.025em`) for modern density.

---

## 4. The Hero Micro-Interaction: The Check-In
The check-in is the signature moment of the product:
1. **Target**: Circular 42×42px tap target (exceeds WCAG 2.5.5 touch target minimums).
2. **Action Feedback (< 100ms)**: On press, the button compresses to `scale(0.92)`.
3. **Completion Spring**: On release, the button springs to `scale(1.08)` before settling at `scale(1.0)`.
4. **Drawing Vector**: The checkmark draws itself dynamically via `stroke-dashoffset`.
5. **Haptic Pulse**: On supported mobile devices, `navigator.vibrate([12])` produces a crisp physical click.
6. **Card Transition**: The completed habit card softens with a subtle luminous indicator without feeling disabled.

---

## 5. Signature Grid Identity (The Routine Heatmap)
- 5-step luminous intensity scale (`--heat-0` to `--heat-4`).
- Rounded square geometry (`radius-sm`, 8px) with uniform 4px grid spacing.
- Fluid hover tooltip revealing date, completion count, and percentage.
- Smooth stagger entrance effect on initial view render.

---

## 6. Accessibility & Inclusivity
- **WCAG AA Compliance**: High-contrast text labels (all body copy exceeds 4.5:1; headings exceed 3:1).
- **Focus Rings**: High-visibility 2px accent focus outline with 2px offset on keyboard navigation (`:focus-visible`).
- **State Redundancy**: Completion is communicated through shape, checkmark, and ARIA state (`aria-pressed="true"`), never color alone.
- **Motion Restraint**: All non-essential animations respect `@media (prefers-reduced-motion: reduce)`.
