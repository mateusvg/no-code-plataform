import React from 'react';
import { Handle, Position } from '@xyflow/react';
import { GitBranch, Trash2 } from 'lucide-react';

export const ConditionalNode = ({ id, data }: { id: string, data: any }) => {
  return (
    <div className={`conditional-node ${data.isLightMode ? 'light-mode' : ''}`}>
      <div className="node-header">
        <GitBranch size={16} />
        <span>Condition (If/Else)</span>
        <button className="delete-node-btn" onClick={() => data.onDelete(id)}>
            <Trash2 size={14} />
        </button>
      </div>
      <div className="node-body">
        <div className="input-group">
          <label>Condition (JS Expression)</label>
          <input 
            type="text" 
            placeholder="payload.price > 100" 
            value={data.condition || ''} 
            onChange={(e) => data.onChange({ ...data, condition: e.target.value })}
          />
        </div>
        <div className="labels">
          <div className="label true">TRUE</div>
          <div className="label false">FALSE</div>
        </div>
      </div>
      <Handle type="target" position={Position.Left} />
      <Handle 
        type="source" 
        position={Position.Right} 
        id="true" 
        style={{ top: '65%', background: '#10b981' }} 
      />
      <Handle 
        type="source" 
        position={Position.Right} 
        id="false" 
        style={{ top: '85%', background: '#ef4444' }} 
      />
      <style>{`
        .conditional-node {
          background: #18181b;
          border: 1px solid #f59e0b;
          border-radius: 8px;
          min-width: 220px;
          overflow: hidden;
          font-family: 'Inter', sans-serif;
          transition: all 0.2s;
        }
        .conditional-node.light-mode {
          background: #ffffff;
          border-color: #f59e0b;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        }
        .conditional-node .node-header {
          background: #f59e0b;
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
        .conditional-node .node-body {
          padding: 12px;
        }
        .labels {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 12px;
          margin-top: 10px;
        }
        .label {
          font-size: 10px;
          font-weight: 800;
        }
        .label.true { color: #10b981; }
        .label.false { color: #ef4444; }
        .input-group label {
          display: block;
          font-size: 10px;
          color: #71717a;
          margin-bottom: 4px;
        }
        .conditional-node.light-mode .input-group input {
          background: #f4f4f5;
          border-color: #e4e4e7;
          color: #18181b;
        }
        .conditional-node.light-mode .node-body {
          padding: 12px;
        }
      `}</style>
    </div>
  );
};
