import React, { useCallback } from 'react';
import * as ReactFlow from 'reactflow';
import 'reactflow/dist/style.css';
import { useStore } from '../../store/useStore';
import { CustomNode } from './CustomNode';

// Импортируем типы через typeof
type Node = ReactFlow.Node;
type Edge = ReactFlow.Edge;
type Connection = ReactFlow.Connection;

const nodeTypes = {
  custom: CustomNode,
};

export const Editor = () => {
  const { components, connections, addComponent, addConnection, setSelectedComponent } = useStore();

  const [nodes, setNodes, onNodesChange] = ReactFlow.useNodesState([]);
  const [edges, setEdges, onEdgesChange] = ReactFlow.useEdgesState([]);

  // Синхронизация store с React Flow
  React.useEffect(() => {
    const newNodes: Node[] = components.map(comp => ({
      id: comp.id,
      type: 'custom',
      position: comp.position,
       data:{
        label: comp.name,
        type: comp.type,
        onClick: () => setSelectedComponent(comp)
      },
    }));

    const newEdges: Edge[] = connections.map(conn => ({
      id: conn.id,
      source: conn.source,
      target: conn.target,
      label: conn.type,
      animated: true,
    }));

    setNodes(newNodes);
    setEdges(newEdges);
  }, [components, connections, setNodes, setEdges, setSelectedComponent]);

  const onConnect = useCallback((params: Connection) => {
    if (params.source && params.target) {
      addConnection({
        source: params.source,
        target: params.target,
        type: 'connection'
      });
    }
  }, [addConnection]);

  const onNodeDragStop = useCallback((_: any, node: Node) => {
    // Здесь можно обновить позицию компонента в store
  }, []);

  return (
    <div className="flex-1 h-full">
      <ReactFlow.ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeDragStop={onNodeDragStop}
        nodeTypes={nodeTypes}
        fitView
        className="bg-gray-50"
      >
        <ReactFlow.Controls />
        <ReactFlow.Background gap={12} size={1} />
      </ReactFlow.ReactFlow>
    </div>
  );
};