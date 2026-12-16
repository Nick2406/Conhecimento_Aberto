import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="container">
      <div className="card" style={{ textAlign: 'center', padding: '48px 24px' }}>
        <h1>Conhecimento Aberto (ODS 4)</h1>
        <p style={{ color: 'var(--texto-suave)', maxWidth: '600px', margin: '0 auto' }}>
          Plataforma gratuita para compartilhamento de materiais didáticos,
          exercícios e dúvidas entre professores e estudantes.
        </p>

        <div className="acoes" style={{ justifyContent: 'center' }}>
          <Link to="/login">
            <button className="btn btn-primario">Entrar / Cadastrar</button>
          </Link>

          <Link to="/materiais">
            <button className="btn btn-secundario">Explorar Materiais</button>
          </Link>
        </div>
      </div>
    </div>
  );
}