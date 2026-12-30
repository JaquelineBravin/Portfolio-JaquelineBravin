import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Home from './components/pages/Home/Home.tsx';
import Header from './components/pages/Header/Header.tsx';
import Projects from './components/pages/Projects/Projects.tsx';
import './styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Header />
    <Home />
    <Projects />
  </StrictMode>,
);
