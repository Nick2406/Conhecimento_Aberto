import { createContext, useState, useContext, useEffect } from 'react';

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

const DUVIDAS_INICIAIS = [
  {
    id: 1,
    aluno: 'Lucas',
    disciplina: 'Matemática',
    pergunta: 'Como resolver equações do 2º grau?',
    resposta: ''
  }
];

// Chaves usadas no localStorage (o prefixo "ca_" evita conflito com outros projetos)
const CHAVE_USUARIO = 'ca_usuario';
const CHAVE_MATERIAIS = 'ca_materiais';
const CHAVE_DUVIDAS = 'ca_duvidas';

// Lê do localStorage e converte de texto (JSON) de volta para objeto/array
function carregarDados(chave, valorPadrao) {
  try {
    const salvo = localStorage.getItem(chave);
    return salvo !== null ? JSON.parse(salvo) : valorPadrao;
  } catch {
    return valorPadrao;
  }
}

// Converte para texto (JSON) e salva no localStorage (ou apaga se for null)
function salvarDados(chave, valor) {
  try {
    if (valor === null) {
      localStorage.removeItem(chave);
    } else {
      localStorage.setItem(chave, JSON.stringify(valor));
    }
  } catch {
    // Evita quebra caso o navegador bloqueie o armazenamento local
  }
}

export function AppProvider({ children }) {
  // Passar uma função () => ... faz a leitura rodar apenas uma vez, ao abrir o app
  const [usuario, setUsuario] = useState(() => carregarDados(CHAVE_USUARIO, null));
  const [materiais, setMateriais] = useState(() => carregarDados(CHAVE_MATERIAIS, MATERIAIS_INICIAIS));
  const [duvidas, setDuvidas] = useState(() => carregarDados(CHAVE_DUVIDAS, DUVIDAS_INICIAIS));

  // Sempre que um estado muda, o useEffect atualiza o localStorage automaticamente
  useEffect(() => {
    salvarDados(CHAVE_USUARIO, usuario);
  }, [usuario]);

  useEffect(() => {
    salvarDados(CHAVE_MATERIAIS, materiais);
  }, [materiais]);

  useEffect(() => {
    salvarDados(CHAVE_DUVIDAS, duvidas);
  }, [duvidas]);

  function login(nome, perfil, disciplina = null) {
    setUsuario({
      nome,
      perfil,
      disciplina: perfil === 'professor' ? disciplina : null
    });
  }

  function logout() {
    setUsuario(null);
  }

  function adicionarMaterial(novoMaterial) {
    setMateriais((prev) => [...prev, { ...novoMaterial, id: Date.now() }]);
  }

  function removerMaterial(id) {
    setMateriais((prev) =>
      prev.filter((item) => {
        // Só permite excluir se for o id clicado E pertencer à disciplina do professor logado
        const ehAlvo = item.id === id;
        const mesmaDisciplina = item.disciplina === usuario?.disciplina;
        return !(ehAlvo && mesmaDisciplina);
      })
    );
  }

  function adicionarDuvida(disciplina, pergunta) {
    const nova = {
      id: Date.now(),
      aluno: usuario?.nome || 'Estudante',
      disciplina,
      pergunta,
      resposta: ''
    };
    setDuvidas((prev) => [...prev, nova]);
  }

  function responderDuvida(id, resposta) {
    setDuvidas((prev) =>
      prev.map((d) => (d.id === id ? { ...d, resposta } : d))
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

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  return useContext(AppContext);
}