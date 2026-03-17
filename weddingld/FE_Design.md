# Front-End Design Document

## 1. Design System & Aesthetics
**Vibe:** Vietnamese Hiphop, Brutalism, Indie Zine, Retro Lofi.
**Core Aesthetic Rules:**
- Avoid soft drop shadows; use hard, solid offset shadows.
- Avoid perfectly aligned grids; embrace overlapping, asymmetric layouts.
- Use raw textures, visible borders, and high contrast.
- Elements should feel like physical paper cutouts or 90s digital interfaces.

## 2. Color Palette
```css
:root {
  --bg-dark: #000000;
  --bg-light: #ffffff;
  --text-main: #000000;
  --text-inverse: #ffffff;
  
  /* Neo colors for rebel accents, glitch effects, and hovers */
  --neo-red: #fe0000;
  --neo-green: #07fd01;
  --neo-magenta: #ff00ff;
  --neo-blue: #0300fd;
  --neo-yellow: #ffff04;
}
```

## 3. Typography
- **Primary / Massive Headings:** `Bernoru` (Custom font `bernoru-blackultraexpanded.otf` in `public/`)
  - Usage: Hero banner, Section titles, huge background numbers.
- **Dates, Numbers & Accents:** `Courier New` (Custom font `COURIERO.TTF` in `public/`)
  - Usage: "Loading...", timestamps, button texts, raw code-like text.
- **Body Content:** `Inter` (in `public/Inter/` or `next/font/google`)
  - Usage: Paragraphs, descriptive text, form inputs.

## 4. Animation & Interactive Effects (Powered by GSAP & CSS)

### 4.1. Glitch Effects
- Applied to large `Bernoru` headings.
- Achieved via SVG filters or CSS `text-shadow` using `--neo-red` and `--neo-blue` with `clip-path` animations on `:before` and `:after` pseudo-elements.

### 4.2. Digital Scrapbook (Draggable Elements)
- Images loaded from `public/assets/`.
- Given a white polaroid border or raw ripped-paper mask.
- Initialized with `gsap.Draggable.create(".scrapbook-item", { type: "x,y", rotation: ... })`.
- On hover: slight scale up and z-index increase.

### 4.3. Pixel Scrolling Transitions
- Smooth scrolling via lenis (optional) or native, paired with `gsap.ScrollTrigger`.
- Sections reveal with a harsh, blocky pixelation transition rather than smooth fades. 
- Elements snap into place aggressively or slide in with brutalist motion (no springy bounce).

### 4.4. Marquee Ribbons
- Infinite scrolling text wrappers using GSAP (e.g., `gsap.to(..., { xPercent: -100, repeat: -1 })`).
- Used to separate sections visually (e.g., repeating `LOWG x DUONGFYNN /// THE DROP /// `).

## 5. UI Components Breakdown

### 5.1 Custom Cursor
- A bold pixel-art cursor or crosshair that changes color (`mix-blend-mode: difference`) based on the background.

### 5.2 Buttons
- Hard borders (`border: 3px solid black`).
- Unconventional hover effects: 
  - Background jumps to `--neo-yellow`.
  - Box shadow (solid black, offset `4px 4px`) shifts to `0px 0px` on click.

### 5.3 Modals / Popups (If any)
- Styled like retro Windows 95 dialog boxes or torn paper overlays.

## 6. Implementation Steps
1. **Setup:** Configure Tailwind/CSS variables with the specified palette. Load the local fonts (`Bernoru`, `Courier New`, `Inter`).
2. **Layout:** Build static HTML/CSS structure strictly following the brutally asymmetric vibe.
3. **Interactivity:** Integrate GSAP Draggable for `assets` images in the "Chuyện của chúng mình" section.
4. **Animation:** Add ScrollTrigger and CSS glitch effects to typography.
5. **Responsiveness:** Ensure mobile view stacks logically but retains the rough zine style.
