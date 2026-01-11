import ReactFlow, { Background, Controls, MiniMap } from 'reactflow';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { InputNode } from './nodes/InputNode';
import { OutputNode } from './nodes/OutputNode';
import { LLMNode } from './nodes/LLMNode';
import { TextNode } from './nodes/TextNode';
import { MathNode } from './nodes/MathNode';
import { DelayNode } from './nodes/DelayNode';


const nodeTypes = {
  customInput: InputNode,
  customOutput: OutputNode,
  llm: LLMNode,
  text: TextNode,
  math: MathNode,
  delay: DelayNode,

};

export const PiplineUI = () => {
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect } =
    useStore((s) => s, shallow);

  return (
    <div style={{ height: '70vh' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
      >
        <Background />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  );
};
