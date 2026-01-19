// textNode.js

import { useState, useEffect, useRef } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

// Helper function to extract variables from text (e.g., {{variableName}})
const extractVariables = (text) => {
  const variablePattern = /\{\{(\s*[a-zA-Z_$][a-zA-Z0-9_$]*\s*)\}\}/g;
  const variables = [];
  let match;
  
  while ((match = variablePattern.exec(text)) !== null) {
    const varName = match[1].trim();
    if (varName && !variables.includes(varName)) {
      variables.push(varName);
    }
  }
  
  return variables;
};

// Helper function to validate JavaScript variable name
const isValidVariableName = (name) => {
  const jsVariablePattern = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/;
  return jsVariablePattern.test(name);
};

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);
  const [nodeDimensions, setNodeDimensions] = useState({
    width: 200,
    height: 120
  });

  // Extract variables from text
  const variables = extractVariables(currText);
  const validVariables = variables.filter(isValidVariableName);

  // Calculate dynamic dimensions based on text content
  useEffect(() => {
    if (textareaRef.current) {
      // Reset height to get accurate scrollHeight
      textareaRef.current.style.height = 'auto';
      
      const scrollHeight = textareaRef.current.scrollHeight;
      const scrollWidth = textareaRef.current.scrollWidth;
      
      // Calculate dimensions with padding
      const minWidth = 200;
      const minHeight = 120;
      const padding = 24; // BaseNode padding (12px * 2)
      const labelHeight = 28; // Label height
      const baseInputHeight = 32;
      const variableIndicatorHeight = validVariables.length > 0 ? 28 : 0;
      const gap = 4;
      
      // Calculate width based on content, with max constraint
      const contentWidth = Math.max(150, scrollWidth + 20);
      const newWidth = Math.max(minWidth, Math.min(450, contentWidth));
      
      // Calculate height based on textarea scroll height
      const textareaHeight = Math.max(baseInputHeight, scrollHeight);
      const newHeight = Math.max(
        minHeight, 
        labelHeight + textareaHeight + variableIndicatorHeight + gap + padding
      );
      
      setNodeDimensions({
        width: newWidth,
        height: newHeight
      });
      
      // Set textarea height to match scrollHeight
      textareaRef.current.style.height = `${textareaHeight}px`;
    }
  }, [currText, validVariables.length]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  // Build handles array: input handles for variables + output handle
  const handles = [
    // Input handles for each valid variable
    ...validVariables.map((varName, index) => ({
      type: 'target',
      position: Position.Left,
      id: `${id}-${varName}`,
      style: {
        top: `${(index + 1) * (100 / (validVariables.length + 1))}%`
      }
    })),
    // Output handle
    {
      type: 'source',
      position: Position.Right,
      id: `${id}-output`
    }
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      title="Text"
      width={nodeDimensions.width}
      height={nodeDimensions.height}
      handles={handles}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <label>
          Text:
          <textarea
            ref={textareaRef}
            value={currText}
            onChange={handleTextChange}
            style={{
              width: '100%',
              minHeight: '32px',
              resize: 'none',
              overflow: 'hidden',
              fontFamily: 'inherit',
              fontSize: '12px',
              padding: '6px 10px',
              border: '1px solid #e2e8f0',
              borderRadius: '6px',
              backgroundColor: '#ffffff',
              color: '#1e293b',
              transition: 'all 0.2s ease',
              lineHeight: '1.4'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#6366f1';
              e.target.style.boxShadow = '0 0 0 3px rgba(99, 102, 241, 0.1)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#e2e8f0';
              e.target.style.boxShadow = 'none';
            }}
            placeholder="Enter text with variables like {{variableName}}"
          />
        </label>
        {validVariables.length > 0 && (
          <div style={{ 
            fontSize: '11px', 
            color: '#64748b',
            marginTop: '4px',
            padding: '4px 8px',
            background: '#f1f5f9',
            borderRadius: '4px'
          }}>
            Variables: {validVariables.join(', ')}
          </div>
        )}
      </div>
    </BaseNode>
  );
}
