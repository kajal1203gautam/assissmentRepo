export const DraggableNode = ({ type, label }) => {
  const onDragStart = (e) => {
    e.dataTransfer.setData(
      'application/reactflow',
      JSON.stringify({ nodeType: type })
    );
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="draggable-node" draggable onDragStart={onDragStart}>
      {label}
    </div>
  );
};
