# Resource Explorer - Rick & Morty Characters

A modern, responsive React application for exploring characters from the Rick & Morty universe. Built with Next.js, TypeScript, and TailwindCSS.

![Resource Explorer Screenshot](https://images.pexels.com/photos/33265/science-fiction-robot-android-cyborg.jpg?auto=compress&cs=tinysrgb&w=1200)

## ✨ Features

### Core Functionality
- **Character Browsing**: Paginated list of Rick & Morty characters
- **Search**: Debounced search (400ms) by character name
- **Filtering**: Filter characters by status (Alive, Dead, Unknown)
- **Sorting**: Alphabetical sorting (A-Z / Z-A)
- **Favorites**: Add/remove characters from favorites with localStorage persistence
- **Detail View**: Individual character pages with comprehensive information

### Advanced Features
- **URL State Management**: All filters and pagination state reflected in URL
- **Request Cancellation**: In-flight requests cancelled when filters change
- **Dark/Light Mode**: Theme toggle with persistent preferences
- **Optimistic UI**: Immediate feedback for favorite toggles
- **Error Handling**: Comprehensive error states with retry functionality
- **Loading States**: Skeleton loaders and smooth transitions
- **Responsive Design**: Optimized for mobile, tablet, and desktop

### Accessibility & UX
- **Semantic HTML**: Proper heading hierarchy and landmarks
- **Keyboard Navigation**: Full keyboard accessibility
- **Screen Reader Support**: ARIA labels and alt text
- **Empty States**: Helpful messages when no results found
- **Scroll Preservation**: Maintains scroll position when navigating back

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd resource-explorer
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## 🏗️ Architecture & Technical Decisions

### Tech Stack
- **Framework**: Next.js 13 with App Router
- **Language**: TypeScript for type safety
- **Styling**: TailwindCSS with shadcn/ui components
- **State Management**: TanStack Query (React Query) for server state
- **Local State**: React hooks (useState, useEffect)
- **Theme**: next-themes for dark/light mode

### Key Design Decisions

#### 1. TanStack Query for Data Fetching
- **Why**: Excellent caching, background refetch, and error handling
- **Benefits**: Reduced API calls, optimistic updates, stale-while-revalidate
- **Trade-offs**: Additional dependency, learning curve

#### 2. URL-Based State Management
- **Why**: Shareable URLs, back button support, SEO benefits
- **Implementation**: URLSearchParams with Next.js router
- **Benefits**: Better UX, bookmarkable states

#### 3. Component Architecture
- **Pattern**: Composition over inheritance
- **Structure**: Atomic design principles with reusable components
- **Benefits**: Maintainable, testable, reusable code

#### 4. AbortController for Request Cancellation
- **Why**: Prevent race conditions and unnecessary API calls
- **Implementation**: Cancel previous requests when new ones start
- **Benefits**: Better performance, reduced server load

#### 5. Local Storage for Favorites
- **Why**: Simple persistence without backend complexity
- **Implementation**: Custom hooks with error handling
- **Trade-offs**: Data not synced across devices

### File Structure

```
├── app/                    # Next.js app router
│   ├── characters/[id]/    # Character detail pages
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable UI components
│   ├── ui/               # shadcn/ui components
│   ├── character-card.tsx
│   ├── search-filters.tsx
│   └── ...
├── hooks/                # Custom React hooks
├── lib/                  # Utilities and API functions
├── providers/            # Context providers
├── types/               # TypeScript type definitions
└── README.md
```

## 🎯 What Would Be Shipped Next

Given more time, these features would be prioritized:

### High Priority
1. **Infinite Scroll**: Replace pagination for better mobile UX
2. **Advanced Search**: Search by species, location, episode
3. **Favorites Sync**: Backend API for cross-device synchronization
4. **PWA Features**: Offline support, app installation
5. **Character Comparison**: Side-by-side character comparison tool

### Medium Priority
1. **Episode Information**: Detailed episode data and character appearances
2. **Location Explorer**: Browse locations from the show
3. **Character Stats**: Visual charts and statistics
4. **Sharing**: Social sharing for characters and favorites
5. **Bulk Actions**: Select multiple characters for batch operations

### Low Priority
1. **Character Timeline**: Episode appearance chronology
2. **Related Characters**: Character relationship mapping
3. **Custom Lists**: User-created character collections
4. **Export Data**: Download favorites as JSON/CSV
5. **Advanced Filtering**: Multiple status filters, date ranges

## 🧪 Testing Strategy

For a production application, I would implement:

### Unit Tests
- Component rendering and props
- Custom hooks (useFavorites, useDebounce)
- Utility functions
- API functions with mocked responses

### Integration Tests
- User workflows (search → filter → detail → favorite)
- URL state management
- Error handling flows
- Theme switching

### E2E Tests
- Critical user journeys
- Cross-browser compatibility
- Accessibility testing
- Performance testing

### Testing Tools
- Jest + React Testing Library for unit/integration
- Playwright for E2E testing
- Lighthouse for performance audits
- axe-core for accessibility testing

## 🚀 Deployment

This app is optimized for deployment on Vercel:

1. Push to GitHub
2. Connect repository to Vercel
3. Deploy with default settings

The app uses static export configuration for broad hosting compatibility.

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- [Rick and Morty API](https://rickandmortyapi.com/) for the excellent API
- [shadcn/ui](https://ui.shadcn.com/) for beautiful UI components
- [Lucide](https://lucide.dev/) for the icon library
- Adult Swim for creating Rick and Morty