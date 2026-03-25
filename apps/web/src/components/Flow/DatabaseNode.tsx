import React from 'react';
import { Handle, Position } from '@xyflow/react';
import { Database, Trash2 } from 'lucide-react';

export const DatabaseNode = ({ id, data }: { id: string, data: any }) => {
  return (
    <div className={`database-node ${data.isLightMode ? 'light-mode' : ''}`}>
      <div className="node-header">
        <Database size={16} />
        <span>Database CRUD</span>
        <button className="delete-node-btn" onClick={() => data.onDelete(id)}>
            <Trash2 size={14} />
        </button>
      </div>
      <div className="node-body">
        <div className="input-group">
          <label>Action</label>
          <select 
            value={data.action || 'INSERT'} 
            onChange={(e) => data.onChange({ ...data, action: e.target.value })}
          >
            <option>INSERT</option>
            <option>UPDATE</option>
            <option>FIND</option>
            <option>DELETE</option>
          </select>
        </div>
        <div className="input-group">
          <label>Table</label>
          <input 
            type="text" 
            placeholder="users" 
            value={data.table || ''} 
            onChange={(e) => data.onChange({ ...data, table: e.target.value })}
          />
        </div>
      </div>
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
      <style>{`
        .database-node {
          background: #18181b;
          border: 1px solid #10b981;
          border-radius: 8px;
          min-width: 200px;
          overflow: hidden;
          font-family: 'Inter', sans-serif;
          transition: all 0.2s;
        }
        .database-node.light-mode {
          background: #ffffff;
          border-color: #10b981;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        }
        .database-node .node-header {
          background: #10b981;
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
        .database-node .node-body {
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
        .database-node.light-mode .input-group select,
        .database-node.light-mode .input-group input {
          background: #f4f4f5;
          border-color: #e4e4e7;
          color: #18181b;
        }
        .database-node.light-mode .node-body {
          padding: 12px;
        }
      `}</style>
    </div>
  );
};
