import React, { useState } from 'react';
import LandingPage from './components/LandingPage/LandingPage';
import ConfigurationView from './components/ConfigurationView/ConfigurationView';
import TrialChat from './components/TrialChat/TrialChat';
import { useAgentConfig, AppStage } from './hooks/useAgentConfig';
import './index.css';

// ─── Page transition wrapper ─────────────────────────────────────────────────
const PageTransition: React.FC<{ children: React.ReactNode; stageKey: string }> = ({ children, stageKey }) => (
  <div key={stageKey} className="page-transition">
    {children}
  </div>
);

const App: React.FC = () => {
  const [stage, setStage] = useState<AppStage>('landing');
  const { config, update, setMany } = useAgentConfig();

  const handleLandingSubmit = (url: string, description: string) => {
    setMany({ sourceUrl: url, siteDescription: description });
    setStage('configuring');
  };

  const handleConfigDone = () => {
    setStage('chat');
  };

  const handleRestart = () => {
    setStage('landing');
  };

  return (
    <PageTransition stageKey={stage}>
      {stage === 'landing' && (
        <LandingPage onSubmit={handleLandingSubmit} />
      )}
      {stage === 'configuring' && (
        <ConfigurationView
          config={config}
          update={update}
          setMany={setMany}
          onDone={handleConfigDone}
        />
      )}
      {stage === 'chat' && (
        <TrialChat config={config} onRestart={handleRestart} />
      )}
    </PageTransition>
  );
};

export default App;
