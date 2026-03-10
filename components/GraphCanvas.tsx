'use client';

import React, { useCallback, useMemo } from 'react';
import ReactFlow, {
    Background,
    Controls,
    MiniMap,
    NodeTypes,
    useNodesState,
    useEdgesState,
    addEdge,
    Connection as FlowConnection,
    Edge
} from 'reactflow';
import 'reactflow/dist/style.css';

import PersonNode from './PersonNode';
import SkillNode from './SkillNode';

const nodeTypes: NodeTypes = {
    person: PersonNode,
    skill: SkillNode,
};

interface GraphCanvasProps {
    initialNodes: any[];
    initialEdges: any[];
    onNodeClick: (event: React.MouseEvent, node: any) => void;
    onPaneClick?: (event: React.MouseEvent) => void;
    onConnect: (params: FlowConnection) => void;
    onEdgesDelete?: (edges: Edge[]) => void;
    onNodesDelete?: (nodes: any[]) => void;
}

const GraphCanvas = ({
    initialNodes,
    initialEdges,
    onNodeClick,
    onPaneClick,
    onConnect,
    onEdgesDelete,
    onNodesDelete
}: GraphCanvasProps) => {
    const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

    // Sync with initial props if they change (e.g. from parent state update)
    React.useEffect(() => {
        setNodes(initialNodes);
        setEdges(initialEdges);
    }, [initialNodes, initialEdges, setNodes, setEdges]);

    const onConnectInternal = useCallback((params: FlowConnection) => {
        setEdges((eds) => addEdge(params, eds));
        onConnect(params);
    }, [setEdges, onConnect]);

    return (
        <div className="w-full h-full border rounded-lg bg-slate-50 relative">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnectInternal}
                onNodeClick={onNodeClick}
                onPaneClick={onPaneClick}
                onEdgesDelete={onEdgesDelete}
                onNodesDelete={onNodesDelete}
                nodeTypes={nodeTypes}
                fitView
            >
                <Background />
                <Controls />
                <MiniMap />
            </ReactFlow>
        </div>
    );
};

export default GraphCanvas;
