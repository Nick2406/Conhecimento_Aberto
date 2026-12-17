import { Navigate, Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function RotaProtegida({ perfilPermitido, children }) {
  const { usuario } = useApp();

  // 1. Se não estiver logado, redireciona para a tela de login
  if (!usuario) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ aviso: 'Faça login para acessar esta área.' }}
      />
    );
  }

  // 2. Se estiver logado com o perfil errado, bloqueia e mostra aviso
  if (usuario.perfil !== perfilPermitido) {
    const rotaCorreta = usuario.perfil === 'professor' ? '/professor' : '/estudante';

    return (
      <div className="container">
        <div className="card" style={{ textAlign: 'center', padding: '40px 24px' }}>
          <div className="icone-destaque" style={{ margin: '0 auto 16px', backgroundColor: '#fef2f2', color: 'var(--vermelho)' }}>
            <ShieldAlert size={24} />
          </div>
          <h2>Acesso Restrito</h2>
          <p style={{ color: 'var(--texto-suave)', marginBottom: '20px' }}>
            Você está conectado como <strong>{usuario.perfil}</strong> e não tem permissão
            para acessar a área de <strong>{perfilPermitido}</strong>.
          </p>
          <Link to={rotaCorreta} className="btn btn-primario">
            Ir para minha área
          </Link>
        </div>
      </div>
    );
  }

  // 3. Se passou nas duas verificações, mostra a página normalmente
  return children;
}