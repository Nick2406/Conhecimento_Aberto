import { useState } from 'react';
import { Upload, Trash2, MessageSquare, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function AreaProfessor() {
  const { usuario, materiais, adicionarMaterial, removerMaterial, duvidas, responderDuvida } = useApp();

  const disciplinaProfessor = usuario?.disciplina || 'Matemática';

  const [titulo, setTitulo] = useState('');
  const [categoria, setCategoria] = useState('Apostila');
  const [nomeArquivo, setNomeArquivo] = useState('');
  const [respostasTemp, setRespostasTemp] = useState({});

  // Filtra apenas materiais e dúvidas da disciplina deste professor
  const meusMateriais = materiais.filter((m) => m.disciplina === disciplinaProfessor);
  const minhasDuvidas = duvidas.filter((d) => d.disciplina === disciplinaProfessor);

  function handlePublicar(e) {
    e.preventDefault();
    if (!titulo.trim()) return;

    adicionarMaterial({
      titulo,
      disciplina: disciplinaProfessor, // Sempre usa a disciplina do professor logado
      categoria,
      arquivo: nomeArquivo || 'material.pdf',
      professor: usuario?.nome || 'Professor'
    });

    setTitulo('');
    setNomeArquivo('');
  }

  function handleSalvarResposta(id) {
    const texto = respostasTemp[id];
    if (!texto || !texto.trim()) return;
    responderDuvida(id, texto);
    setRespostasTemp({ ...respostasTemp, [id]: '' });
  }

  return (
    <div className="container-largo">
      {/* Banner de Boas-vindas */}
      <div className="banner-topo">
        <h2>Área do Professor — Olá, {usuario?.nome || 'Docente'}!</h2>
        <p>
          Disciplina vinculada: <strong>{disciplinaProfessor}</strong>. Você gerencia apenas os materiais e dúvidas da sua área.
        </p>
      </div>

      <div className="dashboard-grid">
        {/* Coluna Esquerda: Publicar Novo Material */}
        <div className="card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Upload size={20} /> Publicar Novo Material
          </h3>

          <form onSubmit={handlePublicar} className="form-grupo" style={{ marginTop: '16px' }}>
            <input
              type="text"
              className="input"
              value={`Disciplina: ${disciplinaProfessor}`}
              disabled
              style={{ backgroundColor: 'var(--cinza-fundo)', color: 'var(--texto-suave)', fontWeight: 600 }}
            />

            <input
              type="text"
              className="input"
              placeholder="Título do material (ex: Lista de Funções)"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              required
            />

            <select className="input" value={categoria} onChange={(e) => setCategoria(e.target.value)}>
              <option value="Apostila">Apostila</option>
              <option value="Resumo">Resumo</option>
              <option value="Lista de Exercícios">Lista de Exercícios</option>
            </select>

            <div className="upload-box">
              <input
                type="file"
                onChange={(e) => setNomeArquivo(e.target.files[0]?.name || '')}
              />
              {nomeArquivo && (
                <p style={{ marginTop: '8px', fontSize: '0.85rem', color: 'var(--azul-principal)' }}>
                  Selecionado: {nomeArquivo}
                </p>
              )}
            </div>

            <button type="submit" className="btn btn-primario">
              Publicar Material
            </button>
          </form>
        </div>

        {/* Coluna Direita: Materiais e Dúvidas da disciplina */}
        <div className="grid-cards">
          {/* Materiais Publicados */}
          <div className="card">
            <h3>Materiais de {disciplinaProfessor} ({meusMateriais.length})</h3>

            {meusMateriais.length === 0 ? (
              <p style={{ color: 'var(--texto-suave)', marginTop: '8px' }}>
                Nenhum material publicado ainda para {disciplinaProfessor}.
              </p>
            ) : (
              meusMateriais.map((m) => (
                <div key={m.id} className="linha-lista">
                  <div>
                    <strong>{m.titulo}</strong>
                    <div style={{ display: 'flex', gap: '6px', marginTop: '4px' }}>
                      <span className="badge">{m.disciplina}</span>
                      <span className="badge">{m.categoria}</span>
                    </div>
                  </div>
                  <button
                    className="btn btn-perigo"
                    style={{ padding: '6px 10px' }}
                    onClick={() => removerMaterial(m.id)}
                    title="Excluir material"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Dúvidas dos Estudantes */}
          <div className="card">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MessageSquare size={20} /> Dúvidas de {disciplinaProfessor} ({minhasDuvidas.length})
            </h3>

            <div className="grid-cards" style={{ marginTop: '12px' }}>
              {minhasDuvidas.length === 0 ? (
                <p style={{ color: 'var(--texto-suave)' }}>
                  Nenhuma dúvida registrada para {disciplinaProfessor} até o momento.
                </p>
              ) : (
                minhasDuvidas.map((d) => (
                  <div key={d.id} className="subcard">
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <strong>{d.aluno} • {d.disciplina}</strong>
                      <span className={`badge ${d.resposta ? 'badge-respondida' : 'badge-pendente'}`}>
                        {d.resposta ? 'Respondida' : 'Pendente'}
                      </span>
                    </div>

                    <p style={{ marginBottom: '10px' }}>{d.pergunta}</p>

                    {d.resposta && (
                      <p style={{ color: 'var(--azul-principal)', fontSize: '0.92rem', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <CheckCircle size={15} /> {d.resposta}
                      </p>
                    )}

                    <div style={{ display: 'flex', gap: '8px' }}>
                      <input
                        type="text"
                        className="input"
                        placeholder="Escreva sua resposta..."
                        value={respostasTemp[d.id] || ''}
                        onChange={(e) => setRespostasTemp({ ...respostasTemp, [d.id]: e.target.value })}
                      />
                      <button
                        type="button"
                        className="btn btn-secundario"
                        onClick={() => handleSalvarResposta(d.id)}
                      >
                        Enviar
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}