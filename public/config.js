// =============================================================
//  CONFIGURAÇÃO — edite só este arquivo
// =============================================================

// 1) Dados do seu projeto Firebase
//    (Console do Firebase > engrenagem > Configurações do projeto >
//     Seus apps > App da Web > "Configuração do SDK" > Config)
export const firebaseConfig = {
  apiKey: "COLE_AQUI",
  authDomain: "SEU-PROJETO.firebaseapp.com",
  projectId: "SEU-PROJETO",
  storageBucket: "SEU-PROJETO.appspot.com",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:0000000000000000"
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
