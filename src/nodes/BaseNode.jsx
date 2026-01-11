import { Handle, Position } from 'reactflow';

export const BaseNode = ({ title, inputs = [], outputs = [], children }) => {
  return (
    <div className="node">
      <div className="node-header">{title}</div>

      {inputs.map((h, i) => (
        <Handle key={i} type="target" position={Position.Left} id={h} />
      ))}

      <div className="node-content">{children}</div>

      {outputs.map((h, i) => (
        <Handle key={i} type="source" position={Position.Right} id={h} />
      ))}
    </div>
  );
};
