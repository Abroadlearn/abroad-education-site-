# AbroadLearn Design System & Style Guide

## Brand Overview

**Brand Name**: AbroadLearn  
**Tagline**: Study Global  
**Mission**: Make global education accessible and simple for students worldwide

---

## Color Palette

### Primary Colors
| Color | Hex | RGB | Usage |
|-------|-----|-----|-------|
| Purple-Blue | #667eea | rgb(102, 126, 234) | Primary buttons, focus states, links |
| Deep Purple | #764ba2 | rgb(118, 75, 162) | Gradients, hover states, accents |
| Pink | #f093fb | rgb(240, 147, 251) | Hero gradient, accent highlights |

### Secondary Colors
| Color | Hex | RGB | Usage |
|-------|-----|-----|-------|
| Dark Gray | #1f2937 | rgb(31, 41, 55) | Body text, headings |
| Medium Gray | #6b7280 | rgb(107, 114, 128) | Secondary text, placeholders |
| Light Gray | #f5f5f5 | rgb(245, 245, 245) | Backgrounds, sections |
| Very Light | #f8f9fb | rgb(248, 249, 251) | Card backgrounds |

### Functional Colors
| Usage | Hex | Purpose |
|-------|-----|---------|
| Success | #10b981 | Success messages, green indicators |
| Warning | #f59e0b | Warnings, amber indicators |
| Error | #dc2626 | Errors, red indicators |
| Info | #3b82f6 | Information, blue indicators |

### Opacity Scale
- `0.95` - Near opaque (for overlays)
- `0.9` - High opacity (for backgrounds)
- `0.8` - Good readability (for hover states)
- `0.6` - Moderate (for borders)
- `0.3` - Light (for dividers)
- `0.15` - Very light (for hover backgrounds)

---

## Typography

### Font Family
```css
'Segoe UI', Tahoma, Geneva, Verdana, sans-serif
```

### Font Sizes & Weights
| Element | Size | Weight | Usage |
|---------|------|--------|-------|
| H1 (Hero Title) | 3.5em | 800 | Landing page hero |
| H1 (Page Title) | 3em | 800 | Page headers |
| H2 (Section) | 36px | 800 | Section headers |
| H3 (Card Title) | 28px | 700 | Card headings |
| H4 (Footer) | 16px | 800 | Footer sections |
| Body Large | 1.3em | 400 | Hero subtitle |
| Body Regular | 16px | 400 | Main text |
| Body Small | 14px | 400 | Secondary text |
| Label | 13px | 600 | Form labels, badges |
| Caption | 12px | 500 | Captions, footer |

### Line Height
- Headings: 1.2
- Body text: 1.6
- Form labels: 1.4

### Letter Spacing
- Headings: -0.5px to -1px (tighter)
- Uppercase: 0.8px to 1px
- Normal: 0

---

## Spacing System

### Base Unit: 4px

| Scale | Pixels | Usage |
|-------|--------|-------|
| xs | 4px | Micro spacing |
| sm | 8px | Small spacing |
| md | 12px | Medium spacing |
| lg | 16px | Large spacing |
| xl | 20px | Extra large |
| 2xl | 24px | Double large |
| 3xl | 30px | Triple large |
| 4xl | 40px | Quad large |
| 5xl | 60px | Section padding |
| 6xl | 80px | Major section |

### Component Padding
- Buttons: 14px vertical, 36px horizontal
- Cards: 30px padding
- Sections: 60px top/bottom, 20px sides
- Form fields: 12px padding

### Component Gaps
- Feature cards: 30px gap
- Stats grid: 30px gap
- Navigation: 30px gap
- Form groups: 20px gap

---

## Shadows

### Shadow System
```css
/* Subtle - Cards, light elements */
0 4px 15px rgba(0, 0, 0, 0.08)

/* Medium - Hover states, elevated cards */
0 8px 32px rgba(102, 126, 234, 0.2)

/* Deep - Hero, emphasis, backgrounds */
0 12px 40px rgba(102, 126, 234, 0.15)

/* Navbar - High elevation */
0 4px 15px rgba(102, 126, 234, 0.3)

/* Drop shadow (map glossy effect) */
0 -8px 32px rgba(102, 126, 234, 0.4)
```

### Box Shadow States
| State | Shadow | Usage |
|-------|--------|-------|
| Default | Subtle | Base card state |
| Hover | Medium | Interactive state |
| Focus | With glow | Keyboard focus |
| Active | Deep | Pressed state |

---

## Border Radius

| Size | Pixels | Usage |
|------|--------|-------|
| Small | 6px | Form inputs, buttons |
| Medium | 8px | Cards, dropdowns |
| Large | 12px | Major sections, containers |
| XL | 15px-20px | Hero sections |

---

## Interactions & Animations

### Transition Timing
```css
/* Standard transitions */
transition: all 0.3s ease;

/* Smooth scrolling */
scroll-behavior: smooth;

/* Fast feedback */
transition: all 0.2s ease;

/* Slower animations */
transition: all 0.4s ease;
```

### Common Animations

#### Float Animation (Hero)
```css
@keyframes float {
    0%, 100% { transform: translateY(-50%) translateX(0px); }
    50% { transform: translateY(-50%) translateX(20px); }
}
```

#### Slide Up Animation (Info Box)
```css
@keyframes slideUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}
```

#### Bounce Animation (Icons)
```css
@keyframes flagBounce {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.2); }
}
```

