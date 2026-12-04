# Bushra Shahid – Premium Animated & Interactive Developer Portfolio

A modern, elegant, creative, interactive, and fully responsive personal portfolio website for **Bushra Shahid**, Software Engineering student and aspiring software developer.

Built strictly according to Bushra Shahid's genuine qualifications, academic coursework, teaching leadership background, and technical certifications.

---

## 🎨 Design Identity & Color Palette

- **Deep Aubergine (`#32152F`)**: Primary dark-mode canvas, elegance, contrast, and depth.
- **Marigold (`#E5A52B`)**: Vibrant accent, active links, illuminated buttons, and glowing touches.
- **Pearl White (`#F8F5F0`)**: Primary light-mode canvas, crisp text in dark mode, and soft luxury feel.
- **Soft Lavender (`#E8DDE8`)**: Subtle borders, tags, secondary text, and muted backgrounds.
- **Dark Charcoal (`#241A25`)**: Dark-mode card elevation and alternating section surfaces.

---

## 🚀 Key Features

### 1. Animated Developer Illustration (Hero Section)
- High-definition portrait illustration of Bushra Shahid in a deep plum/aubergine dress with gold bracelet and pearl cuff details.
- **Subtle Floating Motion**: Natural floating animation with soft vertical translation (`@keyframes floatIllustration`).
- **Interactive 3D Perspective Tilt**: The illustration card dynamically tilts in 3D perspective based on cursor and touch movement.
- **Click Reaction**: Clicking anywhere on screen triggers an interactive spring response.
- **Surrounding Developer Orbit Badges**: `<Coder/>`, `AI & Prompting`, `TCF Award Nominee`, and `OOP & DSA`.
- **Responsive Scaling**: Preserves crisp proportions across desktop, laptop, tablet, and mobile viewports.

### 2. 3D Stacked Card Carousel (Skills Section)
- Spatial depth and CSS perspective (`perspective: 1200px`) with 3D matrix transforms (`translate3d()`, `rotateY()`, `scale()`).
- Categorized skill decks:
  1. **Programming & Computer Science** (Programming Fundamentals, OOP, DSA, DBMS)
  2. **Web Development** (HTML5, CSS3, JavaScript ES6+, Bootstrap 5, Responsive Design, Hunar Foundation Training)
  3. **Productivity Tools** (MS Word, MS Excel, Documentation)
  4. **Artificial Intelligence** (Prompt Engineering, AI Tools, AI Fundamentals - Google & Coursera)
  5. **Professional Skills** (Communication, Teamwork, Time Management, Adaptability, Problem-Solving)
- Clear distinction between **Completed / Proficient** skills and **Currently Studying / In Progress** skills.
- Prev/Next navigation, indicator dots, direct card click selection, touch swipe, keyboard arrows, and slow autoplay with hover pause.

### 3. Dynamic Dark & Light Mode Theme Switcher
- Fast, smooth CSS variable-driven theme switcher.
- Auto-detects visitor's OS system color scheme (`prefers-color-scheme`).
- Remembers user choice across sessions via `localStorage`.
- Sun/Moon icon toggle with rotating transition in sticky navbar.

### 4. Verified Academic & Career Sections
- **Education Timeline**: Bachelor of Software Engineering (2023 – Present, 2nd Year) with curriculum breakdown.
- **Professional Experience**: 3 Years as Primary School Teacher at Deena Munawar Mistry Campus, Karachi (The Citizens Foundation - TCF). Highlights award nominations, certificate of appreciation, and transferable soft skills.
- **Certifications Grid**: 6 credentials from Google, Coursera, and Hunar Foundation with category filter tabs.
- **Projects**: Aligned with actual coursework (DBMS, OOP/DSA, Hunar Foundation Web Dev, Live Portfolio).
- **Contact & Direct WhatsApp**: Responsive contact form with client-side validation and direct communication links.

---

## 📁 Project Structure

```
Bushra-Portfolio/
│
├── index.html                  # Semantic, accessible HTML5 structure
│
├── assets/
│   ├── Bushra_Shahid_Resume.pdf # Original verified resume PDF
│   ├── images/
│   ├── icons/
│   └── fonts/
│
├── css/
│   ├── style.css               # Design system, CSS variables, typography, layouts
│   ├── responsive.css          # Breakpoints for mobile, tablet, and desktop
│   └── animations.css          # Keyframes, blinking, floating elements, pulses
│
├── js/
│   ├── script.js               # Theme switcher, typewriter, scrollspy, contact form
│   ├── carousel.js             # 3D Stacked Card Carousel engine
│   └── interactions.js         # Interactive eye tracking, click glance, idle saccades
│
└── README.md                   # Comprehensive project documentation
```

---

## 💻 Technologies & Libraries

- **HTML5** & **CSS3** (CSS Custom Properties / Variables)
- **Vanilla JavaScript (ES6+)** (Eye tracking, 3D carousel, theme engine)
- **Bootstrap 5.3.3** (Responsive grid, container system, navbar collapse)
- **jQuery 3.7.1** (Smooth DOM events, scrolling, form handling)
- **Font Awesome 6.6.0** (Icons across all sections)
- **Google Fonts** (Outfit, Plus Jakarta Sans, Fira Code)
- **Intersection Observer API** (Animated statistics counters & scrollspy)

---

## 🌐 How to Run Locally

1. Open the project folder in any code editor (e.g. VS Code).
2. Double-click `index.html` to open directly in any modern browser (Chrome, Edge, Firefox, Safari).
3. Alternatively, serve via a local web server (e.g., Live Server or `python -m http.server 8000`).
