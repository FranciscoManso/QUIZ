export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  category: 'logical' | 'mathematical' | 'verbal' | 'pattern';
}

export const questions: Question[] = [
  {
    id: 1,
    question: "Qual número completa a sequência: 2, 4, 8, 16, ?",
    options: ["24", "28", "32", "36"],
    correctAnswer: 2,
    category: 'pattern'
  },
  {
    id: 2,
    question: "Se todos os Bloops são Razzies e todos os Razzies são Lazzies, então todos os Bloops são necessariamente Lazzies?",
    options: ["Sim", "Não", "Impossível determinar", "Às vezes"],
    correctAnswer: 0,
    category: 'logical'
  },
  {
    id: 3,
    question: "Qual é o próximo número na sequência: 1, 1, 2, 3, 5, 8, ?",
    options: ["11", "12", "13", "14"],
    correctAnswer: 2,
    category: 'mathematical'
  },
  {
    id: 4,
    question: "CASA está para ACAS como LOBO está para:",
    options: ["OBLO", "BOLO", "LOOB", "OLOB"],
    correctAnswer: 0,
    category: 'verbal'
  },
  {
    id: 5,
    question: "Qual número é diferente dos outros?",
    options: ["9", "15", "21", "24"],
    correctAnswer: 3,
    category: 'mathematical'
  },
  {
    id: 6,
    question: "Complete: Livro está para Ler como Garfo está para:",
    options: ["Cozinhar", "Comer", "Cortar", "Mesa"],
    correctAnswer: 1,
    category: 'verbal'
  },
  {
    id: 7,
    question: "Se 5 máquinas levam 5 minutos para fazer 5 produtos, quanto tempo 100 máquinas levam para fazer 100 produtos?",
    options: ["5 minutos", "20 minutos", "100 minutos", "500 minutos"],
    correctAnswer: 0,
    category: 'logical'
  },
  {
    id: 8,
    question: "Qual letra vem a seguir: A, E, I, M, ?",
    options: ["O", "P", "Q", "R"],
    correctAnswer: 2,
    category: 'pattern'
  },
  {
    id: 9,
    question: "72 ÷ 8 + 5 × 3 = ?",
    options: ["24", "27", "30", "33"],
    correctAnswer: 0,
    category: 'mathematical'
  },
  {
    id: 10,
    question: "Qual palavra não pertence ao grupo?",
    options: ["Laranja", "Banana", "Maçã", "Batata"],
    correctAnswer: 3,
    category: 'verbal'
  },
  {
    id: 11,
    question: "3, 6, 12, 24, ?",
    options: ["36", "42", "48", "54"],
    correctAnswer: 2,
    category: 'pattern'
  },
  {
    id: 12,
    question: "Maria tem 3 irmãs. Cada irmã tem 1 irmão. Quantos filhos os pais de Maria têm?",
    options: ["4", "5", "6", "7"],
    correctAnswer: 1,
    category: 'logical'
  },
  {
    id: 13,
    question: "Qual é o antônimo de EXPANDIR?",
    options: ["Aumentar", "Contrair", "Explodir", "Estender"],
    correctAnswer: 1,
    category: 'verbal'
  },
  {
    id: 14,
    question: "100, 95, 85, 70, ?",
    options: ["50", "55", "60", "65"],
    correctAnswer: 0,
    category: 'pattern'
  },
  {
    id: 15,
    question: "Se A = 1, B = 2, C = 3... Quanto vale a palavra CAT?",
    options: ["24", "27", "30", "33"],
    correctAnswer: 0,
    category: 'mathematical'
  },
  {
    id: 16,
    question: "O que vem a seguir: JFM, AMJ, JAS, ?",
    options: ["OND", "SON", "NDJ", "DJF"],
    correctAnswer: 0,
    category: 'pattern'
  },
  {
    id: 17,
    question: "Se 2 é para 4 como 3 é para 9, então 4 é para:",
    options: ["8", "12", "16", "20"],
    correctAnswer: 2,
    category: 'logical'
  },
  {
    id: 18,
    question: "Qual número completa: 7, 14, 28, 56, ?",
    options: ["84", "96", "112", "128"],
    correctAnswer: 2,
    category: 'mathematical'
  },
  {
    id: 19,
    question: "OTIMISTA está para PESSIMISTA como GENEROSO está para:",
    options: ["Gentil", "Amável", "Egoísta", "Rico"],
    correctAnswer: 2,
    category: 'verbal'
  },
  {
    id: 20,
    question: "1, 4, 9, 16, 25, ?",
    options: ["30", "32", "36", "40"],
    correctAnswer: 2,
    category: 'pattern'
  },
  {
    id: 21,
    question: "Um trem de 100 metros viajando a 50 km/h leva quanto tempo para passar completamente por um túnel de 100 metros?",
    options: ["7.2 segundos", "14.4 segundos", "21.6 segundos", "28.8 segundos"],
    correctAnswer: 1,
    category: 'logical'
  },
  {
    id: 22,
    question: "Qual letra é diferente: A, E, I, F, O, U?",
    options: ["A", "E", "F", "O"],
    correctAnswer: 2,
    category: 'verbal'
  },
  {
    id: 23,
    question: "144, 121, 100, 81, ?",
    options: ["64", "70", "72", "75"],
    correctAnswer: 0,
    category: 'pattern'
  },
  {
    id: 24,
    question: "Se 3x + 7 = 22, qual é o valor de x?",
    options: ["3", "4", "5", "6"],
    correctAnswer: 2,
    category: 'mathematical'
  },
  {
    id: 25,
    question: "RÁPIDO está para DEVAGAR como ALTO está para:",
    options: ["Baixo", "Curto", "Pequeno", "Fino"],
    correctAnswer: 0,
    category: 'verbal'
  },
  {
    id: 26,
    question: "2, 3, 5, 7, 11, ?",
    options: ["13", "15", "17", "19"],
    correctAnswer: 0,
    category: 'pattern'
  },
  {
    id: 27,
    question: "Um relógio demora 5 segundos para dar 5 badaladas. Quanto tempo demora para dar 10 badaladas?",
    options: ["10 segundos", "11.25 segundos", "12.5 segundos", "15 segundos"],
    correctAnswer: 1,
    category: 'logical'
  },
  {
    id: 28,
    question: "25% de 80 é igual a:",
    options: ["15", "20", "25", "30"],
    correctAnswer: 1,
    category: 'mathematical'
  },
  {
    id: 29,
    question: "Qual palavra completa a analogia: DIA:NOITE::VERÃO:?",
    options: ["Outono", "Inverno", "Primavera", "Estação"],
    correctAnswer: 1,
    category: 'verbal'
  },
  {
    id: 30,
    question: "8, 27, 64, 125, ?",
    options: ["186", "196", "206", "216"],
    correctAnswer: 3,
    category: 'pattern'
  },
  {
    id: 31,
    question: "Se todos os A são B e alguns B são C, então:",
    options: ["Todos os A são C", "Alguns A são C", "Nenhum A é C", "Impossível determinar"],
    correctAnswer: 3,
    category: 'logical'
  },
  {
    id: 32,
    question: "Qual é a raiz quadrada de 169?",
    options: ["11", "12", "13", "14"],
    correctAnswer: 2,
    category: 'mathematical'
  },
  {
    id: 33,
    question: "MÉDICO está para HOSPITAL como PROFESSOR está para:",
    options: ["Livro", "Escola", "Aluno", "Ensinar"],
    correctAnswer: 1,
    category: 'verbal'
  },
  {
    id: 34,
    question: "Z, Y, X, W, V, ?",
    options: ["T", "U", "S", "R"],
    correctAnswer: 1,
    category: 'pattern'
  },
  {
    id: 35,
    question: "Você tem 12 meias pretas e 12 meias brancas numa gaveta escura. Quantas meias você precisa tirar para garantir um par da mesma cor?",
    options: ["2", "3", "4", "13"],
    correctAnswer: 1,
    category: 'logical'
  },
  {
    id: 36,
    question: "Se 20% de um número é 40, qual é o número?",
    options: ["100", "150", "200", "250"],
    correctAnswer: 2,
    category: 'mathematical'
  },
  {
    id: 37,
    question: "Qual palavra está mais relacionada com OCEANO?",
    options: ["Peixe", "Profundo", "Azul", "Água"],
    correctAnswer: 3,
    category: 'verbal'
  },
  {
    id: 38,
    question: "5, 10, 20, 40, 80, ?",
    options: ["120", "140", "160", "180"],
    correctAnswer: 2,
    category: 'pattern'
  },
  {
    id: 39,
    question: "Três gatos comem três ratos em três minutos. Quantos gatos são necessários para comer 100 ratos em 100 minutos?",
    options: ["3", "33", "100", "300"],
    correctAnswer: 0,
    category: 'logical'
  },
  {
    id: 40,
    question: "Qual é o resultado de 15 × 12 ÷ 3 + 8?",
    options: ["60", "68", "72", "80"],
    correctAnswer: 1,
    category: 'mathematical'
  }
];
