import React from 'react';
import { Plus, Play, Replace, Save, Sun, Moon } from 'lucide-react';

export const Sidebar = ({
  onAddNode,
  onRunWorkflow,
  isLightMode,
  onToggleTheme
}: {
  onAddNode: (type: string) => void,
  onRunWorkflow: () => void,
  isLightMode: boolean,
  onToggleTheme: () => void
}) => {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h3>Components</h3>
      </div>

      <div className="nodes-list">
        <div
          className="node-item"
          onDragStart={(event) => onDragStart(event, 'route')}
          draggable
          onClick={() => onAddNode('route')}
        >
          <Plus size={16} />
          <span>HTTP Route</span>
        </div>

        <div
          className="node-item"
          onDragStart={(event) => onDragStart(event, 'transform')}
          draggable
          onClick={() => onAddNode('transform')}
          style={{ borderColor: '#8b5cf6' }}
        >
          <Replace size={16} color="#8b5cf6" />
          <span>Transform JSON</span>
        </div>

        <div
          className="node-item"
          onDragStart={(event) => onDragStart(event, 'conditional')}
          draggable
          onClick={() => onAddNode('conditional')}
          style={{ borderColor: '#f59e0b' }}
        >
          <Plus size={16} color="#f59e0b" style={{ transform: 'rotate(45deg)' }} />
          <span>Conditional (If/Else)</span>
        </div>

        <div
          className="node-item"
          onDragStart={(event) => onDragStart(event, 'httpRequest')}
          draggable
          onClick={() => onAddNode('httpRequest')}
          style={{ borderColor: '#3b82f6' }}
        >
          <Plus size={16} color="#3b82f6" />
          <span>HTTP Request</span>
        </div>

        <div
          className="node-item"
          onDragStart={(event) => onDragStart(event, 'response')}
          draggable
          onClick={() => onAddNode('response')}
          style={{ borderColor: '#a855f7' }}
        >
          <Plus size={16} color="#a855f7" />
          <span>Set Response</span>
        </div>

        <div
          className="node-item"
          onDragStart={(event) => onDragStart(event, 'database')}
          draggable
          onClick={() => onAddNode('database')}
          style={{ borderColor: '#10b981' }}
        >
          <Plus size={16} color="#10b981" />
          <span>Database CRUD</span>
        </div>

        <div
          className="node-item"
          onDragStart={(event) => onDragStart(event, 'delay')}
          draggable
          onClick={() => onAddNode('delay')}
          style={{ borderColor: '#ec4899' }}
        >
          <Plus size={16} color="#ec4899" />
          <span>Delay/Wait</span>
        </div>
      </div>

      <div className="sidebar-footer">
        <button className="save-btn" onClick={() => (window as any).onSaveFlow()} style={{ marginBottom: '8px', background: '#10b981' }}>
          <Save size={16} />
          Save Flow
        </button>
        <button className="run-btn" onClick={onRunWorkflow} style={{ marginBottom: '8px' }}>
          <Play size={16} fill="white" />
          Run Workflow
        </button>
        <button 
          className="theme-btn" 
          onClick={onToggleTheme}
          style={{ 
            background: isLightMode ? '#e4e4e7' : '#27272a',
            color: isLightMode ? '#18181b' : '#ffffff'
          }}
        >
          {isLightMode ? <Moon size={16} /> : <Sun size={16} />}
          {isLightMode ? 'Dark Canvas' : 'Light Canvas'}
        </button>
      </div>

      <style>{`
        .sidebar {
          width: 240px;
          background: #18181b;
          border-right: 1px solid #27272a;
          display: flex;
          flex-direction: column;
          color: white;
        }
        .sidebar-header {
          padding: 16px;
          border-bottom: 1px solid #27272a;
        }
        .sidebar-header h3 {
          margin: 0;
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #71717a;
        }
        .nodes-list {
          flex: 1;
          padding: 12px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .node-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          background: #27272a;
          border: 1px solid #3f3f46;
          border-radius: 6px;
          cursor: grab;
          transition: all 0.2s;
        }
        .node-item:hover {
          border-color: #3b82f6;
          background: #3f3f46;
        }
        .sidebar-footer {
          padding: 16px;
          border-top: 1px solid #27272a;
        }
        .run-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: #3b82f6;
          color: white;
          border: none;
          padding: 12px;
          border-radius: 6px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }
        .save-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          color: white;
          border: none;
          padding: 12px;
          border-radius: 6px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }
        .save-btn:hover {
          opacity: 0.9;
        }
        .run-btn:hover {
          background: #2563eb;
        }
        .theme-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border: 1px solid #3f3f46;
          padding: 10px;
          border-radius: 6px;
          font-weight: 500;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .theme-btn:hover {
          border-color: #3b82f6;
        }
      `}</style>
    </aside>
  );
};
