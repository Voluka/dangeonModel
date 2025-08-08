import * as ReactFlow from 'reactflow';

interface CustomNodeProps {
   data: {
    label: string;
    type: string;
    onClick: () => void;
  };
  selected?: boolean;
}

export const CustomNode = ({ data, selected }: CustomNodeProps) => {
  return (
    <div
      className={`px-4 py-3 shadow rounded cursor-pointer min-w-[120px] ${
        selected
          ? 'ring-2 ring-blue-500 border-blue-500'
          : 'border-2 border-gray-300'
      } bg-white`}
      onClick={data.onClick}
    >
      <ReactFlow.Handle type="target" position={ReactFlow.Position.Top} />
      <div className="font-bold text-sm text-center">{data.label}</div>
      <div className="text-xs text-gray-500 text-center mt-1">{data.type}</div>
      <ReactFlow.Handle type="source" position={ReactFlow.Position.Bottom} />
    </div>
  );
};