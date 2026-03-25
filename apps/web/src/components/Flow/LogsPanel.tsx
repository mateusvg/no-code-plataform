import { useEffect, useRef } from 'react';
import { Terminal, Trash2, X } from 'lucide-react';

export interface Log {
  id: string;
  timestamp: string;
  level: 'info' | 'success' | 'warning' | 'error';
  message: string;
  nodeId?: string;
}

interface LogsPanelProps {
  logs: Log[];
  onClear: () => void;
  onClose?: () => void;
}

export const LogsPanel = ({ logs, onClear, onClose }: LogsPanelProps) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="logs-panel">
      <div className="logs-header">
        <div className="title">
          <Terminal size={14} />
          <span>Execution Logs (Real-time)</span>
        </div>
        <div className="actions">
          <button onClick={onClear} title="Clear Logs">
            <Trash2 size={14} />
          </button>
          {onClose && (
            <button onClick={onClose}>
              <X size={14} />
            </button>
          )}
        </div>
      </div>
      <div className="logs-content">
        {logs.length === 0 ? (
          <div className="empty-logs">No execution data yet. Run the workflow to see logs.</div>
        ) : (
          <>
            {logs.map((log) => (
              <div key={log.id} className={`log-item ${log.level}`}>
                <span className="timestamp">[{log.timestamp}]</span>
                {log.nodeId && <span className="node-id">[{log.nodeId}]</span>}
                <span className="message">{log.message}</span>
              </div>
            ))}
            <div ref={bottomRef} />
          </>
        )}
      </div>

      <style>{`
        .logs-panel {
          height: 200px;
          background: #09090b;
          border-top: 1px solid #27272a;
          display: flex;
          flex-direction: column;
          color: #e4e4e7;
          font-family: 'JetBrains Mono', 'Fira Code', monospace;
          font-size: 12px;
        }
        .logs-header {
          padding: 8px 16px;
          background: #18181b;
          border-bottom: 1px solid #27272a;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logs-header .title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 600;
          color: #71717a;
        }
        .logs-header .actions {
          display: flex;
          gap: 12px;
        }
        .logs-header button {
          background: transparent;
          border: none;
          color: #71717a;
          cursor: pointer;
          display: flex;
          align-items: center;
          transition: color 0.2s;
        }
        .logs-header button:hover {
          color: #f4f4f5;
        }
        .logs-content {
          flex: 1;
          overflow-y: auto;
          padding: 12px 16px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .empty-logs {
          color: #3f3f46;
          text-align: center;
          margin-top: 40px;
          font-style: italic;
        }
        .log-item {
          display: flex;
          gap: 8px;
          line-height: 1.5;
        }
        .timestamp {
          color: #52525b;
          white-space: nowrap;
        }
        .node-id {
          color: #3b82f6;
          font-weight: bold;
        }
        .log-item.success .message { color: #10b981; }
        .log-item.error .message { color: #ef4444; }
        .log-item.warning .message { color: #f59e0b; }
        .log-item.info .message { color: #e4e4e7; }
      `}</style>
    </div>
  );
};
