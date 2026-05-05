// apiNode.js

import { useState } from "react";
import { BaseNode } from "./baseNode";

export const APINode = ({ id, data }) => {
  const [method, setMethod] = useState(data?.method || "GET");
  const [url, setUrl] = useState(data?.url || "");

  return (
    <BaseNode
      id={id}
      title="API Call"
      className="custom-node"
      inputHandles={[
        { id: "params", position: "33.33%" },
        { id: "body", position: "66.66%" },
      ]}
      outputHandles={[
        { id: "response", position: "33.33%" },
        { id: "error", position: "66.66%" },
      ]}
    >
      <label>
        Method:
        <select value={method} onChange={(e) => setMethod(e.target.value)}>
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </select>
      </label>
      <label>
        URL:
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://api.example.com"
        />
      </label>
    </BaseNode>
  );
};
