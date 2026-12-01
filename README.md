# Shared Components

## Overview

This document lists the UI components that should be built once and reused across Taskly.

The list comes from reviewing every screen in the Figma design, in both its Desktop and Mobile versions:

- **Auth:** Sign Up, Login, Forgot Password, Reset Password, Accept Invitation
- **App:** Layout, Projects List, Add/Edit Project, Project Members, Invite Member, Project Epics, Create Epic, Epic Details, Tasks Board, Add Task, Task Details, Weekly Planner & Statistics
- **States:** Loading, Empty, and Error for each of the screens above

**Rule:** a component is shared when it has the same purpose and behavior on more than one screen. Looking similar is not enough. Shared components live in `src/shared/components/`. A component used by one feature only stays inside that feature's folder.

Screenshots are stored in [`docs/screenshots/`](docs/screenshots).

---

## Shared Components

### Layout

| #   | Component    | Description                                                                                  | Used In                                                                              | Screenshot                                                  |
| --- | ------------ | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ----------------------------------------------------------- |
| 1   | AuthLayout   | Page shell for logged-out screens: logo at the top and a centered card                       | Sign Up, Login, Forgot Password, Reset Password, Accept Invitation                   | [Screenshot](docs/screenshots/auth-layout.png)              |
| 2   | Logo         | The Taskly logo (icon + wordmark)                                                            | Auth pages, Sidebar, Mobile Header, Mobile Drawer, Accept Invitation                 | [Screenshot](docs/screenshots/logo.png)                     |
| 3   | Sidebar      | Main desktop navigation, with an expandable Active Project section, Collapse, and Logout     | All authenticated desktop pages                                                      | [Screenshot](docs/screenshots/sidebar.png)                  |
| 4   | Topbar       | Desktop top bar showing the user's name, role, and avatar                                    | All authenticated desktop pages                                                      | [Screenshot](docs/screenshots/topbar.png)                   |
| 5   | MobileHeader | Mobile top bar with menu button, logo, and avatar                                            | All authenticated mobile pages                                                       | [Screenshot](docs/screenshots/mobile-header-bottom-nav.png) |
| 6   | MobileDrawer | Slide-in mobile menu with the same links as the Sidebar                                      | All authenticated mobile pages                                                       | [Screenshot](docs/screenshots/mobile-drawer.png)            |
| 7   | BottomNav    | Mobile bottom tabs (Projects only, or Epics/Tasks/Projects/Members/Details inside a project) | All authenticated mobile pages                                                       | [Screenshot](docs/screenshots/mobile-header-bottom-nav.png) |
| 8   | PageHeader   | Page title, optional subtitle, and actions on the right (button, search)                     | Projects, Add/Edit Project, Members, Epics, Create Epic, Tasks Board, Weekly Planner | [Screenshot](docs/screenshots/page-header.png)              |
| 9   | Breadcrumb   | Path to the current page (Projects › Project › Page)                                         | Add/Edit Project, Members, Epics, Create Epic, Tasks Board                           | [Screenshot](docs/screenshots/breadcrumb.png)               |

### Forms

| #   | Component            | Description                                                                             | Used In                                                                                 | Screenshot                                               |
| --- | -------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| 10  | FormField            | Wraps any input with its label, required `*` or "Optional" tag, hint, and error message | All forms                                                                               | [Screenshot](docs/screenshots/field-error.png)           |
| 11  | Input                | Text input; can have a leading or trailing icon                                         | Sign Up, Login, Forgot Password, Add/Edit Project, Create Epic, Add Task, Invite Member | [Screenshot](docs/screenshots/input.png)                 |
| 12  | PasswordInput        | Input with a show/hide eye toggle                                                       | Sign Up, Login, Reset Password                                                          | [Screenshot](docs/screenshots/password-input.png)        |
| 13  | PasswordRequirements | Checklist that ticks each password rule as the user types                               | Sign Up, Reset Password                                                                 | [Screenshot](docs/screenshots/password-requirements.png) |
| 14  | Textarea             | Multi-line input with an optional character counter (`0 / 500`)                         | Add/Edit Project, Create Epic, Add Task, Task Details, Epic Details                     | [Screenshot](docs/screenshots/textarea.png)              |
| 15  | Select               | Dropdown for picking one option                                                         | Add Task, Task Details (Status, Epic), Weekly Planner filters                           | [Screenshot](docs/screenshots/filter-select.png)         |
| 16  | MemberSelect         | Select whose options show a member's avatar and name                                    | Create Epic, Epic Details, Add Task, Task Details (Assignee)                            | [Screenshot](docs/screenshots/select-datepicker.png)     |
| 17  | DatePicker           | Date field with a calendar icon                                                         | Create Epic, Epic Details, Add Task, Task Details (Deadline / Due Date)                 | [Screenshot](docs/screenshots/select-datepicker.png)     |
| 18  | SearchInput          | Input with a search icon that filters a list                                            | Project Epics, Tasks Board (Desktop & Mobile)                                           | [Screenshot](docs/screenshots/search-input.png)          |

