import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { useAppStore } from './store';
import Onboarding from './pages/Onboarding';
import IdeaGeneration from './pages/IdeaGeneration';
import PostGeneration from './pages/PostGeneration';
import ImageGeneration from './pages/ImageGeneration';
import Subscription from './pages/Subscription';

function App() {
  const { hasCompletedOnboarding } = useAppStore();

  useEffect(() => {
    // Check local storage or similar for persistence if needed
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to={hasCompletedOnboarding ? "/ideas" : "/onboarding"} replace />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/ideas" element={<IdeaGeneration />} />
          <Route path="/post" element={<PostGeneration />} />
          <Route path="/image" element={<ImageGeneration />} />
          <Route path="/subscription" element={<Subscription />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
