import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Auth.css'; // Importa o CSS específico desta tela

export default function Auth() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [perfil, setPerfil] = useState('estudante');
  const { login } = useApp();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!nome.trim()) return alert('Digite seu nome!');

    login(nome, perfil);
    navigate(perfil === 'professor' ? '/professor' : '/estudante');
  }

  return (
    <div className="auth-pagina">
      <div className="card auth-card">
        <h2>Conhecimento Aberto</h2>
        <p style={{ color: 'var(--texto-suave)' }}>
          Acesse sua conta para continuar
        </p>

        {/* Abas de Perfil */}
        <div className="auth-abas">
          <button
            type="button"
            className={`auth-aba ${perfil === 'estudante' ? 'ativa' : ''}`}
            onClick={() => setPerfil('estudante')}
          >
            Estudante
          </button>
          <button
            type="button"
            className={`auth-aba ${perfil === 'professor' ? 'ativa' : ''}`}
            onClick={() => setPerfil('professor')}
          >
            Professor
          </button>
        </div>

        {/* Formulário */}
        <form onSubmit={handleSubmit} className="form-grupo">
          <input
            type="text"
            className="input"
            placeholder="Seu nome completo"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
          <input
            type="email"
            className="input"
            placeholder="Seu e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            className="input"
            placeholder="Sua senha"
            required
          />

          <button type="submit" className="btn btn-primario">
            Entrar como {perfil === 'estudante' ? 'Estudante' : 'Professor'}
          </button>
        </form>

        <div style={{ marginTop: '16px' }}>
          <Link to="/">← Voltar para a página inicial</Link>
        </div>
      </div>
    </div>
  );
}