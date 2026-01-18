# CSS Customization Templates

This file contains ready-to-use color schemes and customization templates for your portfolio.

## 🎨 Color Scheme Templates

### Copy and paste into `css/style.css` :root section

---

## 1️⃣ Default Purple Theme (Current)

```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #8b5cf6;
    --accent-color: #ec4899;
}
```

---

## 2️⃣ Ocean Blue Theme

```css
:root {
    --primary-color: #0077be;
    --secondary-color: #00d4ff;
    --accent-color: #00b4d8;
}
```

---

## 3️⃣ Forest Green Theme

```css
:root {
    --primary-color: #10b981;
    --secondary-color: #059669;
    --accent-color: #047857;
}
```

---

## 4️⃣ Sunset Orange Theme

```css
:root {
    --primary-color: #f97316;
    --secondary-color: #ea580c;
    --accent-color: #d97706;
}
```

---

## 5️⃣ Midnight Blue Theme

```css
:root {
    --primary-color: #0f172a;
    --secondary-color: #1e293b;
    --accent-color: #3b82f6;
}
```

---

## 6️⃣ Rose Pink Theme

```css
:root {
    --primary-color: #ec4899;
    --secondary-color: #db2777;
    --accent-color: #be185d;
}
```

---

## 7️⃣ Teal Theme

```css
:root {
    --primary-color: #14b8a6;
    --secondary-color: #0d9488;
    --accent-color: #0f766e;
}
```

---

## 8️⃣ Indigo Theme

```css
:root {
    --primary-color: #4f46e5;
    --secondary-color: #4338ca;
    --accent-color: #3730a3;
}
```

---

## 9️⃣ Amber/Gold Theme

```css
:root {
    --primary-color: #f59e0b;
    --secondary-color: #d97706;
    --accent-color: #b45309;
}
```

---

## 🔟 Red Crimson Theme

```css
:root {
    --primary-color: #dc2626;
    --secondary-color: #b91c1c;
    --accent-color: #7f1d1d;
}
```

---

## 🎯 How to Apply a Theme

1. Open `css/style.css`
2. Find the `:root` section (around line 1-50)
3. Replace the color values with the template above
4. Save and refresh your browser

---

## 🎨 Advanced Color Customization

### Create Your Own Theme

Use a color picker to get hex values:

```css
:root {
    --primary-color: #YOUR_COLOR_1;      /* Main brand color */
    --secondary-color: #YOUR_COLOR_2;    /* Secondary color */
    --accent-color: #YOUR_COLOR_3;       /* Accent/highlight color */
}
```

**Recommendations:**
- Primary: Your main brand color
- Secondary: A darker or different shade of primary
- Accent: Complementary color for highlights

---

## 🌈 Color Palette Resources

### Free Color Tools:
- **Coolors.co** - Generate color schemes
- **Color.adobe.com** - Adobe Color Wheel
- **Colorsinspo.com** - Color inspiration
- **Paletter.app** - Create palettes

### Tips:
- Use 3-4 colors total
- Ensure good contrast
- Test in light and dark mode
- Use complementary colors

---

## 🖌️ Font Customization

### Change Font Family

Find in `css/style.css`:
```css
--font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
```

**Replace with Google Fonts:**

1. Import in HTML `<head>`:
```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
```

2. Update CSS variable:
```css
--font-sans: 'Poppins', sans-serif;
```

**Popular Font Combinations:**
- Heading: Poppins, Playfair Display, Montserrat
- Body: Inter, Open Sans, Source Sans Pro

---

## 📏 Spacing Customization

### Modify Spacing Scale

Current scale:
```css
--spacing-xs: 0.25rem;   /* 4px */
--spacing-sm: 0.5rem;    /* 8px */
--spacing-md: 1rem;      /* 16px */
--spacing-lg: 1.5rem;    /* 24px */
--spacing-xl: 2rem;      /* 32px */
--spacing-2xl: 3rem;     /* 48px */
--spacing-3xl: 4rem;     /* 64px */
```

**For tighter spacing:**
```css
--spacing-lg: 1rem;
--spacing-xl: 1.5rem;
--spacing-2xl: 2rem;
--spacing-3xl: 3rem;
```

**For looser spacing:**
```css
--spacing-lg: 2rem;
--spacing-xl: 2.5rem;
--spacing-2xl: 4rem;
--spacing-3xl: 5rem;
```

