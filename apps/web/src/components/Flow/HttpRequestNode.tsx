import React from 'react';
import { Handle, Position } from '@xyflow/react';
import { Globe, Trash2 } from 'lucide-react';

export const HttpRequestNode = ({ id, data }: { id: string, data: any }) => {
  return (
    <div className={`http-request-node ${data.isLightMode ? 'light-mode' : ''}`}>
      <div className="node-header">
        <Globe size={16} />
        <span>HTTP Request (External)</span>
        <button className="delete-node-btn" onClick={() => data.onDelete(id)}>
            <Trash2 size={14} />
        </button>
      </div>
      <div className="node-body">
        <div className="input-group">
          <label>URL</label>
          <input 
            type="text" 
            placeholder="https://api.stripe.com/v1/..." 
            value={data.url || ''} 
            onChange={(e) => data.onChange({ ...data, url: e.target.value })}
          />
        </div>
        <div className="input-group">
          <label>Method</label>
          <select 
            value={data.method || 'GET'} 
            onChange={(e) => data.onChange({ ...data, method: e.target.value })}
          >
            <option>GET</option>
            <option>POST</option>
            <option>PUT</option>
            <option>DELETE</option>
          </select>
        </div>
      </div>
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
      <style>{`
        .http-request-node {
          background: #18181b;
          border: 1px solid #3b82f6;
          border-radius: 8px;
          min-width: 250px;
          overflow: hidden;
          font-family: 'Inter', sans-serif;
          transition: all 0.2s;
        }
        .http-request-node.light-mode {
          background: #ffffff;
          border-color: #3b82f6;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        }
        .http-request-node .node-header {
          background: #3b82f6;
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
        .http-request-node .node-body {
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
        .http-request-node.light-mode .input-group input, 
        .http-request-node.light-mode .input-group select {
          background: #f4f4f5;
          border-color: #e4e4e7;
          color: #18181b;
        }
        .http-request-node.light-mode .node-body {
          padding: 12px;
        }
      `}</style>
    </div>
  );
};
