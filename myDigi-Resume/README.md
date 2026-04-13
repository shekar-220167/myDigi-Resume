# 🚀 myDigi-Resume — Digital Portfolio

A fully responsive, beautifully designed **digital resume / portfolio website** built with **Bootstrap 5.3.2**, **jQuery 3.6**, and **vanilla CSS**.

## 📁 Project Structure

```
myDigi-Resume/
├── index.html          # Main HTML file (all 9 sections)
├── css/
│   └── style.css       # Custom CSS + CSS variables
├── js/
│   └── main.js         # jQuery + Bootstrap JS components
├── images/
│   └── profile.png     # Profile photo
└── README.md
```

## ✅ Bootstrap Features Implemented

### Responsive Design
- Breakpoints: `sm`, `md`, `lg`, `xl`, `xxl`
- Utilities: `d-none`, `d-md-block`, `d-lg-flex`
- Spacing: `p-*`, `m-*`, `g-*`, `pt-*`
- Images: `img-fluid`, `img-thumbnail`, `rounded-4`

### Grid System
- `container`, `container-fluid`
- `row`, `col-12`, `col-md-6`, `col-lg-4`, `col-lg-5`, `col-lg-7`
- Offsets: `offset-md-1`, `offset-md-2`, `offset-lg-0`
- Ordering: `order-1`, `order-2`, `order-lg-1`, `order-lg-2`
- Gutters: `g-2`, `g-3`, `g-4`, `g-5`
- Nested grids (inside Skills section, Projects, About)

### Navigation
- Fixed responsive navbar with brand + collapse
- Nav links with active state tracking
- Dropdown menu (Portfolio section)
- Bootstrap Icons in all nav items

### Bootstrap Components
- **Modal** — Project detail modal (dynamically filled via jQuery)
- **Carousel** — Gallery with 4 slides, indicators, controls
- **Collapse** — FAQ accordion + extra details toggle
- **Dropdown** — Navbar portfolio dropdown
- **Tooltip** — On profile buttons, social links, GitHub links
- **Popover** — Awards popover on about image
- **Toast** — Notifications for form submit, download, hire

### Forms
- Text, Email, Password, Textarea inputs
- Select dropdown (service)
- Radio buttons (budget)
- Checkboxes (additional services)
- Input groups (with icons)
- Validation: `is-valid`, `is-invalid` with real-time feedback

### CSS Components
- Buttons (primary, outline, icon variants)
- Cards (project cards with hover effects)
- Alerts (success + info styles)
- Badges (skill tags, status indicators)
- Progress bars (animated skill bars)
- List groups (certifications)
- Tables (responsive academic scores)
- Images (rounded, thumbnail)

### jQuery Integration
- Scroll-based navbar effects
- Smooth scroll navigation
- Counter animation on hero stats
- Typing animation for hero subtitle
- Show/hide extra info block (`slideToggle`)
- Contact form validation & submission
- Dynamic project modal (data injection)
- Carousel hover pause/resume
- Alert dismiss animation
- Toast notifications

## 🌐 Sections

1. **Home** — Hero with animated stats, typing effect, floating badges
2. **About** — Profile info cards, popover demo, jQuery collapse
3. **Skills** — Animated progress bars + skill tag badges + certifications list group
4. **Projects** — Cards with modals (all 3 projects with full detail modal)
5. **Education/Experience** — Timeline + responsive table with grade badges
6. **Gallery** — 4-slide Bootstrap carousel with captions
7. **Interactive** — Accordion FAQ + collapse demo + achievements badges
8. **Contact** — Full form (all input types) + contact info + social links
9. **Footer** — Navigation links + services + newsletter input

## 🛠️ Technologies

- **Bootstrap 5.3.2** (CDN)
- **Bootstrap Icons** (CDN)
- **jQuery 3.6.0** (CDN)
- **Google Fonts** — Inter + Outfit
- **Vanilla CSS** with CSS custom properties

## 🚀 Run Locally

Simply open `index.html` in any modern browser. No server required!
