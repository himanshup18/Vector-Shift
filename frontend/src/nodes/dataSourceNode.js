// dataSourceNode.js
// Demonstrates a node with no inputs, only outputs (data source)

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const DataSourceNode = ({ id, data }) => {
  const [sourceType, setSourceType] = useState(data?.sourceType || 'api');
  const [sourceUrl, setSourceUrl] = useState(data?.sourceUrl || '');

  return (
    <BaseNode
      id={id}
      data={data}
      title="Data Source"
      width={220}
      height={120}
      style={{ 
        backgroundColor: '#f8faff',
        borderColor: '#c7d2fe'
      }}
      handles={[
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-data`
        }
      ]}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <label>
          Source Type:
          <select value={sourceType} onChange={(e) => setSourceType(e.target.value)}>
            <option value="api">API</option>
            <option value="database">Database</option>
            <option value="file">File</option>
            <option value="stream">Stream</option>
          </select>
        </label>
        <label>
          URL/Path:
          <input 
            type="text" 
            value={sourceUrl} 
            onChange={(e) => setSourceUrl(e.target.value)}
            placeholder="Enter source location"
            style={{ width: '100%' }}
          />
        </label>
      </div>
    </BaseNode>
  );
}
