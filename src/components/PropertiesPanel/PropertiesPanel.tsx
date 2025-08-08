import { useStore } from '../../store/useStore';

export const PropertiesPanel = () => {
  const { selectedComponent, updateComponent, deleteComponent } = useStore();

  if (!selectedComponent) {
    return (
      <div className="w-80 bg-gray-50 p-4 border-l">
        <h2 className="text-lg font-bold">Свойства</h2>
        <p className="text-gray-500 mt-4">Выберите компонент для редактирования</p>
      </div>
    );
  }

  const handleChange = (field: string, value: any) => {
    if (field === 'properties') {
      updateComponent(selectedComponent.id, { properties: value });
    } else {
      updateComponent(selectedComponent.id, { [field]: value });
    }
  };

  const handleDelete = () => {
    deleteComponent(selectedComponent.id);
  };

  return (
    <div className="w-80 bg-gray-50 p-4 border-l overflow-y-auto">
      <h2 className="text-lg font-bold mb-4">Свойства компонента</h2>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Название</label>
        <input
          type="text"
          value={selectedComponent.name}
          onChange={(e) => handleChange('name', e.target.value)}
          className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Тип</label>
        <input
          type="text"
          value={selectedComponent.type}
          onChange={(e) => handleChange('type', e.target.value)}
          className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Публичный</label>
        <input
          type="checkbox"
          checked={selectedComponent.properties.public || false}
          onChange={(e) => handleChange('properties', {
            ...selectedComponent.properties,
            public: e.target.checked
          })}
          className="rounded"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Аутентификация</label>
        <select
          value={selectedComponent.properties.authentication || ''}
          onChange={(e) => handleChange('properties', {
            ...selectedComponent.properties,
            authentication: e.target.value
          })}
          className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">Не выбрано</option>
          <option value="JWT">JWT</option>
          <option value="OAuth2">OAuth2</option>
          <option value="Basic">Basic Auth</option>
          <option value="API Key">API Key</option>
        </select>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Шифрование</label>
        <input
          type="checkbox"
          checked={selectedComponent.properties.encryption || false}
          onChange={(e) => handleChange('properties', {
            ...selectedComponent.properties,
            encryption: e.target.checked
          })}
          className="rounded"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Логирование</label>
        <input
          type="checkbox"
          checked={selectedComponent.properties.logging || false}
          onChange={(e) => handleChange('properties', {
            ...selectedComponent.properties,
            logging: e.target.checked
          })}
          className="rounded"
        />
      </div>

      <button
        onClick={handleDelete}
        className="w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded transition-colors"
      >
        Удалить компонент
      </button>
    </div>
  );
};