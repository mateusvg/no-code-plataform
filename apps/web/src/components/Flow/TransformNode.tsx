import React from 'react';
import { Handle, Position } from '@xyflow/react';
import { Replace, Trash2 } from 'lucide-react';

export const TransformNode = ({ id, data }: { id: string, data: any }) => {
  return (
    <div className={`transform-node ${data.isLightMode ? 'light-mode' : ''}`}>
      <div className="node-header">
        <Replace size={16} />
        <span>Transform JSON</span>
        <button className="delete-node-btn" onClick={() => data.onDelete(id)}>
            <Trash2 size={14} />
        </button>
      </div>
      <div className="node-body">
        <div className="input-group">
          <label>From Attribute</label>
          <input 
            type="text" 
            placeholder="_httpResponse.title" 
            value={data.fromField || ''} 
            onChange={(e) => data.onChange({ ...data, fromField: e.target.value })}
          />
        </div>
        <div className="input-group">
          <label>To Attribute</label>
          <input 
            type="text" 
            placeholder="content" 
            value={data.toField || ''} 
            onChange={(e) => data.onChange({ ...data, toField: e.target.value })}
          />
        </div>
        <div className="input-group" style={{ marginTop: '8px' }}>
          <label>Transform Script (JS)</label>
          <textarea 
            placeholder='(input) => { return { ...input, newField: "value" }; }'
            style={{ 
              width: '100%', 
              background: '#27272a', 
              border: '1px solid #3f3f46', 
              borderRadius: '4px',
              color: 'white',
              fontSize: '12px',
              padding: '8px',
              minHeight: '60px',
              fontFamily: 'monospace'
            }}
            value={data.script || ''}
            onChange={(e) => data.onChange({ ...data, script: e.target.value })}
          />
        </div>
        <button 
          className="test-btn" 
          onClick={() => {
            const mockInput = { message: "Hello from 2222222222!" };
            let result = { ...mockInput };
            if (data.fromField && data.toField && (result as any)[data.fromField]) {
               const value = (result as any)[data.fromField];
               delete (result as any)[data.fromField];
               (result as any)[data.toField] = value;
            }
            console.log("Transformation Result:", result);
            alert("Check console for transformation result!");
          }}
          style={{
            width: '100%',
            marginTop: '8px',
            background: '#8b5cf6',
            border: 'none',
            color: 'white',
            padding: '6px',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '12px',
            fontWeight: '600'
          }}
        >
          Simulate & Log
        </button>
      </div>
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
      <style>{`
        .transform-node {
          background: #18181b;
          border: 1px solid #8b5cf6;
          border-radius: 8px;
          min-width: 250px;
          padding: 0;
          overflow: hidden;
          font-family: 'Inter', sans-serif;
          transition: all 0.2s;
        }
        .transform-node.light-mode {
          background: #ffffff;
          border-color: #8b5cf6;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        }
        .transform-node .node-header {
          background: #8b5cf6;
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
        .transform-node.light-mode .node-body {
          padding: 12px;
        }
        .transform-node.light-mode .input-group label {
          color: #71717a;
        }
        .transform-node.light-mode .input-group input,
        .transform-node.light-mode .input-group textarea {
          background: #f4f4f5;
          border-color: #e4e4e7;
          color: #18181b;
        }
      `}</style>
    </div>
  );
};
