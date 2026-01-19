// calculatorNode.js
// Demonstrates multiple input handles and custom content

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const CalculatorNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || 'add');
  const [value1, setValue1] = useState(data?.value1 || '0');
  const [value2, setValue2] = useState(data?.value2 || '0');

  return (
    <BaseNode
      id={id}
      data={data}
      title="Calculator"
      width={220}
      height={120}
      handles={[
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-value1`,
          style: { top: '30%' }
        },
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-value2`,
          style: { top: '70%' }
        },
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-result`
        }
      ]}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <label>
          Operation:
          <select value={operation} onChange={(e) => setOperation(e.target.value)}>
            <option value="add">Add (+)</option>
            <option value="subtract">Subtract (-)</option>
            <option value="multiply">Multiply (×)</option>
            <option value="divide">Divide (÷)</option>
          </select>
        </label>
        <div style={{ fontSize: '12px', color: '#666' }}>
          Value 1: {value1} | Value 2: {value2}
        </div>
      </div>
    </BaseNode>
  );
}
