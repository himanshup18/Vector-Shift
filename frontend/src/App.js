import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <div className="app-header">
        <div className="app-header-content">
          <h1 className="app-title">
            <span className="app-logo">VectorShift</span>
            <span className="app-subtitle">Pipeline Builder</span>
          </h1>
        </div>
      </div>
      <PipelineToolbar />
      <div className="app-main">
        <PipelineUI />
      </div>
      <SubmitButton />
    </div>
  );
}

export default App;
