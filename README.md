# React-based-pipeline-builder
This project is a React-based pipeline builder with a FastAPI backend. It allows users to create and connect nodes visually, submit the pipeline, and analyze its structure.
Node Abstraction
Created a reusable base node component to reduce code duplication
Supports dynamic:
Labels
Inputs/Outputs (Handles)
Content rendering
Easily extendable for new node types
🧩 Custom Nodes (5 Added)
Example nodes created using abstraction:
API Node
Filter Node
Transform Node
Delay Node
🎨 Styling
Applied consistent and modern UI design
Improved layout, spacing, and visual hierarchy
Used reusable styles for scalability
Responsive and clean interface
Text Node Enhancements
Auto-resizing input field (height & width adjust dynamically)

Supports dynamic variables using:

{{variableName}}
Automatically generates input handles for each variable detected
🔗 Backend Integration
Connected frontend with FastAPI backend
On clicking Submit:
Sends nodes & edges to backend endpoint /pipelines/parse
Backend Processing:

🛠️ Tech Stack
Frontend:
React.js
React Flow
JavaScript / TypeScript
CSS / Tailwind (if used)
Backend:
FastAPI (Python)
