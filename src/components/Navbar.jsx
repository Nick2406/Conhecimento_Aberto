import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BookOpen, LogOut } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './Navbar.css';

export default function Navbar() {
  const { usuario, logout } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  // Esconde a navbar apenas na tela de login para manter o foco total no card
  if (location.pathname === '/login') return null;

  function handleSair() {
    logout();
    navigate('/');
  }

  return (
    <header className="navbar">
      <div className="navbar-conteudo">
        <Link to="/" className="navbar-logo">
          <BookOpen size={24} color="#1d4ed8" />
          <span>Conhecimento Aberto</span>
        </Link>

        <nav className="navbar-links">
        <Link to="/" className={location.pathname === '/' ? 'ativo' : ''}>
            Início
        </Link>
        <Link to="/materiais" className={location.pathname === '/materiais' ? 'ativo' : ''}>
            Materiais
        </Link>

        {usuario?.perfil === 'estudante' && (
            <Link to="/estudante" className={location.pathname === '/estudante' ? 'ativo' : ''}>
            Área do Estudante
            </Link>
        )}

        {usuario?.perfil === 'professor' && (
            <Link to="/professor" className={location.pathname === '/professor' ? 'ativo' : ''}>
            Área do Professor
            </Link>
        )}
        </nav>

        <div className="navbar-usuario">
          {usuario ? (
            <>
            <span className="badge-perfil">
                {usuario.nome} ({usuario.disciplina ? `${usuario.perfil} • ${usuario.disciplina}` : usuario.perfil})
            </span>
              <button onClick={handleSair} className="btn btn-perigo" style={{ padding: '6px 12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <LogOut size={16} /> Sair
              </button>
            </>
          ) : (
            <Link to="/login">
              <button className="btn btn-primario" style={{ padding: '8px 16px' }}>
                Entrar
              </button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}