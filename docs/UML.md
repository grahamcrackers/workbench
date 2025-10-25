```mermaid
erDiagram
    users ||--o{ team_members : "belongs to"
    users ||--o{ project_members : "works on"
    users ||--o{ issues : "reports"
    users ||--o{ issues : "assigned to"
    users ||--o{ comments : "writes"
    users ||--o{ discussions : "creates"
    users ||--o{ issue_activities : "performs"
    users ||--o{ notifications : "receives"
    users ||--o{ issue_watchers : "watches"
    users ||--o{ time_tracking : "logs time"
    users ||--o{ issue_attachments : "uploads"
    users ||--o{ projects : "creates"
    users ||--o{ teams : "creates"

    teams ||--o{ team_members : "has"
    teams ||--o{ projects : "owns"
    teams ||--o{ discussions : "has"
    teams ||--o{ labels : "has"

    projects ||--o{ project_members : "has"
    projects ||--o{ boards : "contains"
    projects ||--o{ issues : "contains"
    projects ||--o{ sprints : "has"
    projects ||--o{ labels : "has"
    projects ||--o{ custom_fields : "defines"

    boards ||--o{ board_columns : "has"
    board_columns ||--o{ issues : "contains"

    issues ||--o{ comments : "has"
    issues ||--o{ issue_labels : "tagged with"
    issues ||--o{ issue_attachments : "has"
    issues ||--o{ issue_activities : "tracked by"
    issues ||--o{ issue_watchers : "watched by"
    issues ||--o{ issue_custom_field_values : "has"
    issues ||--o{ time_tracking : "tracked"
    issues ||--o{ issues : "parent of"
    issues }o--|| sprints : "in"

    labels ||--o{ issue_labels : "applied to"

    custom_fields ||--o{ issue_custom_field_values : "defines"

    users {
        uuid id PK
        string email UK
        string password_hash
        string first_name
        string last_name
        string avatar_url
        text bio
        enum role
        enum status
        timestamp created_at
        timestamp updated_at
        timestamp last_login_at
    }

    teams {
        uuid id PK
        string name
        text description
        string avatar_url
        uuid created_by FK
        timestamp created_at
        timestamp updated_at
    }

    team_members {
        uuid id PK
        uuid team_id FK
        uuid user_id FK
        enum role
        timestamp joined_at
    }

    projects {
        uuid id PK
        uuid team_id FK
        string name
        string key UK
        text description
        string avatar_url
        uuid created_by FK
        boolean archived
        timestamp created_at
        timestamp updated_at
    }

    project_members {
        uuid id PK
        uuid project_id FK
        uuid user_id FK
        enum role
        timestamp joined_at
    }

    boards {
        uuid id PK
        uuid project_id FK
        string name
        text description
        integer position
        timestamp created_at
        timestamp updated_at
    }

    board_columns {
        uuid id PK
        uuid board_id FK
        string name
        integer position
        integer wip_limit
        timestamp created_at
        timestamp updated_at
    }

    issues {
        uuid id PK
        uuid project_id FK
        uuid board_column_id FK
        string title
        text description
        integer issue_number
        enum type
        enum status
        enum priority
        uuid assignee_id FK
        uuid reporter_id FK
        uuid parent_issue_id FK
        uuid sprint_id FK
        integer story_points
        integer position
        date due_date
        timestamp created_at
        timestamp updated_at
        timestamp completed_at
    }

    issue_labels {
        uuid id PK
        uuid issue_id FK
        uuid label_id FK
    }

    labels {
        uuid id PK
        uuid project_id FK
        uuid team_id FK
        string name
        string color
        timestamp created_at
    }

    sprints {
        uuid id PK
        uuid project_id FK
        string name
        text goal
        date start_date
        date end_date
        enum status
        timestamp created_at
        timestamp updated_at
    }

    comments {
        uuid id PK
        uuid issue_id FK
        uuid discussion_id FK
        uuid author_id FK
        text body
        boolean edited
        timestamp created_at
        timestamp updated_at
    }

    discussions {
        uuid id PK
        uuid team_id FK
        uuid author_id FK
        string title
        text body
        boolean pinned
        boolean locked
        timestamp created_at
        timestamp updated_at
    }

    issue_attachments {
        uuid id PK
        uuid issue_id FK
        uuid uploaded_by FK
        string file_name
        string file_url
        bigint file_size
        string mime_type
        timestamp created_at
    }

    issue_activities {
        uuid id PK
        uuid issue_id FK
        uuid user_id FK
        enum action_type
        json old_value
        json new_value
        timestamp created_at
    }

    notifications {
        uuid id PK
        uuid user_id FK
        enum type
        string title
        text message
        boolean read
        string reference_type
        uuid reference_id
        timestamp created_at
    }

    issue_watchers {
        uuid id PK
        uuid issue_id FK
        uuid user_id FK
        timestamp created_at
    }

    custom_fields {
        uuid id PK
        uuid project_id FK
        string name
        enum field_type
        json options
        boolean required
        timestamp created_at
    }

    issue_custom_field_values {
        uuid id PK
        uuid issue_id FK
        uuid custom_field_id FK
        json value
    }

    time_tracking {
        uuid id PK
        uuid issue_id FK
        uuid user_id FK
        integer time_spent
        text description
        timestamp logged_at
        timestamp created_at
    }
```
