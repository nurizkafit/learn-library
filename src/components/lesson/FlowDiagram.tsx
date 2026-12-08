import { ReactFlow, Background, Controls, MarkerType, type Node, type Edge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';

/**
 * Diagram alur interaktif (zoom, geser) untuk sitemap, user flow, atau hierarki.
 * Diagram hanya untuk dibaca: node tidak bisa digeser atau disambung.
 *
 * Pakai di MDX:
 *   <FlowDiagram client:visible
 *     nodes={[{ id: 'home', label: 'Beranda', x: 0, y: 0 }, ...]}
 *     edges={[{ from: 'home', to: 'produk', label: 'klik' }, ...]} />
 */
type FlowNode = { id: string; label: string; x: number; y: number; highlight?: boolean };
type FlowEdge = { from: string; to: string; label?: string };

export default function FlowDiagram({
  nodes,
  edges,
  height = 360,
}: {
  nodes: FlowNode[];
  edges: FlowEdge[];
  height?: number;
}) {
  const rfNodes: Node[] = nodes.map((n) => ({
    id: n.id,
    position: { x: n.x, y: n.y },
    data: { label: n.label },
    className: n.highlight ? 'flow-node is-highlight' : 'flow-node',
  }));
  const rfEdges: Edge[] = edges.map((e) => ({
    id: `${e.from}-${e.to}`,
    source: e.from,
    target: e.to,
    label: e.label,
    markerEnd: { type: MarkerType.ArrowClosed },
  }));

  return (
    <div className="flow-diagram" style={{ height }}>
      <ReactFlow
        nodes={rfNodes}
        edges={rfEdges}
        fitView
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        proOptions={{ hideAttribution: true }}
      >
        <Background gap={16} />
        <Controls showInteractive={false} />
      </ReactFlow>
      <style>{`
        .flow-diagram { border: 1px solid var(--color-border); border-radius: var(--radius); margin: var(--space-6) 0; overflow: hidden; }
        .flow-diagram .flow-node { font-family: var(--font-sans); border-radius: 8px; border: 1px solid var(--color-border); }
        .flow-diagram .react-flow__handle { opacity: 0; }
        .flow-diagram .flow-node.is-highlight { border-color: var(--color-accent); box-shadow: 0 0 0 2px var(--color-accent); }
      `}</style>
    </div>
  );
}
