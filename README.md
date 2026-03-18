# Task Manager

A modern, minimalist task management application built with React, TypeScript, and Tailwind CSS. Stay focused and get things done with an elegant, distraction-free interface.

## Features

**Core Functionality**
- Create, edit, and delete tasks with ease
- Mark tasks as complete with a single click
- Organize tasks by priority level (Low, Medium, High)
- Set due dates for your tasks
- Filter tasks by status (All, Active, Completed)
- Real-time progress tracking with visual indicators

**Design & Experience**
- Clean, minimalist interface inspired by Swiss Design principles
- Responsive layout that works on desktop and mobile devices
- Smooth animations and transitions for delightful interactions
- Persistent storage using browser localStorage
- Keyboard-friendly navigation

**User Interface**
- Asymmetric two-column layout with stats panel and task list
- Real-time task statistics showing total, active, and completed counts
- Progress ring displaying daily completion percentage
- Floating action button (FAB) for quick task creation
- Empty state messaging with helpful guidance

## Tech Stack

| Component | Technology |
|-----------|------------|
| Frontend Framework | React 19 |
| Language | TypeScript 5.6 |
| Styling | Tailwind CSS 4 |
| Routing | Wouter 3 |
| UI Components | shadcn/ui |
| Icons | Lucide React |
| Date Formatting | date-fns |
| State Management | React Context API |
| Build Tool | Vite 7 |

## Getting Started

### Prerequisites

Ensure you have the following installed on your system:

- Node.js 22.13.0 or later
- pnpm 10.4.1 or later

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/yourusername/task-manager.git
cd task-manager
pnpm install
```

### Development

Start the development server:

```bash
pnpm run dev
```

The application will be available at `http://localhost:3000/`.

### Build

Create an optimized production build:

```bash
pnpm run build
```

### Preview

Preview the production build locally:

```bash
pnpm run preview
```

## Project Structure

```
task-manager/
├── client/
│   ├── public/              # Static assets (favicon, robots.txt)
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   │   ├── TaskItem.tsx
│   │   │   ├── TaskList.tsx
│   │   │   ├── TaskStats.tsx
│   │   │   ├── FilterTabs.tsx
│   │   │   └── AddTaskForm.tsx
│   │   ├── contexts/        # React Context for state management
│   │   │   └── TaskContext.tsx
│   │   ├── types/           # TypeScript type definitions
│   │   │   └── task.ts
│   │   ├── pages/           # Page-level components
│   │   │   └── Home.tsx
│   │   ├── lib/             # Utility functions
│   │   ├── App.tsx          # Main app component with routing
│   │   ├── main.tsx         # React entry point
│   │   └── index.css        # Global styles and design tokens
│   └── index.html           # HTML template
├── package.json             # Project dependencies and scripts
└── README.md                # This file
```

## Design Philosophy

The Task Manager follows a **Modern Minimalist** design approach that emphasizes clarity, focus, and simplicity. Key design principles include:

**Visual Clarity**
The interface uses a restrained color palette with emerald green (#10b981) as the primary accent color. This creates a professional, distraction-free environment where users can focus entirely on their tasks.

**Spatial Hierarchy**
Generous whitespace and careful typography establish a clear visual hierarchy. The asymmetric two-column layout positions the statistics panel on the left (30% width) and the task list on the right (70% width), creating an intuitive information architecture.

**Interaction Design**
All interactions are smooth and purposeful. Animations use 200-300ms cubic-bezier transitions to guide user attention without feeling sluggish. Hover states provide subtle visual feedback through background color shifts rather than aggressive scale changes.

**Typography System**
The interface uses IBM Plex Sans throughout, with careful weight variation (400 for body, 600 for labels, 700 for headings) to establish visual structure and readability.

## Usage

### Creating a Task

Click the green floating action button (+ icon) in the bottom-right corner to open the task creation dialog. Enter a task title, select a priority level, and optionally set a due date. Click "Add Task" to create the task.

### Managing Tasks

**Complete a Task**: Click the circle icon next to a task to mark it as complete. The task will show a checkmark and fade in appearance.

**Delete a Task**: Hover over a task and click the trash icon to remove it from your list.

**Filter Tasks**: Use the filter tabs at the top of the task list to view all tasks, only active tasks, or only completed tasks.

**Track Progress**: The statistics panel on the left shows your daily progress percentage, total tasks, active tasks, and completed tasks.

## Data Storage

Task data is automatically saved to your browser's localStorage. This means your tasks persist across browser sessions and page refreshes. No server or account is required—all data stays on your device.

## Browser Support

The Task Manager works on all modern browsers that support:
- ES2020 JavaScript features
- CSS Grid and Flexbox
- localStorage API

Tested and working on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests to improve the Task Manager. When contributing, please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built with [React](https://react.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide React](https://lucide.dev/)
- Date formatting with [date-fns](https://date-fns.org/)

## Roadmap

Future enhancements planned for the Task Manager:

- **Categories & Tags**: Organize tasks by custom categories or tags
- **Recurring Tasks**: Set tasks to repeat daily, weekly, or monthly
- **Task Notes**: Add detailed notes and descriptions to tasks
- **Dark Mode**: Toggle between light and dark themes
- **Cloud Sync**: Optional cloud synchronization across devices
- **Notifications**: Browser notifications for upcoming due dates
- **Export**: Export tasks as CSV or JSON files

## Support

If you encounter any issues or have questions, please open an issue on the GitHub repository. We're here to help!

---

**Made with ❤️ by the open-source community**
