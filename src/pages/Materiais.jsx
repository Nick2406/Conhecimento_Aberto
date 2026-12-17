import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, Download, FileText, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

const DISCIPLINAS = [
  'Matemática',
  'Português e Literatura',
  'Física',
  'Química e Biologia',
  'História e Geografia'
];

const CATEGORIAS = ['Apostila', 'Resumo', 'Lista de Exercícios'];

export default function Materiais() {
  const { materiais } = useApp();
  const location = useLocation();

  // Se o usuário veio clicando em uma disciplina na Home, já inicia filtrado nela
  const [busca, setBusca] = useState('');
  const [disciplinaFiltro, setDisciplinaFiltro] = useState(
    location.state?.disciplina || 'Todas'
  );
  const [categoriaFiltro, setCategoriaFiltro] = useState('Todas');
  const [avisoDownload, setAvisoDownload] = useState('');

  const materiaisFiltrados = materiais.filter((item) => {
    const termo = busca.toLowerCase();
    const bateBusca =
      item.titulo.toLowerCase().includes(termo) ||
      item.professor.toLowerCase().includes(termo);
    const bateDisciplina =
      disciplinaFiltro === 'Todas' || item.disciplina === disciplinaFiltro;
    const bateCategoria =
      categoriaFiltro === 'Todas' || item.categoria === categoriaFiltro;

    return bateBusca && bateDisciplina && bateCategoria;
  });

  const temFiltroAtivo =
    busca !== '' || disciplinaFiltro !== 'Todas' || categoriaFiltro !== 'Todas';

  function limparFiltros() {
    setBusca('');
    setDisciplinaFiltro('Todas');
    setCategoriaFiltro('Todas');
  }

  function handleDownload(arquivo) {
    setAvisoDownload(`Download iniciado (simulação): ${arquivo}`);
    setTimeout(() => setAvisoDownload(''), 3500);
  }

  return (
    <div className="container-largo">
      {/* Banner do Topo */}
      <div className="banner-topo">
        <h2>Biblioteca de Materiais Educacionais</h2>
        <p>Pesquise por assunto, filtre por disciplina ou categoria e baixe conteúdos gratuitamente.</p>
      </div>

      {/* Card de Pesquisa e Filtros */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div className="barra-filtros" style={{ margin: 0 }}>
          <div style={{ flex: 2, minWidth: '220px', position: 'relative' }}>
            <Search
              size={18}
              color="#64748b"
              style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              type="text"
              className="input"
              style={{ paddingLeft: '38px' }}
              placeholder="Pesquisar por título ou professor..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          </div>

          <select
            className="input"
            style={{ flex: 1, minWidth: '180px' }}
            value={disciplinaFiltro}
            onChange={(e) => setDisciplinaFiltro(e.target.value)}
          >
            <option value="Todas">Todas as Disciplinas</option>
            {DISCIPLINAS.map((disc) => (
              <option key={disc} value={disc}>
                {disc}
              </option>
            ))}
          </select>

          <select
            className="input"
            style={{ flex: 1, minWidth: '160px' }}
            value={categoriaFiltro}
            onChange={(e) => setCategoriaFiltro(e.target.value)}
          >
            <option value="Todas">Todas as Categorias</option>
            {CATEGORIAS.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '14px', flexWrap: 'wrap', gap: '8px' }}>
          <span style={{ color: 'var(--texto-suave)', fontSize: '0.9rem' }}>
            Exibindo <strong>{materiaisFiltrados.length}</strong> de {materiais.length} material(is)
          </span>

          {temFiltroAtivo && (
            <button
              type="button"
              onClick={limparFiltros}
              className="btn btn-secundario"
              style={{ padding: '6px 12px', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
            >
              <X size={14} /> Limpar filtros
            </button>
          )}
        </div>
      </div>

      {/* Aviso discreto de download */}
      {avisoDownload && (
        <div className="aviso-sucesso" style={{ marginBottom: '20px' }}>
          {avisoDownload}
        </div>
      )}

      {/* Grid de Materiais */}
      {materiaisFiltrados.length > 0 ? (
        <div className="grid-materiais">
          {materiaisFiltrados.map((item) => (
            <div key={item.id} className="card card-material">
              <div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
                  <span className="badge">{item.disciplina}</span>
                  <span className="badge" style={{ backgroundColor: '#f1f5f9', color: '#334155' }}>
                    {item.categoria}
                  </span>
                </div>

                <h3 style={{ marginBottom: '8px' }}>{item.titulo}</h3>

                <p style={{ color: 'var(--texto-suave)', fontSize: '0.92rem' }}>
                  Publicado por <strong>{item.professor}</strong>
                </p>
                <p style={{ color: 'var(--texto-suave)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px', marginTop: '6px' }}>
                  <FileText size={15} /> {item.arquivo}
                </p>
              </div>

              <button
                type="button"
                className="btn btn-primario"
                style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                onClick={() => handleDownload(item.arquivo)}
              >
                <Download size={16} /> Baixar Material
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '40px 20px' }}>
          <p style={{ color: 'var(--texto-suave)', marginBottom: '14px' }}>
            Nenhum material encontrado com os filtros selecionados.
          </p>
          {temFiltroAtivo && (
            <button type="button" onClick={limparFiltros} className="btn btn-secundario">
              Mostrar todos os materiais
            </button>
          )}
        </div>
      )}
    </div>
  );
}