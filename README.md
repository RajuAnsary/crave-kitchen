# 🍽️ Crave Kitchen — Responsive Restaurant Website

A fully responsive restaurant landing page built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript** — no frameworks, no libraries, no build tools.

---

## 🌐 Live Demo

🔗 [https://rajuansary.github.io/crave-kitchen](https://rajuansary.github.io/crave-kitchen)

---

## 📸 Screenshots

### 🖥️ Desktop View
![Desktop Hero](https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=1200&q=80)

### 🍽️ Menu Section
![Menu Cards](https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80)

### 🖼️ Gallery Section
![Gallery](https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80)

---

## ✨ Features

- ✅ Fully responsive — Mobile, Tablet, Desktop
- ✅ Mobile-first design approach
- ✅ Hamburger navigation menu (mobile)
- ✅ Dark mode toggle with localStorage persistence
- ✅ Menu category tab filtering (Starters, Mains, Desserts, Drinks)
- ✅ Photo gallery with hover zoom animations
- ✅ Table reservation form with live validation
- ✅ Smooth scrolling navigation
- ✅ Hover animations on cards and buttons
- ✅ Semantic HTML5 & accessibility (ARIA labels, focus styles)
- ✅ No frameworks — pure HTML, CSS, JavaScript

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| HTML5 | Semantic page structure |
| CSS3 | Grid, Flexbox, custom properties, animations |
| Vanilla JavaScript | Interactivity, form validation, dark mode |
| Google Fonts | Inter typeface |
| Unsplash | Food & restaurant photography |

---

## 📁 Project Structure

```
crave-kitchen/
├── index.html          # Main HTML file (semantic structure)
├── styles.css          # All styles (reset, layout, components, dark mode)
├── app.js              # All JavaScript (navbar, tabs, form, dark mode)
├── assets/
│   └── images/         # Local image assets
└── README.md           # Project documentation
```

---

## 🚀 Getting Started

### Option 1 — Open directly in browser
Just double-click `index.html` — no server needed.

### Option 2 — Local dev server (recommended)
Make sure you have Node.js installed, then run:

```bash
npx serve .
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|---|---|
| `< 768px` | Mobile — single column, hamburger menu |
| `≥ 768px` | Tablet — 2-column grid, inline nav |
| `≥ 1024px` | Desktop — 3-column grid, full layout |

---

## 🧩 Sections

| Section | Description |
|---|---|
| **Navbar** | Fixed top bar with logo, nav links, dark mode toggle |
| **Hero** | Full-screen background image with CTA button |
| **Menu** | Category tabs with food/drink cards |
| **Gallery** | Responsive photo grid with hover zoom |
| **Reservation** | Form with client-side validation |
| **Footer** | Contact info, hours, social links |

---

## 🌙 Dark Mode

Click the 🌙 icon in the navbar to toggle dark mode. Your preference is saved in `localStorage` and restored on page reload.

---

## ✅ Form Validation Rules

| Field | Rule |
|---|---|
| Full Name | Required, cannot be empty or whitespace |
| Email | Must match `user@domain.com` format |
| Phone | 7–15 digits, allows `+`, spaces, dashes |
| Date | Required, must be today or future |
| Time | Required |
| Guests | Integer between 1 and 20 |

---

## 🎨 Color Palette

| Mode | Background | Text | Primary |
|---|---|---|---|
| Light | `#ffffff` | `#1a1a1a` | `#c0392b` |
| Dark | `#121212` | `#f0f0f0` | `#e74c3c` |

---

## 👨‍💻 Author

**Raju Ansary**
- GitHub: [@RajuAnsary](https://github.com/RajuAnsary)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
