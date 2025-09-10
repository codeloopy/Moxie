# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Commands

### Development
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality

### Package Management
- `npm install` - Install all dependencies
- `npm install <package>` - Install new dependency
- `npm install -D <package>` - Install new dev dependency

## Architecture & Structure

### Tech Stack
- **React 19** with functional components and hooks
- **Vite** as build tool with SWC for fast refresh
- **Tailwind CSS v4** for styling (using the new Vite plugin)
- **Lucide React** for icons
- **ESLint** with React hooks and refresh plugins

### Project Structure
```
src/
├── main.jsx           # Application entry point
├── App.jsx            # Root component
├── Data.js            # Static data exports (user data)
├── components/        # React components directory
│   ├── Header.jsx     # Main header with branding, progress, search
│   ├── Filters.jsx    # Priority filter buttons
│   └── SearchBar.jsx  # Search input component
├── App.css           # Component-specific styles
└── index.css         # Global styles
```

### Component Architecture
- **Functional Components**: All components use modern React hooks pattern
- **Local State Management**: Components manage their own state with `useState`
- **Component Composition**: App.jsx serves as the main layout composer
- **Shared Data**: Static data is exported from `Data.js` and imported where needed

### Key Patterns
- **Conditional CSS Classes**: Uses template literals with ternary operators for dynamic styling
- **Icon Integration**: Lucide React icons imported as named exports
- **Responsive Design**: Tailwind classes handle responsive behavior
- **State Isolation**: Each component manages its own state independently

### Current Application State
This appears to be a productivity/todo application called "Moxie" with:
- Header showing app branding and user profile
- Progress bar for task completion tracking
- Search functionality for filtering todos
- Priority-based filtering system (All, High, Medium, Low)
- Modern, glassmorphic UI design with gradients and backdrop blur

### Configuration Files
- `vite.config.js` - Configured with React SWC and Tailwind CSS plugins
- `eslint.config.js` - Modern flat config with React hooks rules and custom unused vars pattern
- No TypeScript configuration (pure JavaScript project)

## Development Guidelines

### Code Style
- Use ES6+ features and ES modules (`import`/`export`)
- Functional components with hooks over class components
- Use descriptive component and variable names
- Follow the existing pattern of separating components into individual files

### File Organization
- Components go in `/src/components/`
- Shared data/constants in `/src/Data.js`
- Component-specific styles can be in separate CSS files if needed

### State Management
- Currently uses local component state with `useState`
- No global state management library is configured
- For adding global state, consider Context API or a lightweight solution

### Styling Approach
- Tailwind CSS v4 with utility-first approach
- Uses modern features like backdrop-blur and gradients
- Responsive design with mobile-first approach (max-w-md container)
- Glassmorphic design pattern with transparency and blur effects
