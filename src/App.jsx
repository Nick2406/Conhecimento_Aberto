import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';

import Home from './pages/Home';
import Auth from './pages/Auth';
import Materiais from './pages/Materiais.jsx';
import AreaEstudante from './pages/AreaEstudante';
import AreaProfessor from './pages/AreaProfessor';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
      <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/materiais" element={<Materiais />} />
          <Route path="/estudante" element={<AreaEstudante />} />
          <Route path="/professor" element={<AreaProfessor />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}