---

## 🔤 Typography Customization

### Font Sizes

Current sizes:
```css
--font-size-base: 1rem;        /* 16px */
--font-size-lg: 1.125rem;      /* 18px */
--font-size-xl: 1.25rem;       /* 20px */
--font-size-2xl: 1.5rem;       /* 24px */
--font-size-3xl: 1.875rem;     /* 30px */
--font-size-4xl: 2.25rem;      /* 36px */
--font-size-5xl: 3rem;         /* 48px */
```

**For smaller text:**
```css
--font-size-lg: 1rem;
--font-size-xl: 1.125rem;
--font-size-2xl: 1.25rem;
--font-size-3xl: 1.5rem;
--font-size-4xl: 1.875rem;
--font-size-5xl: 2.25rem;
```

**For larger text:**
```css
--font-size-lg: 1.25rem;
--font-size-xl: 1.5rem;
--font-size-2xl: 1.875rem;
--font-size-3xl: 2.25rem;
--font-size-4xl: 3rem;
--font-size-5xl: 4rem;
```

---

## 🔆 Light Mode Color Customization

Update light mode in `:root`:

```css
:root {
    /* Light Background Colors */
    --bg-primary: #ffffff;           /* Main background */
    --bg-secondary: #f8f9fa;         /* Secondary background */
    --bg-tertiary: #efefef;          /* Tertiary background */
    
    /* Light Text Colors */
    --text-primary: #1a1a1a;         /* Main text */
    --text-secondary: #666666;       /* Secondary text */
    --text-tertiary: #999999;        /* Tertiary text */
    
    /* Light Border & Shadow */
    --border-color: #e5e5e5;
    --shadow-color: rgba(0, 0, 0, 0.1);
    --shadow-color-dark: rgba(0, 0, 0, 0.2);
}
```

---

## 🌙 Dark Mode Color Customization

Update dark mode in `body.dark-mode`:

```css
body.dark-mode {
    /* Dark Background Colors */
    --dark-bg-primary: #1a1a1a;      /* Main background */
    --dark-bg-secondary: #252525;    /* Secondary background */
    --dark-bg-tertiary: #2d2d2d;     /* Tertiary background */
    
    /* Dark Text Colors */
    --dark-text-primary: #f5f5f5;    /* Main text */
    --dark-text-secondary: #b0b0b0;  /* Secondary text */
    --dark-text-tertiary: #808080;   /* Tertiary text */
    
    /* Dark Border & Shadow */
    --dark-border-color: #404040;
    --dark-shadow-color: rgba(0, 0, 0, 0.3);
    --dark-shadow-color-dark: rgba(0, 0, 0, 0.5);
}
```

---

## ⏱️ Animation Speed Customization

### Adjust animation timings

Current timings:
```css
--transition-fast: 150ms ease-in-out;
--transition-base: 300ms ease-in-out;
--transition-slow: 500ms ease-in-out;
```

**For faster animations:**
```css
--transition-fast: 100ms ease-in-out;
--transition-base: 200ms ease-in-out;
--transition-slow: 300ms ease-in-out;
```

**For slower animations:**
```css
--transition-fast: 200ms ease-in-out;
--transition-base: 400ms ease-in-out;
--transition-slow: 600ms ease-in-out;
```

---

## 🎯 Border Radius Customization

Add to `:root` for consistent border radius:

```css
:root {
    --radius-sm: 4px;
    --radius-md: 8px;
    --radius-lg: 12px;
    --radius-xl: 16px;
    --radius-2xl: 20px;
    --radius-full: 9999px;
}
```

Use in styles:
```css
border-radius: var(--radius-md);
```

---

## 🔗 Shadow Customization

Add to `:root` for consistent shadows:

```css
:root {
    --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
    --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
    --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
    --shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.1);
    --shadow-2xl: 0 25px 50px rgba(0, 0, 0, 0.15);
}
```

Use in styles:
```css
box-shadow: var(--shadow-lg);
```

---

## ✨ Gradient Customization

### Replace gradient colors throughout CSS

Find gradient definitions:
```css
background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
```

**Custom gradient example:**
```css
background: linear-gradient(135deg, #FF6B6B, #4ECDC4);
```

---

## 📱 Responsive Breakpoint Customization

Modify breakpoints in `:root`:

