import { useStore } from "./store";

export const SubmitButton = () => {
  const { nodes, edges } = useStore();

  const submitPipeline = async () => {
    const response = await fetch("http://localhost:8000/pipelines/parse", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nodes, edges }),
    });

    const data = await response.json();

    alert(
      `Pipeline Analysis\n\nNodes: ${data.num_nodes}\nEdges: ${data.num_edges}\nIs DAG: ${data.is_dag ? "Yes" : "No"}`
    );
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "10px" }}>
      <button onClick={submitPipeline}>Submit Pipeline</button>
    </div>
  );
};
