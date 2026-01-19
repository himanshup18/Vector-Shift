// mergeNode.js
// Demonstrates multiple inputs merging into one output

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const MergeNode = ({ id, data }) => {
  const [mergeType, setMergeType] = useState(data?.mergeType || 'concat');

  return (
    <BaseNode
      id={id}
      data={data}
      title="Merge"
      width={200}
      height={160}
      handles={[
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-input1`,
          style: { top: '20%' }
        },
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-input2`,
          style: { top: '40%' }
        },
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-input3`,
          style: { top: '60%' }
        },
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-merged`
        }
      ]}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <label>
          Merge Type:
          <select value={mergeType} onChange={(e) => setMergeType(e.target.value)}>
            <option value="concat">Concatenate</option>
            <option value="sum">Sum</option>
            <option value="average">Average</option>
            <option value="join">Join (comma)</option>
          </select>
        </label>
        <div style={{ fontSize: '11px', color: '#666', marginTop: '4px' }}>
          Combines up to 3 inputs
        </div>
      </div>
    </BaseNode>
  );
}
