import { Link } from 'react-router-dom';
import { BookOpen, GraduationCap, Users, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

const DISCIPLINAS = [
  'Matemática',
  'Português e Literatura',
  'Física',
  'Química e Biologia',
  'História e Geografia'
];

export default function Home() {
  const { usuario } = useApp();

  // Se o usuário já estiver logado, o botão principal leva direto para a área dele
  const rotaPrincipal = usuario
    ? usuario.perfil === 'professor'
      ? '/professor'
      : '/estudante'
    : '/login';

  return (
    <div className="container-largo">
      {/* Banner Principal (Hero) */}
      <section className="hero">
        <span className="hero-badge">ODS 4 • Educação de Qualidade</span>
        <h1>Conhecimento Aberto</h1>
        <p>
          Plataforma digital gratuita que conecta professores e estudantes para o
          compartilhamento organizado de apostilas, resumos, exercícios com gabarito e dúvidas.
        </p>

        <div className="acoes" style={{ justifyContent: 'center' }}>
          <Link to={rotaPrincipal} className="btn btn-claro">
            {usuario ? 'Ir para Minha Área' : 'Entrar / Cadastrar'}
            <ArrowRight size={16} />
          </Link>

          <Link to="/materiais" className="btn btn-outline-claro">
            Explorar Materiais
          </Link>
        </div>
      </section>

      {/* Pilares do MVP */}
      <section className="secao">
        <h2>Como a plataforma funciona</h2>
        <div className="grid-tres-colunas">
          <div className="card">
            <div className="icone-destaque">
              <BookOpen size={22} />
            </div>
            <h3>Materiais Organizados</h3>
            <p style={{ color: 'var(--texto-suave)' }}>
              Encontre apostilas, resumos e listas de exercícios organizados por disciplina e categoria, com pesquisa rápida.
            </p>
          </div>

          <div className="card">
            <div className="icone-destaque">
              <GraduationCap size={22} />
            </div>
            <h3>Área do Estudante</h3>
            <p style={{ color: 'var(--texto-suave)' }}>
              Pratique com exercícios acompanhados de gabarito e publique suas dúvidas diretamente para os professores.
            </p>
          </div>

          <div className="card">
            <div className="icone-destaque">
              <Users size={22} />
            </div>
            <h3>Área do Professor</h3>
            <p style={{ color: 'var(--texto-suave)' }}>
              Publique e gerencie materiais didáticos de forma simples e responda às perguntas enviadas pelos alunos.
            </p>
          </div>
        </div>
      </section>

      {/* Atalhos por Disciplina */}
      <section className="secao">
        <div className="card">
          <h3>Navegue por disciplina</h3>
          <p style={{ color: 'var(--texto-suave)' }}>
            Clique em uma área do conhecimento para ir direto aos materiais disponíveis:
          </p>

          <div className="disciplinas-lista">
            {DISCIPLINAS.map((disc) => (
              <Link
                key={disc}
                to="/materiais"
                state={{ disciplina: disc }}
                className="chip-disciplina"
              >
                {disc}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <footer className="rodape">
        Projeto Conhecimento Aberto • Plataforma educacional gratuita alinhada à ODS 4
      </footer>
    </div>
  );
}