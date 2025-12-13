# The Fundamentals of Figma - Educational Platform

A modern, interactive educational website for learning Figma fundamentals, built with React, Vite, and Tailwind CSS.

## 🚀 Features

### Core Functionality
- **Interactive Tutorial System**: Step-by-step guided tutorials with visual demonstrations
- **Progress Tracking**: Automatic tracking of tutorial completion states (Not Started, Watched, Finished)
- **Responsive Design**: Fully optimized for desktop and mobile devices
- **ScrollSpy Navigation**: Active step highlighting as you scroll through tutorials
- **Sticky Layouts**: Video/image content stays visible while scrolling through steps

### Gamification
- **Completion Celebration**: Confetti animation when marking tutorials as complete
- **Status Badges**: Visual indicators for tutorial progress (Green for Finished, Yellow for Watched)
- **Progress Persistence**: localStorage integration to save your learning progress

### User Experience
- **Notion-like Aesthetic**: Clean, minimalist design inspired by Notion
- **Keyboard Shortcuts Modal**: Quick reference for Figma shortcuts
- **Tip Boxes**: Helpful hints highlighted with special styling
- **Asset Management**: Copy-to-clipboard functionality for tutorial resources
- **Mobile Menu**: Collapsible sidebar navigation on mobile devices

## 🛠️ Tech Stack

- **Framework**: React 19.2
- **Build Tool**: Vite 7.2
- **Routing**: React Router DOM 7.10
- **Styling**: Tailwind CSS 3.4
- **Icons**: Lucide React
- **Effects**: Canvas Confetti
- **Language**: JavaScript (JSX)

## 📁 Project Structure

```
Workshop-Figma/
├── src/
│   ├── components/
│   │   ├── Button.jsx              # Reusable button component
│   │   ├── CompletionButton.jsx    # Gamification completion button
│   │   ├── Hero.jsx                # Homepage hero section
│   │   ├── Layout.jsx              # Main layout wrapper
│   │   ├── ShortcutsModal.jsx      # Figma shortcuts modal
│   │   ├── TutorialCard.jsx        # Tutorial preview card
│   │   └── TutorialGrid.jsx        # Grid layout for tutorials
│   ├── data/
│   │   └── tutorials.json          # Tutorial content data
│   ├── hooks/
│   │   └── useTutorialProgress.jsx # Custom hook for progress tracking
│   ├── pages/
│   │   ├── HomePage.jsx            # Landing page
│   │   └── TutorialPage.jsx        # Tutorial detail page
│   ├── App.jsx                     # Main app component with routing
│   ├── main.jsx                    # React entry point
│   └── index.css                   # Global styles & Tailwind imports
├── public/
├── index.html
├── tailwind.config.js              # Custom Tailwind configuration
├── postcss.config.js
├── vite.config.js
└── package.json
```

## 🎨 Design System

### Colors
- **Label Colors**: Primary (black), Inverted (white), Secondary (gray), Tertiary (light gray)
- **Fill Colors**: Primary (#F8F8F8), Secondary (#F3F3F3), Tertiary (#C3C3C3), Inverted (#282828)
- **Status Colors**: Finished (green #8FF96B), Watched (yellow #F2D95B)
- **Special Gradients**:
  - Tip Box: Linear gradient from #FEF9D3 to #FDF5B9
  - Active Step: Linear gradient from #5AD0FB to #92DDF8

### Typography
- **Headings**: Garamond / EB Garamond (serif)
- **Body/UI**: Inter (sans-serif)
- **Base Size**: 18px
- **Scale**: H1 (48px), H2 (20px), Body (18px), Caption (14px)

## 🚦 Getting Started

### Prerequisites
- Node.js 20.19+ or 22.12+ (current setup uses 20.18.2 with warnings)
- npm or pnpm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd Workshop-Figma
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173` (or the port shown in terminal)

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📱 Responsive Behavior

### Desktop (lg+)
- **3-Column Layout**: Table of Contents (sticky) | Content (scrollable) | Video (sticky)
- **ScrollSpy**: Automatically highlights active step in navigation
- **Sticky Sidebars**: Both left and right sidebars remain visible while scrolling

### Mobile
- **Stacked Layout**: Header → Video → Content → Footer
- **Hidden Sidebar**: Table of contents accessible via hamburger menu
- **Full-Width Content**: Optimized for smaller screens

## 🎯 Key Features Implementation

### Progress Tracking Hook
```javascript
// States: 'not-started', 'watched', 'finished'
const { progress, markAsWatched, markAsFinished } = useTutorialProgress(tutorialId);
```

### ScrollSpy with IntersectionObserver
- Monitors step visibility
- Updates active navigation state
- Smooth scrolling to steps

### Confetti Celebration
- Triggered on tutorial completion
- 2-second delay before showing "Back to Tutorials" link
- Uses canvas-confetti library

## 📝 Adding New Tutorials

Edit `src/data/tutorials.json` following this structure:

```json
{
  "id": "unique-tutorial-id",
  "title": "Tutorial Title",
  "description": {
    "short": "Brief description",
    "long": "Detailed description with <b>HTML</b> support"
  },
  "meta": {
    "time": "10 min",
    "level": "Beginner",
    "thumbnailUrl": "https://..."
  },
  "steps": [
    {
      "stepId": 1,
      "title": "Step Title",
      "description": "Step content with <b>HTML</b>",
      "tip": "Optional tip text",
      "videoUrl": "https://...",
      "assets": [
        { "name": "Asset Name", "type": "copy", "url": "#VALUE" }
      ]
    }
  ]
}
```

## 🔧 Configuration

### Tailwind Config
Custom theme configuration in `tailwind.config.js` includes:
- Extended color palette
- Custom gradient utilities
- Typography scale
- Font families

### PostCSS
Standard PostCSS setup with Tailwind and Autoprefixer.

## 🐛 Known Issues

- Node.js version warning (requires 20.19+ for Vite 7.2, currently using 20.18.2)
- This doesn't affect functionality but shows a warning on startup

## 📄 License

[Your License Here]

## 👤 Author

Created by Floria Leger

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## ⭐ Show Your Support

Give a ⭐️ if you like this project!
