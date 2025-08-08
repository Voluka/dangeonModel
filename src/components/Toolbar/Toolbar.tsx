import { useStore } from '../../store/useStore';

export const Toolbar = () => {
  const { exportToJson, importFromJson, components, threats } = useStore();

  const handleExport = () => {
    const json = exportToJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'threat-model.json';
    a.click();
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target?.result as string);
          importFromJson(data);
        } catch (error) {
          alert('Ошибка при импорте файла');
        }
      };
      reader.readAsText(file);
    }
    event.target.value = ''; // Сброс input
  };

  const handleAnalyze = async () => {
    // Пока заглушка - реализуем позже
    alert('Анализ угроз будет реализован в следующем этапе!');
  };

  return (
    <div className="bg-gray-800 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Threat Modeling Tool</h1>
      <div className="flex gap-2">
        <button
          onClick={handleAnalyze}
          disabled={components.length === 0}
          className="bg-green-600 hover:bg-green-700 disabled:bg-gray-600 px-4 py-2 rounded transition-colors flex items-center gap-2"
        >
          <span>🔍</span>
          <span>Анализ угроз</span>
        </button>
        <button
          onClick={handleExport}
          disabled={components.length === 0}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 px-4 py-2 rounded transition-colors flex items-center gap-2"
        >
          <span>📤</span>
          <span>Экспорт</span>
        </button>
        <label className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded transition-colors flex items-center gap-2 cursor-pointer">
          <span>📥</span>
          <span>Импорт</span>
          <input
            type="file"
            accept=".json"
            onChange={handleImport}
            className="hidden"
          />
        </label>
      </div>
    </div>
  );
};