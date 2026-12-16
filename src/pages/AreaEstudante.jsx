import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const EXERCICIOS_MOCK = [
  {
    id: 1,
    disciplina: 'Matemática',
    enunciado: 'Qual o valor de x na equação 2x + 6 = 14?',
    gabarito: 'x = 4 (pois 2x = 8, logo x = 8/2 = 4).'
  }
];

export default function AreaEstudante() {
  const { usuario, duvidas, adicionarDuvida } = useApp();
  const [mostrarGabarito, setMostrarGabarito] = useState({});
  const [disciplina, setDisciplina] = useState('Matemática');
  const [pergunta, setPergunta] = useState('');

  function toggleGabarito(id) {
    setMostrarGabarito({ ...mostrarGabarito, [id]: !mostrarGabarito[id] });
  }

  function handleEnviarDuvida(e) {
    e.preventDefault();
    if (!pergunta.trim()) return;
    adicionarDuvida(disciplina, pergunta);
    setPergunta('');
  }

  return (
    <div className="container">
      <h2>Área do Estudante — Olá, {usuario?.nome || 'Visitante'}!</h2>
      <Link to="/materiais">Ir para Biblioteca de Materiais →</Link>

      {/* Seção de Exercícios */}
      <div className="secao">
        <h3>Exercícios de Fixação</h3>
        <div className="grid-cards">
          {EXERCICIOS_MOCK.map((ex) => (
            <div key={ex.id} className="card">
              <p style={{ marginBottom: '12px' }}>
                <strong>[{ex.disciplina}]</strong> {ex.enunciado}
              </p>
              <button
                className="btn btn-secundario"
                onClick={() => toggleGabarito(ex.id)}
              >
                {mostrarGabarito[ex.id] ? 'Ocultar Gabarito' : 'Ver Gabarito'}
              </button>

              {mostrarGabarito[ex.id] && (
                <p style={{ marginTop: '12px', color: 'var(--azul-principal)', fontWeight: 500 }}>
                  Gabarito: {ex.gabarito}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Seção de Dúvidas */}
      <div className="secao">
        <h3>Publicar uma Dúvida</h3>
        <form onSubmit={handleEnviarDuvida} className="card form-grupo">
          <select
            className="input"
            value={disciplina}
            onChange={(e) => setDisciplina(e.target.value)}
          >
            <option value="Matemática">Matemática</option>
            <option value="Português e Literatura">Português e Literatura</option>
            <option value="Física">Física</option>
          </select>

          <input
            type="text"
            className="input"
            placeholder="Escreva sua dúvida..."
            value={pergunta}
            onChange={(e) => setPergunta(e.target.value)}
          />

          <button type="submit" className="btn btn-primario">
            Enviar Dúvida
          </button>
        </form>

        <h3 className="secao">Dúvidas Recentes</h3>
        <div className="grid-cards">
          {duvidas.map((d) => (
            <div key={d.id} className="card">
              <p><strong>{d.aluno} ({d.disciplina}):</strong> {d.pergunta}</p>
              <p style={{ color: 'var(--texto-suave)', marginTop: '6px' }}>
                <em>Resposta:</em> {d.resposta || 'Aguardando resposta do professor...'}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}