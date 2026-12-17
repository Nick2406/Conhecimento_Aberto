import { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { GraduationCap } from 'lucide-react';
import { BookOpen } from 'lucide-react';
import './Auth.css';

const DISCIPLINAS = [
  'Matemática',
  'Português e Literatura',
  'Física',
  'Química e Biologia',
  'História e Geografia'
];

export default function Auth() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [perfil, setPerfil] = useState('estudante');
  const [disciplina, setDisciplina] = useState('Matemática');

  const { login } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const aviso = location.state?.aviso;

  function handleSubmit(e) {
    e.preventDefault();
    if (!nome.trim()) return alert('Digite seu nome!');

    login(nome, perfil, perfil === 'professor' ? disciplina : null);
    navigate(perfil === 'professor' ? '/professor' : '/estudante');
  }

  return (
    <div className="auth-pagina">
      <div className="card auth-card">
        <div className="auth-icone">
          {perfil === 'estudante' ? <GraduationCap size="{36}"/> : <BookOpen size="{36}"/>}
        </div>
        <h2>Conhecimento Aberto</h2>
        <p style={{ color: 'var(--texto-suave)' }}>
          Acesse sua conta para continuar
        </p>

        {aviso && (
          <p style={{ backgroundColor: '#fef3c7', color: '#b45309', padding: '8px 12px', borderRadius: '8px', fontSize: '0.9rem', marginTop: '12px' }}>
            {aviso}
          </p>
        )}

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

          {/* Campo exclusivo para professores */}
          {perfil === 'professor' && (
            <select
              className="input"
              value={disciplina}
              onChange={(e) => setDisciplina(e.target.value)}
            >
              {DISCIPLINAS.map((disc) => (
                <option key={disc} value={disc}>
                  Disciplina: {disc}
                </option>
              ))}
            </select>
          )}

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