### Hover Effects
- **Small Lift**: `transform: translateY(-3px)` or `translateY(-5px)`
- **Scale**: `transform: scale(1.05)` or `scale(1.08)`
- **Shadow**: Increase shadow on hover
- **Color**: Lighten or shift hue
- **Border**: Add or increase border

### Duration Guidelines
- Micro-interactions: 200ms - 300ms
- Standard interactions: 300ms - 400ms
- Page transitions: 400ms - 600ms
- Animations: 600ms - 1000ms

---

## Component Library

### Buttons

#### Primary Button
```css
.btn-primary {
    background: white;
    color: #667eea;
    padding: 14px 36px;
    border-radius: 8px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}

.btn-primary:hover {
    background: #f5f5f5;
    transform: translateY(-3px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
}

.btn-primary:focus {
    outline: 3px solid rgba(255, 255, 255, 0.5);
    outline-offset: 2px;
}
```

#### Secondary Button
```css
.btn-secondary {
    background: transparent;
    color: white;
    border: 2px solid white;
    padding: 14px 36px;
    border-radius: 8px;
}

.btn-secondary:hover {
    background: rgba(255, 255, 255, 0.15);
    transform: translateY(-3px);
}
```

### Feature Cards
```css
.feature-card {
    background: white;
    padding: 40px 30px;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
    border: 2px solid transparent;
    transition: all 0.3s ease;
}

.feature-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 30px rgba(102, 126, 234, 0.2);
    border-color: #667eea;
}
```

### Form Inputs
```css
input, textarea, select {
    padding: 12px 14px;
    border: 2px solid #e5e7eb;
    border-radius: 8px;
    font-size: 16px;
    font-family: inherit;
}

input:focus, textarea:focus, select:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
}
```

---

## Responsive Breakpoints

| Device | Width | Breakpoint |
|--------|-------|------------|
| Mobile | 320px - 767px | ≤768px |
| Tablet | 768px - 1024px | 768px-1024px |
| Desktop | 1025px+ | >1024px |
| Large Desktop | 1400px+ | max-width limit |

### Container Widths
- Mobile: Full width - 20px padding
- Tablet: 90% max
- Desktop: 1200px max
- Large: 1400px max

---

## Glassmorphism Effects

### Backdrop Blur
```css
backdrop-filter: blur(10px);
background: rgba(255, 255, 255, 0.15);
border: 1px solid rgba(255, 255, 255, 0.3);
```

### Usage
- Hero badge background
- Navbar elements
- Semi-transparent overlays
- Premium card effect

---

## Gradient Palette

### Hero Gradient
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
```

### Navbar Gradient
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Stats Gradient
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Section Gradient
```css
background: linear-gradient(135deg, #f8f9fb 0%, #ffffff 100%);
```

---

## Logo & Branding

### Logo
- Icon: 🎓 (Academic cap emoji)
- Size: 42px (navbar), 50px (in icon container)
- Background: rgba(255, 255, 255, 0.15) with blur
- Hover effect: Scale 1.08, lighter background

### Company Name
- Text: "AbroadLearn"
- Size: 22px
- Weight: 800
- Color: White
- Letter-spacing: 0.5px

### Tagline
- Text: "Study Global"
- Size: 11px
- Weight: 500
- Color: rgba(255, 255, 255, 0.85)
- Letter-spacing: 1px uppercase

---

## Accessibility Colors

### High Contrast Links
- Default: #667eea
- Visited: #764ba2
- Hover: #5568d3
- Focus: Outlined in #667eea

### Focus Indicators
```css
outline: 2px solid #667eea;
outline-offset: 2px-4px;
border-radius: 2px-4px;
```

---

## Print Styles

### General Rules
- Hide navigation and footer
- Use darker colors
- Remove shadows
- Remove animations
- Use black text on white
- Show full URLs for links

---

## Best Practices

### DO ✅
- Use the primary color for actions
- Maintain consistent spacing
- Use shadows for depth
- Provide focus states
- Test color contrast
- Use semantic HTML
- Maintain 16px minimum font size
- Use gradients for visual interest

### DON'T ❌
- Use more than 2 font families
- Mix warm and cool gradients
- Skip focus states
- Use text for navigation only
- Rely on color alone
- Create jarring animations
- Use small, unreadable fonts
- Disable focus outlines

---

## Implementation Examples

### Header Section
```html
<section class="hero">
    <div class="hero-content">
        <div class="hero-badge">Badge Text</div>
        <h1 class="hero-title">Title</h1>
        <p class="hero-subtitle">Subtitle</p>
        <div class="hero-cta">
            <a class="btn btn-primary">Primary</a>
            <a class="btn btn-secondary">Secondary</a>
        </div>
    </div>
</section>
```

### Feature Card
```html
<div class="feature-card">
    <div class="feature-icon">🎓</div>
    <h3>Title</h3>
    <p>Description text</p>
    <a href="#" class="feature-link">Learn More →</a>
</div>
```

### Form Group
```html
<div class="form-group">
    <label for="field-id">Label Text</label>
    <input type="text" id="field-id" placeholder="Placeholder">
</div>
```

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | Jan 2026 | Initial design system created |
| 1.1 | Jan 2026 | Added accessibility guidelines |
| 1.2 | Jan 2026 | Added component library |

---

## Questions?

For design questions or system updates, contact the design team.
