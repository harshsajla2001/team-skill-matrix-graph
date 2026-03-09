# Team Skill Matrix Graph

A production-quality frontend application for visualizing and managing team skills using an interactive graph.

## Tech Stack

- **Framework**: [Next.js (App Router)](https://nextjs.org/)
- **Visuals**: [React Flow](https://reactflow.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) (Base UI version)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Persistence**: `localStorage`

## Setup Instructions

1.  **Clone or Download** the project.
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Run the development server**:
    ```bash
    npm run dev
    ```
4.  Open [http://localhost:3000](http://localhost:3000) in your browser.

## Key Features

- **Interactive Graph**: Drag, zoom, and pan to explore the team skill matrix.
- **Highlighting**: Select a person to see their skills, or a skill to see who has it.
- **CRUD Operations**: Add, edit, and delete people, skills, and connections.
- **Dashboard**: View team-wide statistics and identify skill gaps.
- **Persistence**: Data stays saved in your browser's `localStorage`.

## Seed Data

On first load, the application initializes with a sample team including Alice, Bob, Carol, Dan, and Eva, along with their various technical skills across different proficiency levels.
