# Workbench

A modern Project Management app built with React, TypeScript, and Tailwind CSS, following bulletproof-react architecture principles.

> [!NOTE]
> This repository serves as a learning playground for software development. While functional, it's intentionally opinionated, showcasing my views on architecture, rulesets, and development practices.

## Features

- 📋 **Kanban Board** - Drag-and-drop issue management with To Do, In Progress, and Done columns
- 🎫 **Issue Management** - Create, view, edit, and delete issues with detailed information
- 🏷️ **Issue Types** - Support for Tasks, Bugs, and Stories
- ⚡ **Priority Levels** - Low, Medium, High, and Urgent priorities
- 👥 **User Management** - Assign issues to team members
- 🎨 **Modern UI** - Interface built with shadcn-inspired components
- 🔍 **Search & Filter** - Quickly find issues (coming soon)
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile (coming soon)

## Tech Stack

- **React 19** - Latest React with modern features
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Zustand** - Lightweight state management
- **React Router** - Client-side routing
- **React Query** - Data fetching and caching
- **Lucide React** - Beautiful icons
- **Vitest** - Fast unit testing

## Project Structure

Following bulletproof-react architecture:

```
src/
├── app/                   # App-level setup
│   ├── app.tsx            # Main app component
│   ├── provider.tsx       # Global providers
│   └── router.tsx         # Route configuration
├── components/            # Shared components
│   ├── layout/            # Layout components (Sidebar, Header)
│   ├── theme-provider.tsx
│   └── ui/                # UI components (Button, Card, Dialog, etc.)
├── features/              # Feature-based modules
│   ├── board/             # Kanban board feature
│   ├── issues/            # Issue management
│   ├── projects/          # Project management
│   └── settings/          # Settings page
├── lib/                   # Utilities and helpers
│   ├── logger.ts
│   └── mock-data.ts       # Mock data for development
├── stores/                # Zustand state stores
│   ├── use-issue-store.ts
│   ├── use-project-store.ts
│   └── use-user-store.ts
├── types/                 # TypeScript type definitions
│   └── index.ts
└── utils/                 # Utility functions
    └── cn.ts              # Class name utility
```

## Getting Started

### Prerequisites

- Node.js >= 22.13.1
- pnpm >= 10.4.0

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Run tests
pnpm test

# Lint code
pnpm lint
```

## Usage

### Board View

The main board view displays issues in three columns:

- **To Do** - New and planned issues
- **In Progress** - Issues currently being worked on
- **Done** - Completed issues

Click on any issue card to view details and make changes.

### Creating Issues

1. Click the "Create Issue" button in the header
2. Fill in the issue details:
    - Title (required)
    - Description
    - Type (Task, Bug, Story)
    - Priority (Low, Medium, High, Urgent)
    - Assignee
3. Click "Create Issue" to add it to the board

### Editing Issues

1. Click on an issue card to open the detail view
2. Edit any field directly
3. Changes are saved automatically
4. Click outside or press ESC to close

### Projects

Navigate to the Projects page to:

- View all projects
- Switch between projects
- Create new projects (coming soon)

## Development

### Code Style

This project follows specific coding guidelines:

- Avoid `else` by using early returns
- Prefer functional programming over classes
- Use `const` instead of `let` when possible
- Never use `any` or `as` in TypeScript
- Use objects with `as const` instead of enums
- Write small, focused functions

### Component Architecture

- **UI Components** - Reusable, styled components in `components/ui/`
- **Feature Components** - Feature-specific components in `features/*/components/`
- **Layout Components** - App layout components in `components/layout/`

### State Management

Using Zustand for simple, type-safe state management:

- `useIssueStore` - Issue state and operations
- `useProjectStore` - Project state
- `useUserStore` - User data

## Roadmap

- [ ] Drag-and-drop issue reordering
- [ ] Issue comments and activity log
- [ ] Advanced filtering and search
- [ ] Real-time collaboration
- [ ] Backend API integration
- [ ] File attachments
- [ ] Sprint planning
- [ ] Reports and analytics

## License

MIT

## Acknowledgments

- Architecture inspired by [bulletproof-react](https://github.com/alan2207/bulletproof-react)
- UI components based on [shadcn/ui](https://ui.shadcn.com/)
- Icons by [Lucide](https://lucide.dev/)