```css
:root {
    --breakpoint-sm: 640px;      /* Small devices */
    --breakpoint-md: 768px;      /* Medium devices */
    --breakpoint-lg: 1024px;     /* Large devices */
    --breakpoint-xl: 1280px;     /* Extra large */
    --breakpoint-2xl: 1536px;    /* 2xl screens */
}
```

---

## 🎨 Complete Theme Template

**Copy this entire template to replace :root**

```css
:root {
    /* Brand Colors - CUSTOMIZE THESE */
    --primary-color: #6366f1;
    --secondary-color: #8b5cf6;
    --accent-color: #ec4899;
    
    /* Light Mode */
    --bg-primary: #ffffff;
    --bg-secondary: #f8f9fa;
    --bg-tertiary: #efefef;
    --text-primary: #1a1a1a;
    --text-secondary: #666666;
    --text-tertiary: #999999;
    --border-color: #e5e5e5;
    --shadow-color: rgba(0, 0, 0, 0.1);
    --shadow-color-dark: rgba(0, 0, 0, 0.2);
    
    /* Dark Mode */
    --dark-bg-primary: #1a1a1a;
    --dark-bg-secondary: #252525;
    --dark-bg-tertiary: #2d2d2d;
    --dark-text-primary: #f5f5f5;
    --dark-text-secondary: #b0b0b0;
    --dark-text-tertiary: #808080;
    --dark-border-color: #404040;
    --dark-shadow-color: rgba(0, 0, 0, 0.3);
    --dark-shadow-color-dark: rgba(0, 0, 0, 0.5);
    
    /* Spacing */
    --spacing-xs: 0.25rem;
    --spacing-sm: 0.5rem;
    --spacing-md: 1rem;
    --spacing-lg: 1.5rem;
    --spacing-xl: 2rem;
    --spacing-2xl: 3rem;
    --spacing-3xl: 4rem;
    
    /* Typography */
    --font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    --font-mono: 'SF Mono', Monaco, 'Cascadia Code', monospace;
    --font-size-xs: 0.75rem;
    --font-size-sm: 0.875rem;
    --font-size-base: 1rem;
    --font-size-lg: 1.125rem;
    --font-size-xl: 1.25rem;
    --font-size-2xl: 1.5rem;
    --font-size-3xl: 1.875rem;
    --font-size-4xl: 2.25rem;
    --font-size-5xl: 3rem;
    --line-height-tight: 1.2;
    --line-height-normal: 1.5;
    --line-height-relaxed: 1.75;
    
    /* Animations */
    --transition-fast: 150ms ease-in-out;
    --transition-base: 300ms ease-in-out;
    --transition-slow: 500ms ease-in-out;
    
    /* Responsive */
    --breakpoint-sm: 640px;
    --breakpoint-md: 768px;
    --breakpoint-lg: 1024px;
    --breakpoint-xl: 1280px;
    --breakpoint-2xl: 1536px;
}
```

---

## 💾 Quick Apply Steps

1. Open `css/style.css` in your editor
2. Find the `:root` section (line 14-63)
3. Copy the desired template from above
4. Paste over the existing `:root` content
5. Save the file
6. Refresh your browser to see changes

---

## 🧪 Test Your Changes

After making customizations:
1. Test light mode
2. Test dark mode
3. Test on mobile (resize browser)
4. Test animations (scroll through page)
5. Test buttons (hover, focus, click)
6. Test form (submit)

---

## 📸 Screenshot & Export

**Export color scheme as image:**
1. Use Coolors.co
2. Create your palette
3. Export as PNG/PDF
4. Share with team

---

## 🎯 Pro Tips

✅ **Use Consistent Spacing**: Keep spacing multiples of 4px or 8px
✅ **Sufficient Contrast**: Ensure text is readable in both themes
✅ **Test Accessibility**: Check color contrast ratios
✅ **Keep Animations Smooth**: Don't go below 150ms
✅ **Mobile First**: Design for mobile, then enhance for desktop
✅ **Document Changes**: Note your customizations

---

## 📚 Additional Resources

- **Figma**: Design before coding
- **Penpot**: Open-source design tool
- **ColorHunt.co**: Color palette inspiration
- **WebAIM**: Contrast checker
- **Firefox DevTools**: Test responsive design

---

**Happy Customizing! 🎨**
