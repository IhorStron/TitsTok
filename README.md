# TitsTok - Video Landing Page

Single Page Application (SPA) landing page with video content and token system.


## Features

- **4 Screens**: Loading, Popup (Welcome), Main (Video Grid), Video Player, End Screen
- **Navigation Pages**: Trends, Inbox, Profile (Coming Soon)
- **Token System**: Initial 50 coins, spend 50 coins to unlock videos
- **Video Player**: Progress bar, skip button (after 3 seconds)
- **Responsive Design**: Mobile-first, max-width 430px
- **Smooth Transitions**: CSS transitions between screens

## Technical Stack

- Pure JavaScript (no frameworks)
- CSS3 with animations and gradients
- HTML5 video element
- Lucide icons (CDN)

## File Organization

- **Single HTML file**: All screens in one file with `.screen` sections
- **Single CSS file**: All styles organized by screen/component
- **Single JS file**: State management and screen transitions
- **Assets**: Organized by type (images, icons, videos)

## Browser Support

- Modern mobile browsers (iOS Safari, Chrome Mobile)
- Desktop not required (mobile-only design)

## PWA Support

- **Progressive Web App** ready
- Can be installed on mobile devices
- Offline support via Service Worker
- App-like experience with standalone display mode

### Installation

Users can install the app by:
1. Opening the site in a mobile browser
2. Using "Add to Home Screen" option
3. The app will launch in standalone mode

### Service Worker

- Caches static assets for offline access
- Automatically updates when new version is available
- Improves loading performance

