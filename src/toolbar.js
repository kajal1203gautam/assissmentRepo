import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => (
  <div className="toolbar">
    <DraggableNode type="customInput" label="Input" />
    <DraggableNode type="llm" label="LLM" />
    <DraggableNode type="text" label="Text" />
    <DraggableNode type="customOutput" label="Output" />
    <DraggableNode type="math" label="Math" />
    <DraggableNode type="delay" label="Delay" />
    <DraggableNode type="logger" label="Logger" />
    <DraggableNode type="condition" label="Condition" />
    <DraggableNode type="api" label="API" />
  </div>
);
