import { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  ReactFlowProvider,
  useReactFlow,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { RouteNode } from './RouteNode';
import { TransformNode } from './TransformNode';
import { ConditionalNode } from './ConditionalNode';
import { HttpRequestNode } from './HttpRequestNode';
import { ResponseNode } from './ResponseNode';
import { DatabaseNode } from './DatabaseNode';
import { DelayNode } from './DelayNode';
import { Sidebar } from './Sidebar';
import { LogsPanel, Log } from './LogsPanel';
import axios from 'axios';

const initialNodes = [
  {
    id: '1',
    type: 'route',
    position: { x: 250, y: 5 },
    data: {
      path: '/v1/hello',
      payload: '{"message": "Hello from NoCode!"}',
      onChange: (data: any) => { },
      onPublish: () => { },
      onDelete: (id: string) => { }
    },
  },
];

const initialEdges: Edge[] = [];

const getId = () => `node_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

const FlowEditorInner = () => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [logs, setLogs] = useState<Log[]>([]);
  const [isLightMode, setIsLightMode] = useState(false);
  const { screenToFlowPosition } = useReactFlow();

  const nodeTypes = useMemo(() => ({
    route: RouteNode,
    transform: TransformNode,
    conditional: ConditionalNode,
    httpRequest: HttpRequestNode,
    response: ResponseNode,
    database: DatabaseNode,
    delay: DelayNode
  }), []);

  const addLog = useCallback((message: string, level: Log['level'] = 'info', nodeId?: string) => {
    const newLog: Log = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toLocaleTimeString(),
      level,
      message,
      nodeId,
    };
    setLogs(prev => [...prev, newLog]);
  }, []);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges],
  );

  const onEdgeClick = useCallback((event: React.MouseEvent, edge: Edge) => {
    setEdges((eds) => eds.filter((e) => e.id !== edge.id));
    addLog(`Connection removed`, 'info');
  }, [setEdges, addLog]);

  const handleDeleteNode = useCallback((nodeId: string) => {
    setNodes((nds) => nds.filter((n) => n.id !== nodeId));
    setEdges((eds) => eds.filter((e) => e.source !== nodeId && e.target !== nodeId));
  }, [setNodes, setEdges]);

  const handlePublish = useCallback(async (nodeId: string) => {
    const node = nodes.find(n => n.id === nodeId);
    if (!node) return;

    try {
      addLog(`Publishing route: ${node.data.path}`, 'info', nodeId);
      await axios.post('http://localhost:3000/routes/publish', {
        path: node.data.path,
        payload: JSON.parse(node.data.payload as string),
      });
      addLog(`Route ${node.data.path} published successfully!`, 'success', nodeId);
    } catch (err: any) {
      addLog(`Failed to publish route: ${err.message}`, 'error', nodeId);
    }
  }, [nodes, addLog]);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');

      if (typeof type === 'undefined' || !type) {
        return;
      }

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode = {
        id: getId(),
        type,
        position,
        data: {
          path: '/new-route',
          payload: '{}',
          fromField: 'message',
          toField: 'content',
          script: '(input) => { return input; }',
          condition: 'payload.message !== undefined',
          url: 'https://jsonplaceholder.typicode.com/posts/1',
          method: 'GET',
          action: 'INSERT',
          table: 'logs',
          delay: 1000,
          status: 200,
          onChange: (data: any) => { },
          onPublish: () => { },
          onDelete: handleDeleteNode
        },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [screenToFlowPosition, setNodes, handleDeleteNode],
  );

  const handleAddNode = useCallback((type: string) => {
    const newNode = {
      id: getId(),
      type,
      position: { x: Math.random() * 400, y: Math.random() * 400 },
        data: {
          path: '/new-route',
          payload: '{}',
          fromField: 'message',
          toField: 'content',
          script: '(input) => { return input; }',
          condition: 'payload.message !== undefined',
          url: 'https://jsonplaceholder.typicode.com/posts/1',
          method: 'GET',
          action: 'INSERT',
          table: 'logs',
          delay: 1000,
          status: 200,
          onChange: (data: any) => { },
          onPublish: () => { },
          onDelete: handleDeleteNode
        },
    };
    setNodes((nds) => nds.concat(newNode));
  }, [setNodes, handleDeleteNode]);

  const handleRunWorkflow = useCallback(async () => {
    addLog('Starting Workflow Execution...', 'info');
    
    // Find trigger nodes (Route nodes)
    const triggerNodes = nodes.filter(n => n.type === 'route');
    
    if (triggerNodes.length === 0) {
      addLog('No trigger nodes (HTTP Route) found in the workflow.', 'warning');
      return;
    }

    for (const startNode of triggerNodes) {
      addLog(`Processing branch starting at ${startNode.data.path}`, 'info', startNode.id);
      
      let visited = new Set();
      
      const executeNode = async (node: any, inputData: any) => {
        if (visited.has(node.id) && node.type !== 'conditional') return; // Conditions can be re-evaluated
        visited.add(node.id);

        addLog(`Executing ${node.type} node`, 'info', node.id);
        
        let outputData = { ...inputData };
        let nextSourceHandle: string | null = null;

        switch (node.type) {
          case 'transform': {
            const { fromField, toField, script } = node.data;
            
            // 1. Handle Script Execution
            if (script && script.trim()) {
              try {
                // The script is expected to be a function: (input) => { ... }
                // We wrap it and execute it with the current payload
                const transformFn = new Function('input', `return (${script})(input)`);
                outputData = transformFn(outputData);
                addLog(`Custom transformation script executed`, 'success', node.id);
              } catch (err: any) {
                addLog(`Transform Script error: ${err.message}`, 'error', node.id);
                // We continue with current data but log the error
              }
            }

            // 2. Handle Simple Field Mapping (if script didn't change everything)
            if (fromField && toField) {
              // Support for basic nested access like _httpResponse.data
              const getDeepVal = (obj: any, path: string) => {
                return path.split('.').reduce((acc, part) => acc && acc[part], obj);
              };
              
              const value = getDeepVal(outputData, fromField);
              if (value !== undefined) {
                outputData[toField] = value;
                // Only deleting if it's a top-level property to avoid mess
                if (!fromField.includes('.')) delete outputData[fromField];
                addLog(`Transformed field "${fromField}" to "${toField}"`, 'success', node.id);
              }
            }
            break;
          }
          case 'conditional': {
            const { condition } = node.data;
            try {
              // Simple JS evaluation (Sanitize in production!)
              const result = new Function('payload', `return ${condition}`)(outputData);
              nextSourceHandle = result ? 'true' : 'false';
              addLog(`Condition "${condition}" evaluated to ${result}`, result ? 'success' : 'warning', node.id);
            } catch (err: any) {
              addLog(`Condition error: ${err.message}`, 'error', node.id);
              return;
            }
            break;
          }
          case 'httpRequest': {
            const { url, method } = node.data;
            addLog(`Requesting ${method} ${url}...`, 'info', node.id);
            try {
              const res = await axios({ method, url, data: outputData });
              outputData = { ...outputData, _httpResponse: res.data };
              addLog(`HTTP Request success!`, 'success', node.id);
            } catch (err: any) {
              addLog(`HTTP Request failed: ${err.message}`, 'error', node.id);
              return;
            }
            break;
          }
          case 'database': {
            const { action, table } = node.data;
            addLog(`Database ${action} on table ${table} (Simulated)`, 'info', node.id);
            outputData = { ...outputData, _dbResult: { status: 'ok', action, table } };
            addLog(`Database operation completed`, 'success', node.id);
            break;
          }
          case 'delay': {
            const { delay } = node.data;
            addLog(`Waiting for ${delay}ms...`, 'info', node.id);
            await new Promise(resolve => setTimeout(resolve, delay || 1000));
            addLog(`Wait finished`, 'success', node.id);
            break;
          }
          case 'response': {
            const { status, responsePath, body } = node.data;
            let finalOutput = body;
            
            if (responsePath && outputData[responsePath]) {
              finalOutput = JSON.stringify(outputData[responsePath], null, 2);
              addLog(`Mapping response from payload field: "${responsePath}"`, 'info', node.id);
            }

            addLog(`HTTP Response [${status}]: ${finalOutput}`, 'success', node.id);
            break;
          }
        }

        // Find next nodes
        const connectedEdges = edges.filter(e => e.source === node.id);
        
        // If it's a conditional node, filter edges by the selected handle
        const filteredEdges = nextSourceHandle 
          ? connectedEdges.filter(e => e.sourceHandle === nextSourceHandle)
          : connectedEdges;

        for (const edge of filteredEdges) {
          const targetNode = nodes.find(n => n.id === edge.target);
          if (targetNode) {
            await executeNode(targetNode, outputData);
          }
        }
      };

      try {
        const initialData = JSON.parse(startNode.data.payload || '{}');
        await executeNode(startNode, initialData);
      } catch (err: any) {
        addLog(`Execution error: ${err.message}`, 'error', startNode.id);
      }
    }

    addLog('Workflow execution finished.', 'info');
  }, [nodes, edges, addLog]);

  const handleSaveFlow = useCallback(async () => {
    try {
      addLog('Saving flow state...', 'info');
      await axios.post('http://localhost:3000/routes/flows/save', {
        nodes,
        edges,
      });
      addLog('Flow saved successfully!', 'success');
    } catch (err: any) {
      addLog(`Failed to save flow: ${err.message}`, 'error');
    }
  }, [nodes, edges, addLog]);

  // Export handleSaveFlow to window for Sidebar access (simple hack for now)
  (window as any).onSaveFlow = handleSaveFlow;

  const loadFlow = useCallback(async () => {
    try {
      const response = await axios.get('http://localhost:3000/routes/flows');
      if (response.data) {
        setNodes(response.data.nodes || initialNodes);
        setEdges(response.data.edges || initialEdges);
        addLog('Flow loaded from database.', 'info');
      }
    } catch (err) {
      console.error('No saved flow found or error loading:', err);
    }
  }, [setNodes, setEdges, addLog]);

  useEffect(() => {
    loadFlow();
  }, [loadFlow]);

  const updatedNodes = useMemo(() => {
    return nodes.map(node => ({
      ...node,
      data: {
        ...node.data,
        onChange: (newData: any) => {
          setNodes(nds => nds.map(n => n.id === node.id ? { ...n, data: newData } : n));
        },
        onPublish: () => handlePublish(node.id),
        onDelete: handleDeleteNode
      }
    }));
  }, [nodes, setNodes, handlePublish, handleDeleteNode]);

  return (
    <div className={isLightMode ? 'light-mode' : ''} style={{ display: 'flex', width: '100%', height: '100vh', background: isLightMode ? '#f4f4f5' : '#09090b', flexDirection: 'column' }}>
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <Sidebar 
          onAddNode={handleAddNode} 
          onRunWorkflow={handleRunWorkflow} 
          isLightMode={isLightMode} 
          onToggleTheme={() => setIsLightMode(!isLightMode)} 
        />
        <div style={{ flex: 1, position: 'relative' }} ref={reactFlowWrapper}>
          <ReactFlow
            nodes={updatedNodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onEdgeClick={onEdgeClick}
            onDrop={onDrop}
            onDragOver={onDragOver}
            nodeTypes={nodeTypes}
            fitView
          >
            <Controls />
            <MiniMap style={{ background: isLightMode ? '#fff' : '#18181b' }} />
            <Background color={isLightMode ? '#d4d4d8' : '#27272a'} gap={12} />
          </ReactFlow>
        </div>
      </div>
      <LogsPanel logs={logs} onClear={() => setLogs([])} />
    </div>
  );
};

export const FlowEditor = () => (
  <ReactFlowProvider>
    <FlowEditorInner />
  </ReactFlowProvider>
);
export default FlowEditor;
