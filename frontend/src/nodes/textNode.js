// textNode.js

import { useState, useMemo } from "react";
import { BaseNode } from "./baseNode";

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  // Extract variables from text using {{variable}} pattern
  const extractVariables = (text) => {
    const variableRegex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const variables = [];
    let match;

    while ((match = variableRegex.exec(text)) !== null) {
      if (!variables.includes(match[1])) {
        variables.push(match[1]);
      }
    }
    return variables;
  };

  const variables = useMemo(() => extractVariables(currText), [currText]);

  // Calculate dynamic dimensions based on text length
  const calculateDimensions = () => {
    const lineCount = (currText.match(/\n/g) || []).length + 1;
    const maxLineLength = Math.max(
      ...currText.split("\n").map((line) => line.length),
    );
    const width = Math.max(200, Math.min(400, 100 + maxLineLength * 6));
    const baseHeight = 100;
    const textHeight = Math.max(50, lineCount * 20);
    const handleHeight = Math.max(20, variables.length * 20);
    const height = baseHeight + textHeight + handleHeight;

    return { width, height };
  };

  const { width, height } = calculateDimensions();

  // Create input handles for each variable
  const variableHandles = variables.map((varName, index) => ({
    id: varName,
    position: `${((index + 1) / (variables.length + 1)) * 100}%`,
  }));

  return (
    <div style={{ width: width + "px", minHeight: height + "px" }}>
      <BaseNode
        id={id}
        title="Text"
        className="text-node"
        inputHandles={variableHandles}
        outputHandles={[{ id: "output" }]}
      >
        <label>
          Text:
          <textarea
            value={currText}
            onChange={handleTextChange}
            placeholder="Enter text with {{variables}}"
            style={{
              minHeight: "60px",
              resize: "vertical",
              fontFamily: "monospace",
              fontSize: "11px",
            }}
          />
        </label>
        {variables.length > 0 && (
          <div style={{ marginTop: "8px", fontSize: "10px", opacity: 0.8 }}>
            <strong>Variables:</strong> {variables.join(", ")}
          </div>
        )}
      </BaseNode>
    </div>
  );
};
