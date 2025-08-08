import { Palette } from './components/Palette/Palette';
import { Editor } from './components/Editor/Editor';
import { PropertiesPanel } from './components/PropertiesPanel/PropertiesPanel';
import { Toolbar } from './components/Toolbar/Toolbar';
import './index.css';

function App() {
  console.log('App is rendering'); // Добавь это для отладки
  return (
    <div className="h-screen flex flex-col">
      <Toolbar />
      <div className="flex flex-1 overflow-hidden">
        <Palette />
        <Editor />
        <PropertiesPanel />
      </div>
    </div>
  );
}

export default App;