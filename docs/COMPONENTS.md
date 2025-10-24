# Component Documentation

## UI Components

### Button

Versatile button component with multiple variants and sizes.

**Variants:**

- `default` - Primary blue button
- `destructive` - Red button for dangerous actions
- `outline` - Outlined button
- `secondary` - Gray secondary button
- `ghost` - Transparent button with hover effect
- `link` - Text link style

**Sizes:** `sm`, `default`, `lg`, `icon`

### Card

Container component for grouping related content.

**Sub-components:**

- `Card` - Main container
- `CardHeader` - Header section
- `CardTitle` - Title text
- `CardDescription` - Description text
- `CardContent` - Main content area
- `CardFooter` - Footer section

### Avatar

User avatar component with image and fallback support.

**Sub-components:**

- `Avatar` - Container
- `AvatarImage` - Image element
- `AvatarFallback` - Fallback text/initials

### Badge

Label component for tags and status indicators.

**Variants:**

- `default` - Dark badge
- `secondary` - Gray badge
- `destructive` - Red badge
- `outline` - Outlined badge
- `success` - Green badge
- `warning` - Yellow badge
- `info` - Blue badge

### Dialog

Modal dialog component for displaying content over the main page.

**Sub-components:**

- `Dialog` - Container with open state
- `DialogContent` - Main content area
- `DialogHeader` - Header section
- `DialogTitle` - Title text
- `DialogDescription` - Description text
- `DialogClose` - Close button

### Input

Text input field with consistent styling.

### Textarea

Multi-line text input with consistent styling.

### Select

Dropdown select component with custom styling.

## Layout Components

### Sidebar

Left navigation sidebar with:

- Project logo and name
- Search input
- Navigation links (Board, Projects, Settings)
- User profile section

### Header

Top header bar with:

- Page title
- Team member avatars
- Filter button
- Create Issue button

### AppLayout

Main layout wrapper combining sidebar and content area.

## Feature Components

### Board Components

#### BoardView

Main board view displaying three columns with issues.

**Features:**

- Three columns: To Do, In Progress, Done
- Issue count badges
- Create issue dialog
- Issue detail dialog

#### BoardColumn

Column component for displaying issues by status.

**Props:**

- `title` - Column title
- `status` - Issue status
- `issues` - Array of issues
- `onIssueClick` - Click handler
- `onAddIssue` - Add button handler

#### IssueCard

Card displaying issue information.

**Displays:**

- Issue title
- Description preview
- Type icon (Task, Bug, Story)
- Priority badge
- Assignee avatar

### Issue Components

#### CreateIssueDialog

Dialog for creating new issues.

**Fields:**

- Title (required)
- Description
- Type (Task, Bug, Story)
- Priority (Low, Medium, High, Urgent)
- Assignee

#### IssueDetailDialog

Dialog for viewing and editing issue details.

**Features:**

- Edit title and description
- Change status, priority, type
- Reassign to different user
- View reporter and dates
- Delete issue
- Add comments (UI ready)

### Project Components

#### ProjectsList

Grid view of all projects.

**Features:**

- Project cards with key and description
- Click to select project
- Empty state with create button

### Settings Components

#### SettingsPage

User settings interface.

**Sections:**

- Profile settings (name, email)
- Appearance (theme selection)
- Notifications preferences
- Security settings

## State Management

### useIssueStore

Manages issue state and operations.

**State:**

- `issues` - Array of all issues
- `selectedIssue` - Currently selected issue

**Actions:**

- `setIssues` - Set all issues
- `setSelectedIssue` - Select an issue
- `addIssue` - Create new issue
- `updateIssue` - Update issue fields
- `deleteIssue` - Remove issue
- `updateIssueStatus` - Change issue status

### useProjectStore

Manages project state.

**State:**

- `projects` - Array of projects
- `currentProject` - Active project

**Actions:**

- `setProjects` - Set all projects
- `setCurrentProject` - Switch project
- `addProject` - Create new project

### useUserStore

Manages user data.

**State:**

- `users` - Array of all users
- `currentUser` - Logged-in user

**Actions:**

- `setUsers` - Set all users
- `setCurrentUser` - Set current user

## Types

### Issue

```typescript
{
  id: string
  projectId: string
  title: string
  description: string
  status: "todo" | "in_progress" | "done"
  priority: "low" | "medium" | "high" | "urgent"
  type: "task" | "bug" | "story"
  assigneeId?: string
  reporterId: string
  createdAt: Date
  updatedAt: Date
}
```

### Project

```typescript
{
    id: string;
    name: string;
    key: string;
    description: string;
    createdAt: Date;
    updatedAt: Date;
}
```

### User

```typescript
{
  id: string
  name: string
  email: string
  avatar?: string
}
```
