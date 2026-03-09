import { Node, Edge } from 'reactflow';
import { GraphData, Person, Skill, Connection, Proficiency } from '@/types/graph';

export const PROFICIENCY_COLORS: Record<Proficiency, string> = {
    learning: '#eab308', // yellow-500
    familiar: '#3b82f6', // blue-500
    expert: '#22c55e',   // green-500
};

export const convertDataToFlowElements = (data: GraphData) => {
    const nodes: Node[] = [
        ...data.people.map((person, index) => ({
            id: person.id,
            type: 'person',
            data: { label: person.name, role: person.role },
            position: { x: index * 250, y: 100 }, // Basic grid layout
        })),
        ...data.skills.map((skill, index) => ({
            id: skill.id,
            type: 'skill',
            data: { label: skill.name, category: skill.category },
            position: { x: index * 200, y: 400 }, // Basic grid layout
        })),
    ];

    const edges: Edge[] = data.connections.map((conn) => ({
        id: `${conn.personId}-${conn.skillId}`,
        source: conn.personId,
        target: conn.skillId,
        label: conn.proficiency,
        style: { stroke: PROFICIENCY_COLORS[conn.proficiency], strokeWidth: 2 },
        data: { proficiency: conn.proficiency },
    }));

    return { nodes, edges };
};

// Simple circular layout helper if needed later
export const applyLayout = (nodes: Node[]) => {
    const radius = 400;
    const centerX = 500;
    const centerY = 400;

    return nodes.map((node, index) => {
        const angle = (index / nodes.length) * 2 * Math.PI;
        return {
            ...node,
            position: {
                x: centerX + radius * Math.cos(angle),
                y: centerY + radius * Math.sin(angle),
            },
        };
    });
};
