// =============================================================
//  CONFIGURAÇÃO — edite só este arquivo
// =============================================================

// 1) Dados do seu projeto Firebase
//    (Console do Firebase > engrenagem > Configurações do projeto >
//     Seus apps > App da Web > "Configuração do SDK" > Config)
export const firebaseConfig = {
  apiKey: "AIzaSyA7Nq4JSvk2lcOS1JhCAKccAeTbhuvO_F0",
  authDomain: "depositos-oficina.firebaseapp.com",
  projectId: "depositos-oficina",
  storageBucket: "depositos-oficina.firebasestorage.app",
  messagingSenderId: "428852070555",
  appId: "1:428852070555:web:631bd52158302cb7bd1e3e"
};

// 2) Usuários que podem incluir, editar, excluir e importar.
//    Se mudar esta lista, mude também no arquivo firestore.rules.
export const USUARIOS = ['julio.seballo', 'gabriel.vaz', 'gustavo.ducci', 'matheus.resende'];

// Domínio usado só por dentro do sistema para montar o login
// (ex.: julio.seballo@localizador.app). Não precisa existir de verdade.
export const DOMINIO = 'localizador.app';

// 3) Depósitos (o "id" não deve mudar depois que tiver itens cadastrados)
export const DEPOSITOS = [
  { id: 'mec', nome: 'Depósito Mecânica' },
  { id: 'mot', nome: 'Depósito Motores' },
  { id: 'ele', nome: 'Depósito Elétrica' },
  { id: 'cor', nome: 'Depósito Correias' }
];

// 4) Linhas de produção sugeridas no campo "Linha" da retirada (opcional).
//    Ex.: export const LINHAS = ['Linha 1', 'Linha 2', 'Conversão 3'];
//    O campo também lembra as linhas já digitadas em cada aparelho.
export const LINHAS = [];
