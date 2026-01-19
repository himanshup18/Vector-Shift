// conditionNode.js
// Demonstrates conditional branching with multiple outputs

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const ConditionNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || 'equals');
  const [threshold, setThreshold] = useState(data?.threshold || '0');

  return (
    <BaseNode
      id={id}
      data={data}
      title="Condition"
      width={200}
      height={140}
      handles={[
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-input`
        },
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-true`,
          style: { top: '30%' }
        },
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-false`,
          style: { top: '70%' }
        }
      ]}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <label>
          Condition:
          <select value={condition} onChange={(e) => setCondition(e.target.value)}>
            <option value="equals">Equals (==)</option>
            <option value="greater">Greater than (&gt;)</option>
            <option value="less">Less than (&lt;)</option>
            <option value="contains">Contains</option>
          </select>
        </label>
        <label>
          Threshold:
          <input 
            type="text" 
            value={threshold} 
            onChange={(e) => setThreshold(e.target.value)}
            style={{ width: '100%' }}
          />
        </label>
      </div>
    </BaseNode>
  );
}
