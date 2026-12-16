import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Materiais() {
  const { materiais } = useApp();
  const [busca, setBusca] = useState('');
  const [disciplinaFiltro, setDisciplinaFiltro] = useState('Todas');

  const materiaisFiltrados = materiais.filter((item) => {
    const bateBusca = item.titulo.toLowerCase().includes(busca.toLowerCase());
    const bateDisciplina = disciplinaFiltro === 'Todas' || item.disciplina === disciplinaFiltro;
    return bateBusca && bateDisciplina;
  });

  return (
    <div className="container">
      <Link to="/">← Voltar ao início</Link>
      <h2 className="secao">Materiais Educacionais</h2>

      {/* Barra de Pesquisa e Filtro */}
      <div className="barra-filtros">
        <input
          type="text"
          className="input"
          style={{ flex: 2 }}
          placeholder="Pesquisar por título..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />

        <select
          className="input"
          style={{ flex: 1 }}
          value={disciplinaFiltro}
          onChange={(e) => setDisciplinaFiltro(e.target.value)}
        >
          <option value="Todas">Todas as Disciplinas</option>
          <option value="Matemática">Matemática</option>
          <option value="Português e Literatura">Português e Literatura</option>
          <option value="Física">Física</option>
          <option value="Química e Biologia">Química e Biologia</option>
          <option value="História e Geografia">História e Geografia</option>
        </select>
      </div>

      {/* Lista de Materiais */}
      <div className="grid-cards">
        {materiaisFiltrados.map((item) => (
          <div key={item.id} className="card">
            <h3>{item.titulo}</h3>
            <p style={{ color: 'var(--texto-suave)', marginBottom: '8px' }}>
              <strong>Disciplina:</strong> {item.disciplina} | <strong>Tipo:</strong> {item.categoria}
            </p>
            <p style={{ marginBottom: '16px' }}>
              <strong>Publicado por:</strong> {item.professor}
            </p>
            <button
              className="btn btn-primario"
              onClick={() => alert(`Simulando download de: ${item.arquivo}`)}
            >
              Baixar Material ({item.arquivo})
            </button>
          </div>
        ))}

        {materiaisFiltrados.length === 0 && (
          <div className="card">
            <p>Nenhum material encontrado.</p>
          </div>
        )}
      </div>
    </div>
  );
}