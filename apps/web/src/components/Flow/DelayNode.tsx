import React from 'react';
import { Handle, Position } from '@xyflow/react';
import { Clock, Trash2 } from 'lucide-react';

export const DelayNode = ({ id, data }: { id: string, data: any }) => {
  return (
    <div className={`delay-node ${data.isLightMode ? 'light-mode' : ''}`}>
      <div className="node-header">
        <Clock size={16} />
        <span>Execution Delay</span>
        <button className="delete-node-btn" onClick={() => data.onDelete(id)}>
            <Trash2 size={14} />
        </button>
      </div>
      <div className="node-body">
        <div className="input-group">
          <label>Delay (ms)</label>
          <input 
            type="number" 
            placeholder="1000" 
            value={data.delay || 1000} 
            onChange={(e) => data.onChange({ ...data, delay: parseInt(e.target.value) })}
          />
        </div>
      </div>
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
      <style>{`
        .delay-node {
          background: #18181b;
          border: 1px solid #ec4899;
          border-radius: 8px;
          min-width: 180px;
          overflow: hidden;
          font-family: 'Inter', sans-serif;
          transition: all 0.2s;
        }
        .delay-node.light-mode {
          background: #ffffff;
          border-color: #ec4899;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        }
        .delay-node .node-header {
          background: #ec4899;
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
        .delay-node .node-body {
          padding: 12px;
        }
        .input-group label {
          display: block;
          font-size: 10px;
          color: #71717a;
          margin-bottom: 4px;
        }
        .delay-node.light-mode .input-group input {
          background: #f4f4f5;
          border-color: #e4e4e7;
          color: #18181b;
        }
        .delay-node.light-mode .node-body {
          padding: 12px;
        }
      `}</style>
    </div>
  );
};
