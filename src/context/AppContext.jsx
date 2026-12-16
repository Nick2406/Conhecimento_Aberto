import { createContext, useState, useContext } from 'react';

const AppContext = createContext();

const MATERIAIS_INICIAIS = [
  {
    id: 1,
    titulo: 'Apostila de Equações do 2º Grau',
    disciplina: 'Matemática',
    categoria: 'Apostila',
    arquivo: 'equacoes_2_grau.pdf',
    professor: 'Prof. Carlos'
  },
  {
    id: 2,
    titulo: 'Resumo de Interpretação de Texto',
    disciplina: 'Português e Literatura',
    categoria: 'Resumo',
    arquivo: 'interpretacao_texto.pdf',
    professor: 'Profa. Ana'
  }
];

export function AppProvider({ children }) {
  // useState cria uma "memória" que, quando muda, atualiza a tela automaticamente
  const [usuario, setUsuario] = useState(null);
  const [materiais, setMateriais] = useState(MATERIAIS_INICIAIS);
  const [duvidas, setDuvidas] = useState([
    { id: 1, aluno: 'Lucas', disciplina: 'Matemática', pergunta: 'Como calcular o delta?', resposta: '' }
  ]);

  function login(nome, perfil) {
    setUsuario({ nome, perfil }); // perfil será 'estudante' ou 'professor'
  }

  function logout() {
    setUsuario(null);
  }

  function adicionarMaterial(novoMaterial) {
    // O operador "..." (spread) copia a lista antiga e adiciona o novo item no final
    setMateriais([...materiais, { ...novoMaterial, id: Date.now() }]);
  }

  function removerMaterial(id) {
    // .filter() cria uma nova lista mantendo apenas os itens com id diferente do excluído
    setMateriais(materiais.filter((item) => item.id !== id));
  }

  function adicionarDuvida(disciplina, pergunta) {
    const nova = {
      id: Date.now(),
      aluno: usuario?.nome || 'Estudante',
      disciplina,
      pergunta,
      resposta: ''
    };
    setDuvidas([...duvidas, nova]);
  }

  function responderDuvida(id, resposta) {
    setDuvidas(
      duvidas.map((d) => (d.id === id ? { ...d, resposta } : d))
    );
  }

  return (
    <AppContext.Provider
      value={{
        usuario, login, logout,
        materiais, adicionarMaterial, removerMaterial,
        duvidas, adicionarDuvida, responderDuvida
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// Hook personalizado para facilitar o uso nas páginas
// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  return useContext(AppContext);
}