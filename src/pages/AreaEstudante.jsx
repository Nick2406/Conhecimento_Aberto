import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  ClipboardList,
  MessageSquare,
  CheckCircle,
  Eye,
  EyeOff,
  Send,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const DISCIPLINAS = [
  'Matemática',
  'Português e Literatura',
  'Física',
  'Química e Biologia',
  'História e Geografia'
];

const EXERCICIOS_MOCK = [
  {
    id: 1,
    disciplina: 'Matemática',
    titulo: 'Equação do 1º grau',
    enunciado: 'Qual o valor de x na equação 2x + 6 = 14?',
    gabarito: 'x = 4 (pois 2x = 14 - 6 → 2x = 8 → x = 4).'
  },
  {
    id: 2,
    disciplina: 'Português e Literatura',
    titulo: 'Interpretação e sentido',
    enunciado: 'Em "Choveu muito, porém fomos ao museu", qual o valor semântico da conjunção "porém"?',
    gabarito: 'Oposição (adversativa), pois apresenta uma ideia contrária à expectativa inicial.'
  },
  {
    id: 3,
    disciplina: 'Física',
    titulo: 'Velocidade média',
    enunciado: 'Um ônibus percorre 120 km em 2 horas. Qual foi sua velocidade média?',
    gabarito: '60 km/h (v = Δs / Δt → 120 / 2 = 60 km/h).'
  }
];

