import React from 'react';
import { Handle, Position } from '@xyflow/react';
import { Reply, Trash2 } from 'lucide-react';

export const ResponseNode = ({ id, data }: { id: string, data: any }) => {
  return (
    <div className={`response-node ${data.isLightMode ? 'light-mode' : ''}`}>
      <div className="node-header">
        <Reply size={16} />
        <span>HTTP Response</span>
        <button className="delete-node-btn" onClick={() => data.onDelete(id)}>
            <Trash2 size={14} />
        </button>
      </div>
      <div className="node-body">
        <div className="input-group">
          <label>Status Code</label>
          <input 
            type="number" 
            placeholder="200" 
            value={data.status || 200} 
            onChange={(e) => data.onChange({ ...data, status: parseInt(e.target.value) })}
          />
        </div>
        <div className="input-group">
          <label>Response Field Path (Optional)</label>
          <input 
            type="text" 
            placeholder="_httpResponse" 
            value={data.responsePath || ''} 
            onChange={(e) => data.onChange({ ...data, responsePath: e.target.value })}
          />
        </div>
        <div className="input-group">
          <label>Static Body (Fallback)</label>
          <textarea 
            placeholder='{"status": "success"}' 
            value={data.body || ''} 
            onChange={(e) => data.onChange({ ...data, body: e.target.value })}
          />
        </div>
      </div>
      <Handle type="target" position={Position.Left} />
      <style>{`
        .response-node {
          background: #18181b;
          border: 1px solid #8b5cf6;
          border-radius: 8px;
          min-width: 200px;
          overflow: hidden;
          font-family: 'Inter', sans-serif;
          transition: all 0.2s;
        }
        .response-node.light-mode {
          background: #ffffff;
          border-color: #8b5cf6;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        }
        .response-node .node-header {
          background: #8b5cf6;
          padding: 8px 12px;
          display: flex;
          align-items: center;
          gap: 8px;
          color: white;
          font-weight: 600;
          font-size: 13px;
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
        }
        .response-node .node-body {
          padding: 12px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .input-group label {
          display: block;
          font-size: 10px;
          color: #71717a;
          margin-bottom: 4px;
        }
        .response-node.light-mode .input-group input,
        .response-node.light-mode .input-group textarea {
          background: #f4f4f5;
          border-color: #e4e4e7;
          color: #18181b;
        }
        .response-node.light-mode .node-body {
          padding: 12px;
        }
      `}</style>
    </div>
  );
};
