import React from 'react';
import { Handle, Position } from '@xyflow/react';
import { Globe, Trash2 } from 'lucide-react';

export const RouteNode = ({ id, data }: { id: string, data: any }) => {
  return (
    <div className={`route-node ${data.isLightMode ? 'light-mode' : ''}`}>
      <div className="node-header">
        <Globe size={16} />
        <span>HTTP Route</span>
        <button className="delete-node-btn" onClick={() => data.onDelete(id)}>
            <Trash2 size={14} />
        </button>
      </div>
      <div className="node-body">
        <div className="input-group">
          <label>Path</label>
          <input 
            type="text" 
            placeholder="/api/my-route" 
            value={data.path || ''} 
            onChange={(e) => data.onChange({ ...data, path: e.target.value })}
          />
        </div>
        <div className="input-group">
          <label>Payload (JSON)</label>
          <textarea 
            placeholder='{"key": "value"}'
            style={{ 
              width: '100%', 
              background: '#27272a', 
              border: '1px solid #3f3f46', 
              borderRadius: '4px',
              color: 'white',
              fontSize: '12px',
              padding: '8px',
              minHeight: '80px'
            }}
            value={data.payload || ''}
            onChange={(e) => data.onChange({ ...data, payload: e.target.value })}
          />
        </div>
        <button className="publish-btn" onClick={data.onPublish}>
           Publish Route
        </button>
      </div>
      <Handle type="source" position={Position.Right} />
      <style>{`
        .route-node {
          background: #18181b;
          border: 1px solid #3b82f6;
          border-radius: 8px;
          min-width: 250px;
          padding: 0;
          overflow: hidden;
          font-family: 'Inter', sans-serif;
          transition: all 0.2s;
        }
        .route-node.light-mode {
          background: #ffffff;
          border-color: #3b82f6;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        }
        .route-node .node-header {
          background: #3b82f6;
          padding: 8px 12px;
          display: flex;
          align-items: center;
          gap: 8px;
          color: white;
          font-weight: 600;
          font-size: 14px;
          margin: 0;
          width: 100%;
        }
        .delete-node-btn {
            margin-left: auto;
            background: transparent;
            border: none;
            color: white;
            cursor: pointer;
            opacity: 0.7;
            transition: opacity 0.2s;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .delete-node-btn:hover {
            opacity: 1;
        }
        .route-node.light-mode .node-body {
          padding: 12px;
        }
        .route-node.light-mode .input-group label {
          color: #71717a;
        }
        .route-node.light-mode .input-group input, 
        .route-node.light-mode .input-group textarea {
          background: #f4f4f5;
          border-color: #e4e4e7;
          color: #18181b;
        }
        .publish-btn {
          width: 100%;
          margin-top: 12px;
          background: #10b981;
          border: none;
          color: white;
          padding: 8px;
          border-radius: 4px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .publish-btn:hover {
          background: #059669;
        }
      `}</style>
    </div>
  );
};
