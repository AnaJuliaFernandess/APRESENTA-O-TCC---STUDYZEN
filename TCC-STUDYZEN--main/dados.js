const flashcards = [
    { id: 1, titulo: "Algoritmo", frente: "O que é um algoritmo?", verso: "Sequência lógica e finita de passos para resolver um problema.", categoria: "Lógica" },
    { id: 2, titulo: "HTML", frente: "O que significa HTML?", verso: "HyperText Markup Language — estrutura as páginas web.", categoria: "Desenvolvimento Web" },
    { id: 3, titulo: "CSS", frente: "Para que serve o CSS?", verso: "Define o estilo visual de páginas HTML.", categoria: "Desenvolvimento Web" },
    { id: 4, titulo: "Banco de Dados", frente: "O que é SQL?", verso: "Linguagem usada para manipular e consultar dados em bancos relacionais.", categoria: "Banco de Dados" },
    { id: 5, titulo: "Hardware", frente: "Qual a função da CPU?", verso: "Executar instruções e processar dados.", categoria: "Hardware" },
    { id: 6, titulo: "Segurança", frente: "O que é firewall?", verso: "Sistema que protege a rede contra acessos não autorizados.", categoria: "Segurança" },
    { id: 7, titulo: "Git", frente: "O que é o Git?", verso: "Sistema de controle de versão distribuído para rastrear mudanças no código.", categoria: "Desenvolvimento" },
    { id: 8, titulo: "API", frente: "O que é uma API?", verso: "Interface que permite que aplicações se comuniquem entre si.", categoria: "Desenvolvimento" }
  ];
  
  const exercicios = [
    {
      categoria: "natureza",
      titulo: "Hardware e Redes",
      questoes: [
        {
          pergunta: "Qual é a função principal da placa-mãe?",
          opcoes: [
            "Conectar e permitir a comunicação entre todos os componentes do computador",
            "Gerar imagens na tela",
            "Armazenar dados de forma permanente",
            "Aumentar a velocidade do processador"
          ],
          correta: 0,
          explicacao: "A placa-mãe conecta CPU, memória, HD e demais componentes, permitindo sua comunicação."
        },
        {
          pergunta: "O que é o protocolo TCP/IP?",
          opcoes: [
            "Um programa antivírus",
            "Um conjunto de regras para comunicação entre dispositivos em rede",
            "Um tipo de hardware",
            "Um sistema operacional"
          ],
          correta: 1,
          explicacao: "TCP/IP define como os dados são enviados e recebidos na internet e redes locais."
        },
        {
          pergunta: "Qual dispositivo conecta redes diferentes?",
          opcoes: ["Switch", "Roteador", "Hub", "Firewall"],
          correta: 1,
          explicacao: "O roteador é responsável por conectar e gerenciar o tráfego entre redes distintas."
        },
        {
          pergunta: "Qual desses componentes é considerado um periférico de saída?",
          opcoes: ["Teclado", "Monitor", "Mouse", "Scanner"],
          correta: 1,
          explicacao: "O monitor exibe informações processadas, sendo um periférico de saída."
        }
      ]
    },
  
    {
      categoria: "humanas",
      titulo: "Empreendedorismo e Ética em TI",
      questoes: [
        {
          pergunta: "O que é a LGPD?",
          opcoes: [
            "Lei Geral de Proteção de Dados",
            "Linguagem Geral de Programação de Dados",
            "Licença Global de Programadores Digitais",
            "Lei de Governança Pública Digital"
          ],
          correta: 0,
          explicacao: "A LGPD regula o tratamento de dados pessoais, garantindo privacidade e segurança."
        },
        {
          pergunta: "Qual atitude é considerada ética em TI?",
          opcoes: [
            "Compartilhar dados de usuários sem permissão",
            "Usar softwares originais e respeitar licenças",
            "Invadir sistemas para testar segurança sem autorização",
            "Copiar códigos de outros sem citar fonte"
          ],
          correta: 1,
          explicacao: "A ética em TI inclui respeito a direitos autorais e uso legal de softwares."
        },
        {
          pergunta: "O que é empreendedorismo digital?",
          opcoes: [
            "Abertura de negócios físicos",
            "Uso da tecnologia para criar e gerir novos negócios online",
            "Trabalho voluntário em redes sociais",
            "Criação de softwares de código fechado"
          ],
          correta: 1,
          explicacao: "Empreender digitalmente envolve usar recursos tecnológicos para criar soluções online."
        }
      ]
    },
  
    {
      categoria: "exatas",
      titulo: "Lógica e Programação",
      questoes: [
        {
          pergunta: "Qual das opções representa uma estrutura condicional?",
          opcoes: ["if/else", "for", "while", "switch"],
          correta: 0,
          explicacao: "A estrutura if/else é usada para tomar decisões baseadas em condições lógicas."
        },
        {
          pergunta: "Em Python, o que o comando 'print()' faz?",
          opcoes: ["Repete código", "Mostra uma saída na tela", "Cria uma variável", "Lê um arquivo"],
          correta: 1,
          explicacao: "O comando print() exibe mensagens e resultados no terminal."
        },
        {
          pergunta: "O que é uma variável?",
          opcoes: [
            "Um tipo de função",
            "Um valor fixo",
            "Um espaço na memória que armazena dados",
            "Um comando de repetição"
          ],
          correta: 2,
          explicacao: "Variáveis guardam valores que podem ser alterados durante a execução do programa."
        },
        {
          pergunta: "Qual símbolo é usado para comentários em JavaScript?",
          opcoes: ["#", "//", "/*", "<!-- -->"],
          correta: 1,
          explicacao: "Em JavaScript, usa-se // para comentários de uma linha."
        }
      ]
    },

    {
      categoria: "linguagem",
      titulo: "Desenvolvimento Web",
      questoes: [
        {
          pergunta: "O que é o HTML responsável por fazer?",
          opcoes: [
            "Dar estilo ao site",
            "Executar scripts no servidor",
            "Definir a estrutura e conteúdo da página",
            "Gerenciar banco de dados"
          ],
          correta: 2,
          explicacao: "HTML é uma linguagem de marcação usada para estruturar conteúdo web."
        },
        {
          pergunta: "O que o CSS controla em uma página web?",
          opcoes: ["Conteúdo", "Lógica", "Estilo e layout", "Banco de dados"],
          correta: 2,
          explicacao: "CSS define cores, fontes e o layout visual das páginas web."
        },
        {
          pergunta: "Qual função o JavaScript desempenha no front-end?",
          opcoes: [
            "Manipular o comportamento dinâmico e interatividade do site",
            "Renderizar imagens",
            "Criar servidores",
            "Gerar planilhas"
          ],
          correta: 0,
          explicacao: "JavaScript adiciona interatividade e lógica ao lado do cliente (front-end)."
        },
        {
          pergunta: "O que é um framework?",
          opcoes: [
            "Um conjunto de ferramentas e padrões para agilizar o desenvolvimento",
            "Um antivírus para o site",
            "Um banco de dados online",
            "Um tipo de linguagem de marcação"
          ],
          correta: 0,
          explicacao: "Frameworks como React ou Angular facilitam a criação de aplicações web."
        }
      ]
    },
  
    {
      categoria: "vestibular",
      titulo: "Banco de Dados e SQL",
      questoes: [
        {
          pergunta: "Qual comando SQL é usado para inserir novos dados?",
          opcoes: ["SELECT", "INSERT", "UPDATE", "DELETE"],
          correta: 1,
          explicacao: "O comando INSERT adiciona novos registros em uma tabela."
        },
        {
          pergunta: "O que é uma chave primária (PRIMARY KEY)?",
          opcoes: [
            "Campo duplicado",
            "Campo único que identifica um registro",
            "Campo de texto obrigatório",
            "Um índice secundário"
          ],
          correta: 1,
          explicacao: "A PRIMARY KEY identifica de forma única cada linha da tabela."
        },
        {
          pergunta: "Qual comando altera dados existentes?",
          opcoes: ["UPDATE", "CREATE", "ALTER", "INSERT"],
          correta: 0,
          explicacao: "UPDATE modifica valores já cadastrados em uma tabela."
        },
        {
          pergunta: "O que é um SGBD?",
          opcoes: [
            "Sistema Gerenciador de Banco de Dados",
            "Sistema Global de Backup Digital",
            "Servidor Geral de Base de Dados",
            "Script de Gerenciamento Binário de Dados"
          ],
          correta: 0,
          explicacao: "Um SGBD gerencia a criação, manipulação e segurança dos dados em bancos relacionais."
        }
      ]
    },
  
    {
      categoria: "enem",
      titulo: "Sistemas e Segurança da Informação",
      questoes: [
        {
          pergunta: "O que é um sistema operacional?",
          opcoes: [
            "Programa que gerencia o hardware e o software",
            "Antivírus",
            "Aplicativo de edição",
            "Servidor de internet"
          ],
          correta: 0,
          explicacao: "O sistema operacional faz a comunicação entre o hardware e os programas do usuário."
        },
        {
          pergunta: "O que é phishing?",
          opcoes: [
            "Ataque que tenta enganar o usuário para roubar dados",
            "Ferramenta de criptografia",
            "Tipo de firewall",
            "Rede privada"
          ],
          correta: 0,
          explicacao: "Phishing é uma tentativa de obter informações pessoais através de falsas mensagens e sites."
        },
        {
          pergunta: "Qual dessas é uma boa prática de segurança digital?",
          opcoes: [
            "Usar senhas fracas",
            "Compartilhar logins com colegas",
            "Ativar autenticação em dois fatores",
            "Desligar o antivírus"
          ],
          correta: 2,
          explicacao: "A autenticação em dois fatores adiciona uma camada extra de proteção à conta."
        },
        {
          pergunta: "O que é backup?",
          opcoes: [
            "Cópia de segurança dos dados",
            "Instalação de programas",
            "Atualização do sistema",
            "Compactação de arquivos"
          ],
          correta: 0,
          explicacao: "Backup é a prática de salvar cópias de dados para evitar perdas."
        }
      ]
    }
  ];
  