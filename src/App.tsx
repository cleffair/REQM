import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { RootLayout } from './components/layout/RootLayout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Esports } from './pages/Esports';
import { Valorant } from './pages/Valorant';
import { Creators } from './pages/Creators';
import { Academy } from './pages/Academy';
import { News } from './pages/News';
import { Join } from './pages/Join';
import { NotFound } from './pages/NotFound';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route element={<RootLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/esports" element={<Esports />} />
            <Route path="/esports/valorant" element={<Valorant />} />
            <Route path="/creators" element={<Creators />} />
            <Route path="/academy" element={<Academy />} />
            <Route path="/news" element={<News />} />
            <Route path="/join" element={<Join />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;

