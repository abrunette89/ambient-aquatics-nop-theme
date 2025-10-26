# 🐠 Ambient Aquatics - Coming Soon Page

A beautiful, responsive under construction page for your Ambient Aquatics nopCommerce theme.

## ✨ Features

- **Aquatic Theme**: Beautiful gradient background with aquatic colors
- **Responsive Design**: Looks great on desktop, tablet, and mobile
- **Modern Fonts**: Uses Brandon Grotesque, Oxygen, and Lobster fonts
- **Tailwind CSS**: Utility-first CSS framework integration
- **Glass Morphism**: Modern frosted glass effects
- **Animated Elements**: Floating bubbles and wave animations
- **Email Signup**: Newsletter subscription form
- **Font Integration**: Adobe Fonts and local fonts working together
- **Modern Sass**: Uses latest Sass syntax with no deprecation warnings
- **Professional JavaScript**: Clean, modular JavaScript architecture

## 🎨 Design Elements

### Colors Used
- **Primary Brand**: `#409cff` (Ambient Blue)
- **Accent**: `#41EAD4` (Aquatic Teal)
- **Aquatic Blue**: `#0077be`
- **Aquatic Teal**: `#008b8b`
- **Aquatic Green**: `#20b2aa`

### Typography
- **Headers**: Brandon Grotesque (Adobe Fonts)
- **Body Text**: Oxygen (Local font)
- **Brand/Logo**: Lobster (Local font)

## 🛠️ Customization

### Quick Text Changes
Edit these variables in `src/scss/_variables.scss`:

```scss
$coming-soon-title: "Ambient Aquatics";
$coming-soon-subtitle: "Something Amazing is Coming";
$coming-soon-description: "We're creating an extraordinary aquatic experience...";
$coming-soon-email: "info@ambientaquatics.com";
```

### File Structure
- **Page Content**: `Views/Home/Index.cshtml`
- **Styles**: `src/scss/page/_coming-soon.scss`
- **JavaScript**: `src/js/main.js` (includes coming soon functionality)
- **Compiled Assets**: Auto-generated in `Content/` folder

## 📝 Setup Instructions

1. **Deploy the theme**: `npm run deploy`
2. **Set as active theme** in nopCommerce admin
3. **Adobe Fonts**: Already configured with your project ID `emt1pdv`
4. **Email signup**: Currently shows alert (replace with actual form handling)

## 🚀 Going Live

When ready to replace with your full site:

1. Replace `Views/Home/Index.cshtml` with your actual homepage
2. Remove or comment out `@use 'page/coming-soon';` in `main.scss`
3. Build and deploy: `npm run deploy`

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px  
- **Desktop**: > 1024px

## 🎯 Features Highlighted

- Premium Fish & Marine Life
- Live Coral & Reef Systems
- Professional Aquarium Equipment
- Expert Consultation & Support

## 💌 Email Integration

The email signup form includes professional validation and notification system. To integrate with a real email service:

1. **Update the `submitEmail()` function** in `src/js/main.js`
2. **Replace the endpoint** `/api/newsletter/subscribe` with your actual API
3. **Add server-side handling** in nopCommerce controller if needed
4. **Configure email service** (Mailchimp, ConvertKit, SendGrid, etc.)

### Features Included:
- ✅ **Email validation** with proper regex
- ✅ **Professional notifications** with styled toast messages
- ✅ **Keyboard support** (Enter key submits form)
- ✅ **Error handling** with user feedback
- ✅ **Auto-dismiss** notifications after 5 seconds

## 🛠️ Technical Details

### Modern Sass Architecture
- ✅ **Zero Deprecation Warnings**: All SCSS uses latest Sass syntax
- ✅ **Modern Imports**: Uses `@use` instead of deprecated `@import`
- ✅ **Color Functions**: Uses `color.adjust()` and `color.scale()` instead of `lighten()`/`darken()`
- ✅ **Map Functions**: Uses `map.get()` instead of deprecated `map-get()`
- ✅ **Modular Structure**: Clean separation of concerns

### Build Pipeline
- **Sass 1.93.2**: Latest Sass compiler with modern API
- **Tailwind CSS v3.4.16**: Stable production version
- **PostCSS**: Modern CSS processing with autoprefixer
- **Gulp 4.0.2**: Task runner with modern JavaScript
- **Source Maps**: Full debugging support for development

### Browser Support
- **Modern Browsers**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Mobile**: iOS Safari 14+, Chrome Mobile 90+
- **Responsive**: Mobile-first design with Tailwind breakpoints
- **Progressive Enhancement**: Graceful degradation for older browsers

---

**Ready to make waves in the aquarium industry! 🌊**