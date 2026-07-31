import { HashRouter, Routes, Route } from 'react-router-dom';
import { LandingPage } from './views/LandingPage';
import { CHWView } from './views/CHWView';
import { SupervisorView } from './views/SupervisorView';
import { InstallBanner } from './components/InstallBanner';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/chw" element={<CHWView />} />
        <Route path="/supervisor" element={<SupervisorView />} />
      </Routes>
      <InstallBanner />
    </HashRouter>
  );
}