| #   | Component            | Description                                                                             | Used In                                                                                 | Screenshot                                               |
| --- | -------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| 10  | FormField            | Wraps any input with its label, required `*` or "Optional" tag, hint, and error message | All forms                                                                               | [Screenshot](docs/screenshots/field-error.png)           |
| 11  | Input                | Text input; can have a leading or trailing icon                                         | Sign Up, Login, Forgot Password, Add/Edit Project, Create Epic, Add Task, Invite Member | [Screenshot](docs/screenshots/input.png)                 |
| 12  | PasswordInput        | Input with a show/hide eye toggle                                                       | Sign Up, Login, Reset Password                                                          | [Screenshot](docs/screenshots/password-input.png)        |
| 13  | PasswordRequirements | Checklist that ticks each password rule as the user types                               | Sign Up, Reset Password                                                                 | [Screenshot](docs/screenshots/password-requirements.png) |
| 14  | Textarea             | Multi-line input with an optional character counter (`0 / 500`)                         | Add/Edit Project, Create Epic, Add Task, Task Details, Epic Details                     | [Screenshot](docs/screenshots/textarea.png)              |
| 15  | Select               | Dropdown for picking one option                                                         | Add Task, Task Details (Status, Epic), Weekly Planner filters                           | [Screenshot](docs/screenshots/filter-select.png)         |
| 16  | MemberSelect         | Select whose options show a member's avatar and name                                    | Create Epic, Epic Details, Add Task, Task Details (Assignee)                            | [Screenshot](docs/screenshots/select-datepicker.png)     |
| 17  | DatePicker           | Date field with a calendar icon                                                         | Create Epic, Epic Details, Add Task, Task Details (Deadline / Due Date)                 | [Screenshot](docs/screenshots/select-datepicker.png)     |
| 18  | SearchInput          | Input with a search icon that filters a list                                            | Project Epics, Tasks Board (Desktop & Mobile)                                           | [Screenshot](docs/screenshots/search-input.png)          |

### Actions

| #   | Component      | Description                                                         | Used In                          | Screenshot                                        |
| --- | -------------- | ------------------------------------------------------------------- | -------------------------------- | ------------------------------------------------- |
| 19  | Button         | Main action button with several variants (primary, secondary, etc.) | Every screen                     | [Screenshot](docs/screenshots/button-primary.png) |
| 20  | FAB            | Floating round "+" button for the main action on mobile             | Members (Mobile), Epics (Mobile) | [Screenshot](docs/screenshots/fab.png)            |
| 21  | BackLink       | "← Back to log in" link                                             | Forgot Password, Reset Password  | [Screenshot](docs/screenshots/back-link.png)      |
| 22  | CopyLinkButton | Copies the item's URL to the clipboard                              | Epic Details, Task Details       | [Screenshot](docs/screenshots/copy-link.png)      |

### Data Display

| #   | Component  | Description                                                        | Used In                                                                    | Screenshot                                       |
| --- | ---------- | ------------------------------------------------------------------ | -------------------------------------------------------------------------- | ------------------------------------------------ |
| 23  | Avatar     | User initials in a rounded square or circle, in several sizes      | Topbar, Members, Epic Cards, Task Cards, MemberSelect, Epic/Task Details   | [Screenshot](docs/screenshots/avatar-badge.png)  |
| 24  | Badge      | Small label with color variants: role, item ID, task status, count | Members, Epics, Tasks Board, Task Details, Epic Details, Accept Invitation | [Screenshot](docs/screenshots/status-badge.png)  |
| 25  | Pagination | Page numbers with previous/next and `...`                          | Projects List, Project Epics                                               | [Screenshot](docs/screenshots/pagination.png)    |
| 26  | Alert      | Inline message box with success and error variants                 | Forgot Password (success), Add Project (server error)                      | [Screenshot](docs/screenshots/alert-success.png) |

### Overlays

| #   | Component | Description                                                                                         | Used In                                             | Screenshot                                                                          |
| --- | --------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 27  | Modal     | Centered dialog on desktop that becomes a bottom sheet on mobile; has a close button and an overlay | Invite Member, Add Task, Task Details, Epic Details | [Desktop](docs/screenshots/modal.png) · [Mobile](docs/screenshots/bottom-sheet.png) |

### States

| #   | Component  | Description                                                      | Used In                                                                            | Screenshot                                     |
| --- | ---------- | ---------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------- |
| 28  | EmptyState | Illustration or icon, title, text, and an optional action button | Projects, Epics, Epic Details (no tasks), Tasks Board columns, Weekly Planner days | [Screenshot](docs/screenshots/empty-state.png) |
| 29  | ErrorState | Error icon, message, and a "Retry Connection" button             | Members, Epics                                                                     | [Screenshot](docs/screenshots/error-state.png) |
| 30  | Skeleton   | Grey animated placeholder blocks shown while data loads          | Members Loading, Epics Loading                                                     | [Screenshot](docs/screenshots/skeleton.png)    |
