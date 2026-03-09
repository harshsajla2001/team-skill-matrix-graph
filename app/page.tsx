'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Node, Edge, Connection as FlowConnection } from 'reactflow';
import GraphCanvas from '@/components/GraphCanvas';
import DetailPanel from '@/components/DetailPanel';
import SummaryPanel from '@/components/SummaryPanel';
import AddPersonDialog from '@/components/AddPersonDialog';
import AddSkillDialog from '@/components/AddSkillDialog';
import AddConnectionDialog from '@/components/AddConnectionDialog';
import { GraphData, Person, Skill, Connection, Proficiency } from '@/types/graph';
import { getStoredData, saveData } from '@/lib/storage';
import { convertDataToFlowElements, PROFICIENCY_COLORS } from '@/lib/graphUtils';
import { Separator } from '@/components/ui/separator';

export default function TeamSkillGraphPage() {
  const [data, setData] = useState<GraphData>({ people: [], skills: [], connections: [] });
  const [selectedNode, setSelectedNode] = useState<{ type: 'person' | 'skill'; data: any; id: string } | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load data on mount
  useEffect(() => {
    const stored = getStoredData();
    setData(stored);
    setIsLoaded(true);
  }, []);

  // Save data whenever it changes
  useEffect(() => {
    if (isLoaded) {
      saveData(data);
    }
  }, [data, isLoaded]);

  const { nodes, edges } = useMemo(() => {
    const elements = convertDataToFlowElements(data);

    // Highlight logic
    if (selectedNode) {
      const highlightedNodeIds = new Set<string>([selectedNode.id]);
      const highlightedEdgeIds = new Set<string>();

      if (selectedNode.type === 'person') {
        data.connections
          .filter(c => c.personId === selectedNode.id)
          .forEach(c => {
            highlightedNodeIds.add(c.skillId);
            highlightedEdgeIds.add(`${c.personId}-${c.skillId}`);
          });
      } else {
        data.connections
          .filter(c => c.skillId === selectedNode.id)
          .forEach(c => {
            highlightedNodeIds.add(c.personId);
            highlightedEdgeIds.add(`${c.personId}-${c.skillId}`);
          });
      }

      const processedNodes = elements.nodes.map(n => ({
        ...n,
        style: { ...n.style, opacity: highlightedNodeIds.has(n.id) ? 1 : 0.4 },
        selected: n.id === selectedNode.id
      }));

      const processedEdges = elements.edges.map(e => ({
        ...e,
        style: {
          ...e.style,
          opacity: highlightedEdgeIds.has(e.id) ? 1 : 0.1,
          strokeWidth: highlightedEdgeIds.has(e.id) ? 3 : 1
        },
        animated: highlightedEdgeIds.has(e.id)
      }));

      return { nodes: processedNodes, edges: processedEdges };
    }

    return elements;
  }, [data, selectedNode]);

  const handleNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    setSelectedNode({
      type: node.type as 'person' | 'skill',
      data: node.data,
      id: node.id
    });
  }, []);

  const handlePaneClick = useCallback(() => {
    setSelectedNode(null);
  }, []);

  // CRUD Operations
  const addPerson = (person: Omit<Person, 'id'>) => {
    const newPerson = { ...person, id: `p${Date.now()}` };
    setData(prev => ({
      ...prev,
      people: [...prev.people, newPerson]
    }));
  };

  const addSkill = (skill: Omit<Skill, 'id'>) => {
    const newSkill = { ...skill, id: `s${Date.now()}` };
    setData(prev => ({
      ...prev,
      skills: [...prev.skills, newSkill]
    }));
  };

  const addConnection = (conn: Connection) => {
    // Check if connection already exists
    const exists = data.connections.some(
      c => c.personId === conn.personId && c.skillId === conn.skillId
    );
    if (exists) {
      // Update proficiency
      setData(prev => ({
        ...prev,
        connections: prev.connections.map(c =>
          (c.personId === conn.personId && c.skillId === conn.skillId)
            ? conn : c
        )
      }));
    } else {
      setData(prev => ({
        ...prev,
        connections: [...prev.connections, conn]
      }));
    }
  };

  const deletePerson = (id: string) => {
    setData(prev => ({
      ...prev,
      people: prev.people.filter(p => p.id !== id),
      connections: prev.connections.filter(c => c.personId !== id)
    }));
    if (selectedNode?.id === id) setSelectedNode(null);
  };

  const deleteSkill = (id: string) => {
    setData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s.id !== id),
      connections: prev.connections.filter(c => c.skillId !== id)
    }));
    if (selectedNode?.id === id) setSelectedNode(null);
  };

  const deleteConnection = (personId: string, skillId: string) => {
    setData(prev => ({
      ...prev,
      connections: prev.connections.filter(
        c => !(c.personId === personId && c.skillId === skillId)
      )
    }));
  };

  const editPerson = (person: Person) => {
    setData(prev => ({
      ...prev,
      people: prev.people.map(p => p.id === person.id ? person : p)
    }));
  };

  const editSkill = (skill: Skill) => {
    setData(prev => ({
      ...prev,
      skills: prev.skills.map(s => s.id === skill.id ? skill : s)
    }));
  };

  if (!isLoaded) return null;

  return (
    <main className="flex flex-col h-screen bg-white">
      {/* Top Toolbar */}
      <header className="border-b px-6 py-4 flex items-center justify-between bg-white z-10">
        <h1 className="text-xl font-bold text-blue-900">Team Skill Matrix Graph</h1>
        <div className="flex gap-3">
          <AddPersonDialog onAdd={addPerson} />
          <AddSkillDialog onAdd={addSkill} />
          <AddConnectionDialog
            people={data.people}
            skills={data.skills}
            onAdd={addConnection}
          />
        </div>
      </header>

      {/* Summary Dashboard Bar */}
      <div className="px-6 py-4 bg-slate-50 border-b">
        <SummaryPanel data={data} />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Graph Canvas */}
        <div className="flex-1 relative" onClick={handlePaneClick}>
          <GraphCanvas
            initialNodes={nodes}
            initialEdges={edges}
            onNodeClick={handleNodeClick}
            onConnect={(params: FlowConnection) => {
              if (params.source && params.target) {
                addConnection({
                  personId: params.source,
                  skillId: params.target,
                  proficiency: 'learning'
                });
              }
            }}
            onEdgesDelete={(deletedEdges) => {
              deletedEdges.forEach(edge => {
                const [personId, skillId] = edge.id.split('-');
                deleteConnection(personId, skillId);
              });
            }}
          />
        </div>

        {/* Sidebar Detail Panel */}
        <aside className="w-[350px] border-l bg-white p-6 overflow-y-auto shadow-xl z-10">
          <DetailPanel
            selectedNode={selectedNode}
            allPeople={data.people}
            allSkills={data.skills}
            allConnections={data.connections}
            onDeletePerson={deletePerson}
            onDeleteSkill={deleteSkill}
            onDeleteConnection={deleteConnection}
            onEditPerson={editPerson}
            onEditSkill={editSkill}
          />
        </aside>
      </div>
    </main>
  );
}
