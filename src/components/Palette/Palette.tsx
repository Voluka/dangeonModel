import { useStore } from '../../store/useStore';

const componentTypes = [
  { type: 'Frontend', icon: '🖥️' },
  { type: 'Microservice', icon: '⚙️' },
  { type: 'Database', icon: '🗄️' },
  { type: 'API Gateway', icon: '🌐' },
  { type: 'Auth Service', icon: '🔐' },
  { type: 'Message Queue', icon: '📨' },
  { type: 'Cloud Provider', icon: '☁️' },
  { type: 'Firewall', icon: '🛡️' },
  { type: 'IoT Device', icon: '📱' },
  { type: 'CDN', icon: '🌍' },
];

export const Palette = () => {
  const { addComponent } = useStore();

  const handleAddComponent = (type: string) => {
    addComponent({
      type,
      name: `${type} ${Math.floor(Math.random() * 1000)}`,
      position: { x: 100, y: 100 },
      properties: {}
    });
  };

  return (
    <div className="w-64 bg-gray-100 p-4 border-r">
      <h2 className="text-lg font-bold mb-4">Компоненты</h2>
      <div className="space-y-2">
        {componentTypes.map((comp) => (
          <button
            key={comp.type}
            onClick={() => handleAddComponent(comp.type)}
            className="w-full p-3 bg-white rounded shadow hover:bg-gray-50 flex items-center gap-2 transition-colors"
          >
            <span className="text-xl">{comp.icon}</span>
            <span>{comp.type}</span>
          </button>
        ))}
      </div>
    </div>
  );
};