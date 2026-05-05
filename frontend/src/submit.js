// submit.js

import { useStore } from "./store";
import "./submit.css";

export const SubmitButton = () => {
  const { nodes, edges } = useStore((state) => ({
    nodes: state.nodes,
    edges: state.edges,
  }));

  const handleSubmit = async () => {
    try {
      // Prepare the pipeline data
      const pipeline = {
        nodes: nodes,
        edges: edges,
      };

      // Send to backend
      const response = await fetch("http://localhost:8000/pipelines/parse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(pipeline),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Display results in a user-friendly alert
      const dagStatus = data.is_dag ? "✓ Valid DAG" : "✗ Contains Cycles";

      const message = `
Pipeline Analysis Results:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📊 Nodes: ${data.num_nodes}
🔗 Edges: ${data.num_edges}
🔄 DAG Check: ${dagStatus}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            `;

      alert(message);
    } catch (error) {
      console.error("Error submitting pipeline:", error);
      alert("Error submitting pipeline:\n" + error.message);
    }
  };

  return (
    <div className="submit-container">
      <button className="submit-button" onClick={handleSubmit}>
        Submit Pipeline
      </button>
    </div>
  );
};
