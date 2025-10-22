# 🎮 Arizona RP Crysland Website

A beautiful, modern landing page for Arizona RP Crysland gaming server with dark/light theme support.

## ✨ Features

- 🎨 **Red-Blue Color Scheme** - Authentic Arizona RP style
- 🌓 **Dark/Light Theme Toggle** - Automatic theme switching with persistence
- 📱 **Fully Responsive** - Perfect on desktop, tablet, and mobile
- ⚡ **Beautiful Animations** - Smooth transitions, hover effects, and gradients
- 🎯 **Clean Design** - Modern UI with excellent UX
- 🔗 **Social Media Integration** - Discord and VK icons in header and footer

## 🚀 Quick Start

The website is already running! Just update your links in `/app/frontend/src/data/mock.js`

### Update Your Links

1. **Social Media Links** (lines 5-6):
```javascript
discordLink: '#', // Replace with your Discord invite link
vkLink: '#' // Replace with your VK group link
```

2. **Download Links** (lines 13-14):
```javascript
downloadPC: '#', // Replace with PC version download link
downloadMobile: '#' // Replace with Mobile version download link
```

3. **Forum Link** (line 4):
```javascript
forumLink: 'https://forum.arz-crysland.ru', // Already configured
```

## 📁 Project Structure

```
/app/frontend/src/
├── components/
│   ├── Header.jsx        # Navigation bar with theme toggle
│   ├── Hero.jsx          # Main hero section
│   ├── Features.jsx      # Features grid
│   ├── Stats.jsx         # Statistics section
│   └── Footer.jsx        # Footer with social links
├── context/
│   └── ThemeContext.js   # Dark/Light theme provider
├── data/
│   └── mock.js           # ALL CONTENT AND LINKS HERE
└── App.js                # Main application
```

## 🎨 Sections

1. **Header**
   - Logo "Arizona RP Crysland"
   - Forum button
   - Discord & VK icons
   - Theme toggle

2. **Hero Section**
   - Large gradient title
   - Project description
   - Download buttons (PC & Mobile)
   - Server status indicators

3. **Features Section**
   - 6 feature cards with icons
   - Hover animations
   - Red-Blue gradient accents

4. **Stats Section**
   - Beautiful gradient background
   - 4 key server statistics
   - Animated elements

5. **Footer**
   - Logo
   - Social media icons
   - Copyright notice

## 🛠️ Tech Stack

- **Frontend:** React 19
- **Styling:** Tailwind CSS
- **Icons:** Lucide React + React Icons
- **Components:** Custom components with shadcn/ui base
- **Theme:** Context API for dark/light mode

## 📝 Content Management

All website content is managed in a single file: `/app/frontend/src/data/mock.js`

You can edit:
- Text content (titles, descriptions)
- Features list
- Statistics
- All links and URLs

Changes are applied automatically with hot reload!

## 🎯 Color Palette

### Red (Primary)
- `#DC2626` - Red-600
- `#EF4444` - Red-500

### Blue (Secondary)
- `#2563EB` - Blue-600
- `#3B82F6` - Blue-500

### Purple (Accent)
- Gradient transitions between red and blue

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🌐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

All rights reserved © 2025 Arizona RP Crysland

---

**Made with ❤️ for Arizona RP Crysland community**

---

## 📖 Русская инструкция

Подробная инструкция на русском языке доступна в файле `/app/ИНСТРУКЦИЯ.md`
# cryslandsite