export default function AreaEstudante() {
  const { usuario, materiais, duvidas, adicionarDuvida } = useApp();

  const [mostrarGabarito, setMostrarGabarito] = useState({});
  const [filtroExercicio, setFiltroExercicio] = useState('Todas');
  const [disciplina, setDisciplina] = useState('Matemática');
  const [pergunta, setPergunta] = useState('');
  const [avisoDuvida, setAvisoDuvida] = useState(false);

  // Alterna apenas o gabarito do exercício clicado
  function toggleGabarito(id) {
    setMostrarGabarito((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  }

  function handleEnviarDuvida(e) {
    e.preventDefault();
    if (!pergunta.trim()) return;

    adicionarDuvida(disciplina, pergunta.trim());
    setPergunta('');
    setAvisoDuvida(true);
    setTimeout(() => setAvisoDuvida(false), 3000);
  }

  const exerciciosFiltrados = EXERCICIOS_MOCK.filter(
    (ex) => filtroExercicio === 'Todas' || ex.disciplina === filtroExercicio
  );

  // Cria uma cópia da lista com [...] antes de inverter, para não alterar o estado original
  const materiaisRecentes = [...materiais].slice(-3).reverse();

  return (
    <div className="container-largo">
      {/* Banner de Boas-vindas */}
      <div className="banner-topo">
        <div className="banner-topo-conteudo">
          <div>
            <h2>Área do Estudante — Olá, {usuario?.nome || 'Visitante'}!</h2>
            <p>Acesse os materiais mais recentes, pratique exercícios com gabarito e tire suas dúvidas.</p>
          </div>
          <Link to="/materiais" className="btn btn-claro">
            Explorar Biblioteca <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Coluna Esquerda: Enviar Dúvida + Materiais Recentes */}
        <div className="grid-cards">
          {/* Card: Publicar uma Dúvida */}
          <div className="card">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Send size={20} /> Publicar uma Dúvida
            </h3>

            <form onSubmit={handleEnviarDuvida} className="form-grupo" style={{ marginTop: '16px' }}>
              <select
                className="input"
                value={disciplina}
                onChange={(e) => setDisciplina(e.target.value)}
              >
                {DISCIPLINAS.map((disc) => (
                  <option key={disc} value={disc}>
                    {disc}
                  </option>
                ))}
              </select>

              <textarea
                className="input textarea"
                placeholder="Descreva sua dúvida sobre a matéria ou exercício..."
                value={pergunta}
                onChange={(e) => setPergunta(e.target.value)}
                required
              />

              <button type="submit" className="btn btn-primario" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <Send size={16} /> Enviar Dúvida
              </button>

              {avisoDuvida && (
                <div className="aviso-sucesso">
                  Dúvida enviada! Ela já está visível para os professores.
                </div>
              )}
            </form>
          </div>

          {/* Card: Materiais Recentes */}
          <div className="card">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BookOpen size={20} /> Materiais Recentes
            </h3>

            {materiaisRecentes.length === 0 ? (
              <p style={{ color: 'var(--texto-suave)', marginTop: '8px' }}>
                Nenhum material disponível no momento.
              </p>
            ) : (
              materiaisRecentes.map((m) => (
                <div key={m.id} className="linha-lista">
                  <div>
                    <strong>{m.titulo}</strong>
                    <div style={{ display: 'flex', gap: '6px', marginTop: '4px', flexWrap: 'wrap' }}>
                      <span className="badge">{m.disciplina}</span>
                      <span className="badge">{m.categoria}</span>
                    </div>
                  </div>
                </div>
              ))
            )}

            <div style={{ marginTop: '16px' }}>
              <Link to="/materiais" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                Ver todos os materiais <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>

        {/* Coluna Direita: Exercícios com Gabarito + Dúvidas Recentes */}
        <div className="grid-cards">
          {/* Card: Exercícios de Fixação */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '12px' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 0 }}>
                <ClipboardList size={20} /> Exercícios de Fixação
              </h3>

              <select
                className="input"
                style={{ width: 'auto', minWidth: '180px' }}
                value={filtroExercicio}
                onChange={(e) => setFiltroExercicio(e.target.value)}
              >
                <option value="Todas">Todas as Disciplinas</option>
                {DISCIPLINAS.map((disc) => (
                  <option key={disc} value={disc}>
                    {disc}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid-cards">
              {exerciciosFiltrados.map((ex) => (
                <div key={ex.id} className="subcard">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
                    <strong>{ex.titulo}</strong>
                    <span className="badge">{ex.disciplina}</span>
                  </div>

                  <p style={{ marginBottom: '12px', color: 'var(--texto-escuro)' }}>
                    {ex.enunciado}
                  </p>

                  <button
                    type="button"
                    className="btn btn-secundario"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '8px 14px' }}
                    onClick={() => toggleGabarito(ex.id)}
                  >
                    {mostrarGabarito[ex.id] ? (
                      <>
                        <EyeOff size={16} /> Ocultar Gabarito
                      </>
                    ) : (
                      <>
                        <Eye size={16} /> Ver Gabarito
                      </>
                    )}
                  </button>

                  {mostrarGabarito[ex.id] && (
                    <div className="box-gabarito">
                      <strong>Gabarito:</strong> {ex.gabarito}
                    </div>
                  )}
                </div>
              ))}

              {exerciciosFiltrados.length === 0 && (
                <p style={{ color: 'var(--texto-suave)' }}>
                  Ainda não há exercícios cadastrados para essa disciplina.
                </p>
              )}
            </div>
          </div>

          {/* Card: Dúvidas Recentes */}
          <div className="card">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MessageSquare size={20} /> Dúvidas Recentes ({duvidas.length})
            </h3>

            <div className="grid-cards" style={{ marginTop: '12px' }}>
              {duvidas.map((d) => (
                <div key={d.id} className="subcard">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
                    <strong>{d.aluno} • {d.disciplina}</strong>
                    <span className={`badge ${d.resposta ? 'badge-respondida' : 'badge-pendente'}`}>
                      {d.resposta ? 'Respondida' : 'Pendente'}
                    </span>
                  </div>

                  <p style={{ marginBottom: d.resposta ? '10px' : '4px' }}>{d.pergunta}</p>

                  {d.resposta ? (
                    <p style={{ color: 'var(--azul-principal)', fontSize: '0.92rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <CheckCircle size={15} /> {d.resposta}
                    </p>
                  ) : (
                    <p style={{ color: 'var(--texto-suave)', fontSize: '0.88rem', fontStyle: 'italic' }}>
                      Aguardando resposta do professor...
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}