# Architecture Overview

## Bulletproof React Architecture

This project follows the [bulletproof-react](https://github.com/alan2207/bulletproof-react) architecture pattern, emphasizing:

- Feature-based folder structure
- Clear separation of concerns
- Type safety with TypeScript
- Scalable and maintainable code

## Application Flow

```mermaid
graph TD
    A[main.tsx] --> B[App.tsx]
    B --> C[AppProvider]
    C --> |Theme + Query + Data Init| D[RouterProvider]
    D --> E[AppLayout]
    E --> F[Sidebar]
    E --> G[Outlet Routes]
    F --> F1[Navigation]
    F --> F2[Search]
    F --> F3[User Info]
    G --> G1[BoardView]
    G --> G2[ProjectsList]
    G --> G3[SettingsPage]

    style C fill:#e1f5ff,color:#000000
    style E fill:#fff4e1,color:#000000
```

## Feature Structure

Each feature follows a consistent structure:

```
features/
└── board/
    ├── components/        # Feature components
    │   ├── board-view.tsx
    │   ├── board-column.tsx
    │   └── issue-card.tsx
    ├── hooks/            # Feature-specific hooks (future)
    ├── api/              # API calls (future)
    └── index.ts          # Public exports
```

## State Management

```
┌─────────────────────────────────────────────────┐
│                  Zustand Stores                 │
├─────────────────────────────────────────────────┤
│                                                 │
│  useProjectStore                                │
│  ├── projects: Project[]                        │
│  ├── currentProject: Project | null             │
│  └── actions: setProjects, setCurrentProject    │
│                                                 │
│  useIssueStore                                  │
│  ├── issues: Issue[]                            │
│  ├── selectedIssue: Issue | null                │
│  └── actions: addIssue, updateIssue, delete...  │
│                                                 │
│  useUserStore                                   │
│  ├── users: User[]                              │
│  ├── currentUser: User | null                   │
│  └── actions: setUsers, setCurrentUser          │
│                                                 │
└─────────────────────────────────────────────────┘
            │
            ▼
    Components subscribe to stores
    and trigger actions
```

## Data Flow

### Creating an Issue

```mermaid
graph TD
    A[User Action] --> B[CreateIssueDialog]
    B --> C[Form validation]
    C --> D[useIssueStore.addIssue]
    D --> E[Generate ID - nanoid]
    D --> F[Add timestamps]
    D --> G[Update store state]
    E & F & G --> H[BoardView re-renders]
    H --> I[Filter by status]
    H --> J[Update columns]
    I & J --> K[IssueCard displays new issue]

    style A fill:#fff4e1,color:#000000
    style D fill:#e1f5ff,color:#000000
    style K fill:#e8f5e9,color:#000000
```

### Updating an Issue

```mermaid
graph TD
    A[User clicks IssueCard] --> B[setSelectedIssue]
    B --> C[IssueDetailDialog opens]
    C --> D[User edits fields]
    C --> E[Changes on blur/select]
    D & E --> F[updateIssue]
    F --> G[Merge updates]
    F --> H[Update timestamp]
    F --> I[Update store state]
    G & H & I --> J[BoardView re-renders]
    J --> K[IssueCard shows updates]

    style A fill:#fff4e1,color:#000000
    style F fill:#e1f5ff,color:#000000
    style K fill:#e8f5e9,color:#000000
```

## Component Composition

### Example: BoardView

```
BoardView
│
├── Header
│   ├── Team avatars
│   ├── Filter button
│   └── Create button → Opens CreateIssueDialog
│
├── BoardColumn (To Do)
│   └── IssueCard[] → Opens IssueDetailDialog
│
├── BoardColumn (In Progress)
│   └── IssueCard[]
│
├── BoardColumn (Done)
│   └── IssueCard[]
│
├── IssueDetailDialog (conditional)
│   ├── Input fields
│   ├── Select dropdowns
│   ├── Avatar display
│   └── Delete button
│
└── CreateIssueDialog (conditional)
    ├── Title input
    ├── Description textarea
    ├── Type select
    ├── Priority select
    └── Assignee select
```

## Routing Structure

```
/                    → BoardView (default project)
/projects            → ProjectsList
/settings            → SettingsPage
```

All routes are wrapped in `AppLayout` which provides:

- Consistent sidebar navigation
- Page-level layout
- Route-based rendering

## Type Safety

### Type Flow

```
types/index.ts
    │
    ├─── Defines core types
    │    (Issue, Project, User)
    │
    ├─── Defines enums as const objects
    │    (IssueStatus, IssuePriority, IssueType)
    │
    ▼
Used throughout the app:
    │
    ├─── Store interfaces
    ├─── Component props
    ├─── Function parameters
    └─── API responses (future)
```

### Import Strategy

```typescript
// Types are imported separately
import type { Issue, User } from "@/types";

// Values (enums) are imported normally
import { IssueStatus, IssuePriority } from "@/types";
```

## UI Component Pattern

All UI components follow this pattern:

```typescript
// 1. Type-safe props with forwardRef support
interface ComponentProps extends HTMLAttributes<HTMLElement> {
  variant?: "default" | "outline";
}

// 2. ForwardRef for ref passing
const Component = forwardRef<HTMLElement, ComponentProps>(
  ({ className, variant, ...props }, ref) => {
    // 3. Conditional styling with cn utility
    return (
      <element
        ref={ref}
        className={cn(baseClasses, variantClasses, className)}
        {...props}
      />
    );
  }
);

// 4. Display name for DevTools
Component.displayName = "Component";
```

## Future Enhancements

### API Integration

```
features/
└── board/
    ├── api/
    │   ├── get-issues.ts
    │   ├── create-issue.ts
    │   └── update-issue.ts
    └── queries/
        └── use-issues.ts (React Query hook)
```

### Drag and Drop

```
BoardColumn
    │
    ├─── react-beautiful-dnd
    │
    ├─── Droppable zone
    │   └── Draggable items
    │
    └─── onDragEnd handler
        └── updateIssueStatus()
```

### Real-time Updates

```
WebSocket connection
    │
    ├─── Subscribe to project channel
    │
    ├─── Listen for issue updates
    │
    └─── Update store on message
        └── Trigger re-render
```

## Testing Strategy

### Unit Tests (Vitest)

- Component rendering
- User interactions
- Store actions
- Utility functions

### Integration Tests

- Feature workflows
- Store interactions
- Router navigation

### E2E Tests (Future)

- Complete user journeys
- Cross-browser testing

## Performance Considerations

1. **Code Splitting** - Routes are lazy-loaded
2. **Memo/Callback** - Prevent unnecessary re-renders
3. **Virtual Lists** - For large issue lists (future)
4. **Optimistic Updates** - Immediate UI feedback
5. **Query Caching** - React Query for data management

## Security Considerations

1. **Type Safety** - TypeScript prevents type errors
2. **Input Validation** - Form validation (to be enhanced)
3. **XSS Prevention** - React escapes by default
4. **Authentication** - To be implemented
5. **Authorization** - Role-based access control (future)
