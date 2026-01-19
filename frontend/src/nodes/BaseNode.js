// BaseNode.js
// Base abstraction for all node types

import { Handle, Position } from 'reactflow';

/**
 * BaseNode - A reusable abstraction for creating nodes
 * 
 * @param {Object} props
 * @param {string} props.id - Unique node identifier
 * @param {Object} props.data - Node data object
 * @param {string} props.title - Node title/header text
 * @param {Array} props.handles - Array of handle configurations
 *   Each handle config: { type: 'source'|'target', position: Position, id: string, style?: Object }
 * @param {ReactNode|Function} props.children - Content to render in the node body
 * @param {Object} props.style - Custom styles for the container
 * @param {number} props.width - Container width (default: 200)
 * @param {number} props.height - Container height (default: 80)
 */
export const BaseNode = ({ 
  id, 
  data, 
  title, 
  handles = [], 
  children, 
  style = {},
  width = 200,
  height = 80
}) => {
  const containerStyle = {
    width,
    height,
    border: '1px solid #e2e8f0',
    borderRadius: '12px',
    padding: '12px',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#ffffff',
    position: 'relative',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
    transition: 'all 0.2s ease',
    ...style
  };

  return (
    <div 
      style={containerStyle}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.12)';
        e.currentTarget.style.borderColor = '#cbd5e1';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
        e.currentTarget.style.borderColor = '#e2e8f0';
      }}
    >
      {/* Render all handles */}
      {handles.map((handle, index) => (
        <Handle
          key={handle.id || index}
          type={handle.type}
          position={handle.position}
          id={handle.id}
          style={{
            width: '12px',
            height: '12px',
            background: '#6366f1',
            border: '2px solid #ffffff',
            borderRadius: '50%',
            ...handle.style
          }}
        />
      ))}
      
      {/* Title section */}
      {title && (
        <div style={{ 
          fontWeight: '600', 
          fontSize: '14px',
          marginBottom: '8px',
          color: '#1e293b',
          display: 'flex',
          alignItems: 'center',
          gap: '6px'
        }}>
          <div style={{
            width: '4px',
            height: '16px',
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
            borderRadius: '2px'
          }} />
          <span>{title}</span>
        </div>
      )}
      
      {/* Content section */}
      <div style={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column',
        gap: '6px'
      }}>
        {typeof children === 'function' ? children({ id, data }) : children}
      </div>
    </div>
  );
};
