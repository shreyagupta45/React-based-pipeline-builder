// llmNode.js

import { BaseNode } from "./baseNode";

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      title="LLM"
      className="llm-node"
      inputHandles={[
        { id: "system", position: `${100 / 3}%` },
        { id: "prompt", position: `${200 / 3}%` },
      ]}
      outputHandles={[{ id: "response" }]}
    >
      <p style={{ margin: "4px 0", fontSize: "11px" }}>Language Model</p>
    </BaseNode>
  );
};
