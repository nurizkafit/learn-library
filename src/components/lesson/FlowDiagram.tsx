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
        colorMode="dark"
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        proOptions={{ hideAttribution: true }}
      >
        <Background gap={16} />
        <Controls showInteractive={false} />
      </ReactFlow>
      <style>{`
        .flow-diagram { --xy-background-color: var(--color-surface-raised); --xy-background-pattern-color: var(--color-outline); --xy-node-background-color: var(--color-surface-overlay); --xy-node-color: var(--color-text); --xy-node-border: 1px solid var(--color-border); --xy-edge-stroke: var(--color-muted); --xy-edge-label-background-color: var(--color-surface-raised); --xy-edge-label-color: var(--color-muted); --xy-controls-button-background-color: var(--color-surface-overlay); --xy-controls-button-background-color-hover: var(--color-outline); --xy-controls-button-color: var(--color-text); --xy-controls-button-border-color: var(--color-border); border: 1px solid var(--color-border); border-radius: var(--radius); margin: var(--space-6) 0; overflow: hidden; }
        .flow-diagram .flow-node { font-family: var(--font-label-md); font-size: var(--text-label-md); border-radius: var(--radius-md); }
        .flow-diagram .react-flow__handle { opacity: 0; }
        .flow-diagram .flow-node.is-highlight { border-color: var(--color-accent); box-shadow: 0 0 0 1px var(--color-primary), 0 0 24px rgb(139 124 255 / 0.35); }
      `}</style>
    </div>
  );
}
