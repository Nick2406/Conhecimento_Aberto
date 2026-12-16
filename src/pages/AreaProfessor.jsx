import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function AreaProfessor() {
  const { usuario, materiais, adicionarMaterial, removerMaterial, duvidas, responderDuvida } = useApp();
  const [titulo, setTitulo] = useState('');
  const [disciplina, setDisciplina] = useState('Matemática');
  const [categoria, setCategoria] = useState('Apostila');
  const [nomeArquivo, setNomeArquivo] = useState('');

  function handlePublicar(e) {
    e.preventDefault();
    if (!titulo.trim()) return;

    adicionarMaterial({
      titulo,
      disciplina,
      categoria,
      arquivo: nomeArquivo || 'material.pdf',
      professor: usuario?.nome || 'Professor'
    });

    setTitulo('');
    setNomeArquivo('');
    alert('Material publicado com sucesso!');
  }

  return (
    <div className="container">
      <h2>Área do Professor — Bem-vindo(a), {usuario?.nome || 'Docente'}!</h2>
      <Link to="/materiais">Ver como os alunos visualizam os materiais →</Link>

      {/* Formulário de Publicação */}
      <div className="secao">
        <h3>Publicar Novo Material</h3>
        <form onSubmit={handlePublicar} className="card form-grupo">
          <input
            type="text"
            className="input"
            placeholder="Título do material"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            required
          />
          <select className="input" value={disciplina} onChange={(e) => setDisciplina(e.target.value)}>
            <option value="Matemática">Matemática</option>
            <option value="Português e Literatura">Português e Literatura</option>
            <option value="Física">Física</option>
            <option value="Química e Biologia">Química e Biologia</option>
            <option value="História e Geografia">História e Geografia</option>
          </select>
          <select className="input" value={categoria} onChange={(e) => setCategoria(e.target.value)}>
            <option value="Apostila">Apostila</option>
            <option value="Resumo">Resumo</option>
            <option value="Lista de Exercícios">Lista de Exercícios</option>
          </select>
          <input
            type="file"
            className="input"
            onChange={(e) => setNomeArquivo(e.target.files[0]?.name || '')}
          />
          <button type="submit" className="btn btn-primario">
            Publicar Material
          </button>
        </form>
      </div>

      {/* Gerenciamento dos Materiais */}
      <div className="secao">
        <h3>Materiais Publicados</h3>
        <div className="card">
          {materiais.map((m) => (
            <div key={m.id} className="linha-lista">
              <span><strong>{m.titulo}</strong> ({m.disciplina})</span>
              <button
                className="btn btn-perigo"
                onClick={() => removerMaterial(m.id)}
              >
                Excluir
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Dúvidas dos Estudantes */}
      <div className="secao">
        <h3>Dúvidas dos Estudantes</h3>
        <div className="grid-cards">
          {duvidas.map((d) => (
            <div key={d.id} className="card">
              <p style={{ marginBottom: '10px' }}>
                <strong>{d.aluno} ({d.disciplina}):</strong> {d.pergunta}
              </p>
              <button
                className="btn btn-secundario"
                onClick={() => {
                  const resp = prompt('Digite a resposta para o aluno:');
                  if (resp) responderDuvida(d.id, resp);
                }}
              >
                {d.resposta ? 'Editar Resposta' : 'Responder Dúvida'}
              </button>
              {d.resposta && (
                <p style={{ color: 'var(--azul-principal)', marginTop: '10px' }}>
                  <strong>Sua resposta:</strong> {d.resposta}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}