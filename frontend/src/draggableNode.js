// draggableNode.js

export const DraggableNode = ({ type, label }) => {
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      event.currentTarget.style.cursor = 'grabbing';
      event.currentTarget.style.transform = 'scale(0.95)';
      event.currentTarget.style.opacity = '0.8';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };

    const onDragEnd = (event) => {
      event.currentTarget.style.cursor = 'grab';
      event.currentTarget.style.transform = 'scale(1)';
      event.currentTarget.style.opacity = '1';
    };
  
    return (
      <div
        className={type}
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={onDragEnd}
        style={{ 
          cursor: 'grab', 
          minWidth: '100px', 
          height: '48px',
          display: 'flex', 
          alignItems: 'center', 
          borderRadius: '10px',
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          justifyContent: 'center', 
          flexDirection: 'column',
          padding: '12px 16px',
          boxShadow: '0 2px 8px rgba(99, 102, 241, 0.2)',
          transition: 'all 0.2s ease',
          userSelect: 'none'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(99, 102, 241, 0.3)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 2px 8px rgba(99, 102, 241, 0.2)';
        }}
        draggable
      >
          <span style={{ 
            color: '#ffffff', 
            fontSize: '13px',
            fontWeight: '500',
            letterSpacing: '0.3px'
          }}>
            {label}
          </span>
      </div>
    );
  };
  