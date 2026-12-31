        const quadro_figma = {
            hook0:  [15, 90, 050], // vazio
            hook1:  [50, 90, 300], // DadosIA --> analise de dados
            hook2:  [38, 90, 290], // DadosIA --> machine learning
            hook3:  [70, 90, 090], // DadosIA --> automação
            hook4:  [53, 83, 200], // IoT      --> internet das coisas
            hook5:  [50, 83, 200], // IoT      --> Hardware e eletronica
            hook6:  [70, 83, 250], // DevOps   --> containers
            hook7:  [74, 83, 300], // Dev      --> backend
            hook8:  [72, 83, 190], // Dev      --> frontend
            hook9:  [22, 83, 280], // Fund     --> arquitetura de software
            hook10: [90, 83, 090], // Fund     --> linguagens
            hook11: [25, 83, 200], // Dev      --> Banco de dados
            hook12: [31, 83, 250], // Fund     --> logica e estrutura de dados
            hook13: [80, 83, 100], // Skils    --> skills
            hook14: [25, 83, 280], // Monólito --> Monólito
            hook15: [60, 83, 090], // Seguranca --> fund
            hook16: [25, 83, 250], // Dev      --> Mobile
            hook17: [60, 83, 090], // Skils    --> ingles
            hook18: [22, 83, 280], // DevOps   --> ci/cd
            hook19: [20, 83, 090], // DevOps   --> nuvem (cloadcomputing)
            hook20: [15, 83, 280], // DevOps   --> nuvem IaC
            hook21: [30, 83, 200], // DevOps   --> SRE (monitoramento e observabilidade)
            hook22: [00, 00, 000]  // Eletronic--> Maker
        };

        const HOOK_NAMES = {
            hook0: "Outros",
            hook1: "Análise de Dados",
            hook2: "Machine Learning",
            hook3: "Automação",
            hook4: "Internet das Coisas",
            hook5: "Hardware e Eletrônica",
            hook6: "Containers",
            hook7: "Backend",
            hook8: "Frontend",
            hook9: "Arquitetura de Software",
            hook10: "Linguagens",
            hook11: "Banco de Dados",
            hook12: "Lógica e Estrutura de Dados",
            hook13: "Skills Gerais",
            hook14: "Monólito",
            hook15: "Segurança",
            hook16: "Mobile",
            hook17: "Inglês",
            hook18: "CI/CD",
            hook19: "Nuvem",
            hook20: "Infra como Código",
            hook21: "SRE",
            hook22: "Maker & Eletrônica"
        };

        // Use const para valores que não mudam
        const hookfigma = {
            hook0: "path_00000000000000000000000000000000000000000000000000", // vazio
            hook1: "path_M158089334333H157941L158369322696H158514L158941334", // DadosIA --> Analise de Visualização dados
            hook2: "path_M158041530596H15821L158605540255H158619L1590145305", // DadosIA --> Machine learning
            hook3: "path_M15808970259H157941L158369690954H158514L1589417025", // DadosIA --> automação
            hook4: "path_M167152942971V954608H167011V942971H167152ZM1675519", // IoT      --> internet das coisas
            hook5: "path_M16701111347V112306H167152V112824H167773V112306H16", // IoT      --> Hardware e eletronica
            hook6: "path_M153016141437H152875C15286714139615285214136115283", // DevOps   --> containers
            hook7: "path_M600229172577V171413H604297C6051081714136057771714", // Dev      --> backend
            hook8: "path_M60022915502V153857H607206V153982H601638V154375H60", // Dev      --> frontend
            hook9: "path_M351198100091H336425L379152989271H393698L436425100", // Fund     --> arquitetura de software
            hook10: "path_M346425865462V853826H360516V864212H414607V865462H3",// Fund     --> linguagens
            hook11: "path_M203122154457V153293H20719C20800115329320867153307",// Dev      --> Banco de dados
            hook12: "path_M346425112476V111313H360516V112351H414607V112476H3",// Fund     --> logica e estrutura de dados
            hook13: "path_M114928664182C114859663606114583663159114098662841",// Skils    --> skils
            hook14: "path_M203122165293H204804L208759166259H208895L212849165",// Monolíto --> Monolíto
            hook15: "path_M345495369923V358287H352472V359537H346904V363469H3",// Seguranca --> fund (texto dentro do bloco #FFA726)
            hook16: "path_M203122177093H204804L208759178059H208895L212849177",// Dev      --> Mobile
            hook17: "path_M109973547194V55883H108564V547194H109973ZM11395755",// Skils    --> ingles
            hook18: "path_M112855141449H112715C11270614140911269214137311267",// DevOps   --> ci/cd
            hook19: "path_M112855162127H112715C11270616208611269216205111267",// DevOps   --> nuvem (Clouding computing)
            hook20: "path_M11206152425V153588H111919V152425H11206ZM112458153",// DevOps   --> nuvem IaC (Infraestrutura como codigo)
            hook21: "path_M112555171392C11254917133511252117129112473171258C",// DevOps   --> SRE (Monitoramente e Observabilidade)
            hook22: "path_00000000000000000000000000000000000000000000000000" // Eletronic--> Maker
        };
        hookfigma.hook06 = hookfigma.hook6;
        hookfigma.hook07 = hookfigma.hook7;

        const projGitHub = {
            Todos: "🌌",
            Publico: "🌍",
            Privado: "🌟",
            Anonimo: "👻"
        };

        const github = "https://github.com/fabiuniz";
        const linksDataFigma = [
            { hook: "DadosIA", path: hookfigma.hook1, label: "💊 BTB Analytics Pipeline - Pharma Sector", url: github+"/datafarma", description: "⭐ Conteúdo ou curso sobre integração de Python com Power BI para análise de dados pedidos, produto e despesas.", technical_requirement: "Python, Dash, Plotly, pandas, gunicorn, Docker, Docker Compose, CSV, Power BI, Git" },
            { hook: "DadosIA", path: hookfigma.hook1, label: "📉 Analise de Dados - Fato Dimensão", url: github+"/fato-dimensao", description: "⭐ Analise de Dados - Fato Dimensão", technical_requirement: ""},
            { hook: "DadosIA", path: hookfigma.hook1, label: "🎲 Java com Dados e IA", url: github+"/dados_java_ia", description: "⭐ Java com Dados e IA", technical_requirement: ""},
            { hook: "DadosIA", path: hookfigma.hook1, label: "📈 Analise de dados R", url: github+"/r_dados", description: "⭐ Análise de Vendas de uma Loja de Varejo", technical_requirement: ""},
            { hook: "DadosIA", path: hookfigma.hook1, label: "🩸 Registro de Glicemia", url: github+"/dextro", description: "⭐ Sistema moderno com analise de dados para controle glicêmico", technical_requirement: ""},
            { hook: "DadosIA", path: hookfigma.hook2, label: "📈 Previsão de Turnover", url: github+"/turnover", description: "⭐ Previsão de Turnover de Funcionários com FastAPI e TensorFlow.", technical_requirement: ""},
            { hook: "DadosIA", path: hookfigma.hook1, label: "💥 Integração de Python com Power BI.", url: github+"/py_powerbi", description: "⭐ Conteúdo ou curso sobre integração de Python com Power BI para análise de dados pedidos, produto e despesas.", technical_requirement: ""},
            { hook: "DadosIA", path: hookfigma.hook1, label: "🤖 Agente AI Google Gemini com java Spring Boot", url: github+"/agente_ai", description: "⭐ Agente de AI Google Gemini usando Java Spring Boot", technical_requirement: ""},
            { hook: "DadosIA", path: hookfigma.hook2, label: "🧠 Transcrição vídeos e análise de sentimento IA", url: github+"/yt-transcribe-ai", description: "⭐ Projeto para transcrever vídeos do YouTube e realizar análise de sentimento usando FastAPI e IA.,", technical_requirement: ""},
            { hook: "DadosIA", path: hookfigma.hook3, label: "🎯 Extraindo legenda do YouTube via cmd", url: github+"/youtube-transcript", description: "⭐ Extraindo legenda do YouTube usando Python", technical_requirement: ""},
            { hook: "Dev", path: hookfigma.hook11, label: "💳 Card System Platform - Santander/F1RST Evolution", url: github+"/card-system-api", description: "⭐ Microserviço focado no processamento de transações de cartões", technical_requirement: "Java 11, Spring Boot 2.7, Spring Data JPA, Hibernate, MySQL, Docker, Maven, JUnit 5, Hexagonal Architecture, SOLID, Clean Architecture, REST API, Global Exception Handling, Bean Validation, Bash Scripting, Linux (Debian), Git, GitFlow, Amazon Corretto, Multi-stage builds, CI/CD, GitHub Actions, SRE, Troubleshooting, Cloud Computing." },
            { hook: "Dev", path: hookfigma.hook11, label: "📦 PostgreSQL, JPA e API RESTful em Java Spring.", url: github+"/gmcatalog-rest", description: "⭐ Projeto GmList com PostgreSQL, JPA e API RESTful em Java Spring.", technical_requirement: ""},
            { hook: "Dev", path: hookfigma.hook7, label: "🚀 Ledger Reconciliation AI API: Sistema de Conciliação Bancária IA-Native", url: github+"/ledger-reconciliation-api", description: "🌍 Público - Projeto de microsserviço de missão crítica para conciliação contábil e liquidação financeira automatizada, integrando engenharia de alta performance e inteligência artificial preditiva.", technical_requirement: "Lógica de Programação, Estrutura de Dados, Sistemas Distribuídos, Mensageria Assíncrona, Resiliência de Software, Computação em Nuvem."},
            { hook: "Dev", path: hookfigma.hook7, label: "💰 Budget AI API: Gerenciamento Financeiro Inteligente com IA Multimodal e Arquitetura Hexagonal", url: github+"/budget-ai-api", description: "🌟 Privado - API baseada em Arquitetura Hexagonal estrita e Java 17 para automação de transações financeiras pessoais via comandos de voz, integrada nativamente ao Google AI Studio (Gemini) e persistência em PostgreSQL estruturada via Docker.", technical_requirement: "Java 17, Spring Boot 3.2.5, PostgreSQL, Docker, Docker Compose, Arquitetura Hexagonal (Ports & Adapters), Stream API, REST Client (RestTemplate), Multipart Files, Google AI Studio (Gemini API), Linux Terminal, Dotenv, Maven."},
            { hook: "Dev", path: hookfigma.hook8, label: "💳 Card System Platform - Santander/F1RST Evolution", url: github+"/card-system-api", description: "⭐ Microserviço focado no processamento de transações de cartões", technical_requirement: "Java 11, Spring Boot 2.7, Spring Data JPA, Hibernate, MySQL, Docker, Maven, JUnit 5, Hexagonal Architecture, SOLID, Clean Architecture, REST API, Global Exception Handling, Bean Validation, Bash Scripting, Linux (Debian), Git, GitFlow, Amazon Corretto, Multi-stage builds, CI/CD, GitHub Actions, SRE, Troubleshooting, Cloud Computing." },
            { hook: "Dev", path: hookfigma.hook7, label: "📦 PostgreSQL, JPA e API RESTful em Java Spring.", url: github+"/gmcatalog-rest", description: "⭐ Projeto GmList com PostgreSQL, JPA e API RESTful em Java Spring.", technical_requirement: ""},
            { hook: "Dev", path: hookfigma.hook16, label: "💳 Card System Platform - Santander/F1RST Evolution", url: github+"/card-system-api", description: "⭐ Microserviço focado no processamento de transações de cartões", technical_requirement: "Java 11, Spring Boot 2.7, Spring Data JPA, Hibernate, MySQL, Docker, Maven, JUnit 5, Hexagonal Architecture, SOLID, Clean Architecture, REST API, Global Exception Handling, Bean Validation, Bash Scripting, Linux (Debian), Git, GitFlow, Amazon Corretto, Multi-stage builds, CI/CD, GitHub Actions, SRE, Troubleshooting, Cloud Computing." },
            { hook: "Dev", path: hookfigma.hook16, label: "📱 Desenvolvimento Flutter (Android).", url: github+"/techtaste", description: "⭐ Projeto ou curso da Alura relacionado a desenvolvimento mobile, provavelmente Android.", technical_requirement: ""},
            { hook: "Dev", path: hookfigma.hook7, label: "💳 Card System Platform - Santander/F1RST Evolution", url: github+"/card-system-api", description: "⭐ Microserviço focado no processamento de transações de cartões", technical_requirement: "Java 11, Spring Boot 2.7, Spring Data JPA, Hibernate, MySQL, Docker, Maven, JUnit 5, Hexagonal Architecture, SOLID, Clean Architecture, REST API, Global Exception Handling, Bean Validation, Bash Scripting, Linux (Debian), Git, GitFlow, Amazon Corretto, Multi-stage builds, CI/CD, GitHub Actions, SRE, Troubleshooting, Cloud Computing." },
            { hook: "Dev", path: hookfigma.hook7, label: "💸 Creditos de Carbono Django", url: github+"/carbon_credit", description: "⭐ Creditos de Carbono Django", technical_requirement: ""},
            { hook: "Fund", path: hookfigma.hook9, label: "🚀 Programa de treinamento DATAPREV 2026: Implantação e Governança de Software Público", url: github+"/dataprev", description: "🏛️ Programa de treinamento focado na preparação integral para o Perfil 3 (Desenvolvimento de Software) da DATAPREV, abordando engenharia de software moderna, métricas e pipeline DevSecOps corporativo.", technical_requirement: "Lógica de Programação, Estrutura de Dados, Networking, Inglês Técnico, Resolução de Problemas." },
            { hook: "Dev", path: hookfigma.hook7, label: "🚀 Programa de treinamento DATAPREV 2026: Implantação e Governança de Software Público", url: github+"/dataprev", description: "🏛️ Programa de treinamento focado na preparação integral para o Perfil 3 (Desenvolvimento de Software) da DATAPREV, abordando engenharia de software moderna, métricas e pipeline DevSecOps corporativo.", technical_requirement: "Lógica de Programação, Estrutura de Dados, Networking, Inglês Técnico, Resolução de Problemas." },
            { hook: "Skils", path: hookfigma.hook13, label: "🚀 Programa de treinamento DATAPREV 2026: Implantação e Governança de Software Público", url: github+"/dataprev", description: "🏛️ Programa de treinamento focado na preparação integral para o Perfil 3 (Desenvolvimento de Software) da DATAPREV, abordando engenharia de software moderna, métricas e pipeline DevSecOps corporativo.", technical_requirement: "Lógica de Programação, Estrutura de Dados, Networking, Inglês Técnico, Resolução de Problemas." },
            { hook: "Dev", path: hookfigma.hook8, label: "🎮 Jogo JS (JavaScript)", url: github+"/game_javascript", description: "⭐ Descrição de um projeto de jogo baseado em JavaScript.", technical_requirement: ""},
            { hook: "Dev", path: hookfigma.hook7, label: "☕ POO java", url: github+"/poo-dio", description: "⭐ 🏆 Desafio POO - Demonstração dos 4 Pilares da Programação Orientada a Objetos", technical_requirement: ""},
            { hook: "Dev", path: hookfigma.hook7, label: "☕️ Hello word Java + angular", url: github+"/angular-frontend", description: "⭐ Hello word Java + angular", technical_requirement: ""},
            { hook: "Dev", path: hookfigma.hook7, label: "☯ Board", url: github+"/board-dio", description: "⭐ 🏆 Board", technical_requirement: ""},
            { hook: "Dev", path: hookfigma.hook7, label: "🏆 Design Patterns", url: github+"/design-patterns-dio", description: "⭐ Design Patterns", technical_requirement: ""},
            { hook: "Dev", path: hookfigma.hook7, label: "🏆 Sudoku", url: github+"/sudoku-dio", description: "⭐ Sudoku", technical_requirement: ""},
            { hook: "Dev", path: hookfigma.hook7, label: "🥴 Introdução ao Pull Request", url: github+"/dio-lab-open-source", description: "⭐  Descrição do projeto", technical_requirement: ""},
            { hook: "DevOps", path: hookfigma.hook18, label: "💳 Card System Platform - Santander/F1RST Evolution", url: github+"/card-system-api", description: "⭐ Microserviço focado no processamento de transações de cartões", technical_requirement: "Java 11, Spring Boot 2.7, Spring Data JPA, Hibernate, MySQL, Docker, Maven, JUnit 5, Hexagonal Architecture, SOLID, Clean Architecture, REST API, Global Exception Handling, Bean Validation, Bash Scripting, Linux (Debian), Git, GitFlow, Amazon Corretto, Multi-stage builds, CI/CD, GitHub Actions, SRE, Troubleshooting, Cloud Computing." },
            { hook: "DevOps", path: hookfigma.hook18, label: "⚙️ GCP/Heroku Docker - GitHub Actions.", url: github+"/cicd", description: "⭐ Aplicação Flask Dockerizada com CI/CD Automatizado", technical_requirement: ""},
            { hook: "DevOps", path: hookfigma.hook18, label: "⚙️ Laravel - GitHub Actions - GCP.", url: github+"/laravel-docker-app", description: "⭐ Projeto Laravel Dockerizado com CI/CD - GitHub Actions - Google Cloud Run.", technical_requirement: ""},
            { hook: "DevOps", path: hookfigma.hook18, label: "📚 Sistema de Gestão Escolar", url: github+"/gestaoedu", description: "⭐ A aplicação possui uma API backend construída com **FastAPI** e um frontend interativo desenvolvido com **React** e **Tailwind CSS**. O banco de dados é gerenciado por **SQLAlchemy** com SQLite, e a aplicação é containerizada utilizando **Docker**. Este projeto foi desenvolvido como parte da **Imersão DevOps da Alura**.", technical_requirement: ""},
            { hook: "DevOps", path: hookfigma.hook6, label: "💳 Card System Platform - Santander/F1RST Evolution", url: github+"/card-system-api", description: "⭐ Microserviço focado no processamento de transações de cartões", technical_requirement: "Java 11, Spring Boot 2.7, Spring Data JPA, Hibernate, MySQL, Docker, Maven, JUnit 5, Hexagonal Architecture, SOLID, Clean Architecture, REST API, Global Exception Handling, Bean Validation, Bash Scripting, Linux (Debian), Git, GitFlow, Amazon Corretto, Multi-stage builds, CI/CD, GitHub Actions, SRE, Troubleshooting, Cloud Computing." },
            { hook: "DevOps", path: hookfigma.hook6, label: "🧩 Microserviços", url: github+"/microservices-java", description: "Microserviços", technical_requirement: "" },
            { hook: "DevOps", path: hookfigma.hook6, label: "🐳 Ambiente de desenvolvimento com Docker", url: github+"/script_docker", description: "⭐ Configuração de ambiente de desenvolvimento utilizando Docker Compose.", technical_requirement: ""},
            { hook: "Fund", path: hookfigma.hook10, label: "🐳 Ambiente de desenvolvimento com Docker", url: github+"/script_docker", description: "⭐ Configuração de ambiente de desenvolvimento utilizando Docker Compose.", technical_requirement: ""},
            { hook: "Fund", path: hookfigma.hook9, label: "📦 PostgreSQL, JPA e API RESTful em Java Spring.", url: github+"/gmcatalog-rest", description: "⭐ Projeto GmList com PostgreSQL, JPA e API RESTful em Java Spring.", technical_requirement: ""},
            { hook: "Fund", path: hookfigma.hook12, label: "🌊 Gerenciamento de Estudos (StudyFlow)", url: github+"/StudyFlow", description: "⭐ Projeto StudyFlow encontrado dentro da estrutura de um curso do Código Fonte TV no GitHub.", technical_requirement: ""},
            { hook: "Fund", path: hookfigma.hook12, label: "📚 Fundamentos - appdla Python/React.", url: github+"/appdla", description: "⭐ Parte de um curso 21 Days do Código Fonte TV, relacionado a appdla (informação insuficiente para detalhar o tema, mas categorizado como curso).", technical_requirement: ""},
            { hook: "Iac", path: hookfigma.hook20, label: "💳 Card System Platform - Santander/F1RST Evolution", url: github+"/card-system-api", description: "⭐ Microserviço focado no processamento de transações de cartões", technical_requirement: "Java 11, Spring Boot 2.7, Spring Data JPA, Hibernate, MySQL, Docker, Maven, JUnit 5, Hexagonal Architecture, SOLID, Clean Architecture, REST API, Global Exception Handling, Bean Validation, Bash Scripting, Linux (Debian), Git, GitFlow, Amazon Corretto, Multi-stage builds, CI/CD, GitHub Actions, SRE, Troubleshooting, Cloud Computing." },
            { hook: "Iac", path: hookfigma.hook20, label: "⚙️ GCP/Heroku Docker - GitHub Actions.", url: github+"/cicd", description: "⭐ Aplicação Flask Dockerizada com CI/CD Automatizado" },
            { hook: "IoT", path: hookfigma.hook4, label: "🎹 Controlador MIDI baseado em Arduino.", url: github+"/Midi_Arduino", description: "⭐ Projeto de um controlador MIDI baseado em Arduino.", technical_requirement: ""},
            { hook: "IoT", path: hookfigma.hook5, label: "🎹 Controlador MIDI baseado em Arduino.", url: github+"/Midi_Arduino", description: "⭐ Projeto de um controlador MIDI baseado em Arduino.", technical_requirement: ""},
            { hook: "Monolíto", path: hookfigma.hook14, label: "📦 PostgreSQL, JPA e API RESTful em Java Spring.", url: github+"/gmcatalog-rest", description: "⭐ Projeto GmList com PostgreSQL, JPA e API RESTful em Java Spring.", technical_requirement: ""},
            { hook: "Monolíto", path: hookfigma.hook14, label: "🌬️ Consulta de Qualidade do Ar - Flask", url: github+"/weather", description: "⭐ Consulta de Qualidade do Ar - Flask", technical_requirement: ""},
            { hook: "Monolíto", path: hookfigma.hook14, label: "📚 Sistema de Gestão Escolar", url: github+"/gestaoedu", description: "⭐ A aplicação possui uma API backend construída com **FastAPI** e um frontend interativo desenvolvido com **React** e **Tailwind CSS**. O banco de dados é gerenciado por **SQLAlchemy** com SQLite, e a aplicação é containerizada utilizando **Docker**. Este projeto foi desenvolvido como parte da **Imersão DevOps da Alura**.", technical_requirement: ""},
            { hook: "Skils", path: hookfigma.hook13, label: "💼 Portfólio geral.", url: github+"/fabiuniz", description: "⭐ Portfólio.", technical_requirement: ""},
            { hook: "Skils", path: hookfigma.hook17, label: "🗣️ Pratice Vocabulary", url: github+"/tofluence", description: "⭐ Pratice Vocabulary - Ferramenta de Potencialização de Vocabulário Inglês", technical_requirement: ""},
            { hook: "Fund", path: hookfigma.hook9, label: "💰 Budget AI API: Gerenciamento Financeiro Inteligente com IA Multimodal e Arquitetura Hexagonal", url: github+"/budget-ai-api", description: "🌟 Privado - API baseada em Arquitetura Hexagonal estrita e Java 17 para automação de transações financeiras pessoais via comandos de voz, integrada nativamente ao Google AI Studio (Gemini) e persistência em PostgreSQL estruturada via Docker.", technical_requirement: "Java 17, Spring Boot 3.2.5, PostgreSQL, Docker, Docker Compose, Arquitetura Hexagonal (Ports & Adapters), Stream API, REST Client (RestTemplate), Multipart Files, Google AI Studio (Gemini API), Linux Terminal, Dotenv, Maven."},
            { hook: "Skils", path: hookfigma.hook13, label: "💰 Budget AI API: Gerenciamento Financeiro Inteligente com IA Multimodal e Arquitetura Hexagonal", url: github+"/budget-ai-api", description: "🌟 Privado - API baseada em Arquitetura Hexagonal estrita e Java 17 para automação de transações financeiras pessoais via comandos de voz, integrada nativamente ao Google AI Studio (Gemini) e persistência em PostgreSQL estruturada via Docker.", technical_requirement: "Java 17, Spring Boot 3.2.5, PostgreSQL, Docker, Docker Compose, Arquitetura Hexagonal (Ports & Adapters), Stream API, REST Client (RestTemplate), Multipart Files, Google AI Studio (Gemini API), Linux Terminal, Dotenv, Maven."},
            { hook: "Skils", path: hookfigma.hook13, label: "💳 Card System Platform - Santander/F1RST Evolution", url: github+"/card-system-api", description: "⭐ Microserviço focado no processamento de transações de cartões", technical_requirement: "Java 11, Spring Boot 2.7, Spring Data JPA, Hibernate, MySQL, Docker, Maven, JUnit 5, Hexagonal Architecture, SOLID, Clean Architecture, REST API, Global Exception Handling, Bean Validation, Bash Scripting, Linux (Debian), Git, GitFlow, Amazon Corretto, Multi-stage builds, CI/CD, GitHub Actions, SRE, Troubleshooting, Cloud Computing." },
            { hook: "DevOps", path: hookfigma.hook6, label: "💰 Budget AI API: Gerenciamento Financeiro Inteligente com IA Multimodal e Arquitetura Hexagonal", url: github+"/budget-ai-api", description: "🌟 Privado - API baseada em Arquitetura Hexagonal estrita e Java 17 para automação de transações financeiras pessoais via comandos de voz, integrada nativamente ao Google AI Studio (Gemini) e persistência em PostgreSQL estruturada via Docker.", technical_requirement: "Java 17, Spring Boot 3.2.5, PostgreSQL, Docker, Docker Compose, Arquitetura Hexagonal (Ports & Adapters), Stream API, REST Client (RestTemplate), Multipart Files, Google AI Studio (Gemini API), Linux Terminal, Dotenv, Maven."},
            { hook: "DadosIA", path: hookfigma.hook1, label: "💰 Budget AI API: Gerenciamento Financeiro Inteligente com IA Multimodal e Arquitetura Hexagonal", url: github+"/budget-ai-api", description: "🌟 Privado - API baseada em Arquitetura Hexagonal estrita e Java 17 para automação de transações financeiras pessoais via comandos de voz, integrada nativamente ao Google AI Studio (Gemini) e persistência em PostgreSQL estruturada via Docker.", technical_requirement: "Java 17, Spring Boot 3.2.5, PostgreSQL, Docker, Docker Compose, Arquitetura Hexagonal (Ports & Adapters), Stream API, REST Client (RestTemplate), Multipart Files, Google AI Studio (Gemini API), Linux Terminal, Dotenv, Maven." },
            { hook: "Fund", path: hookfigma.hook9, label: "🚀 Ledger Reconciliation AI API: Sistema de Conciliação Bancária IA-Native", url: github+"/ledger-reconciliation-api", description: "🌍 Público - Projeto de microsserviço de missão crítica para conciliação contábil e liquidação financeira automatizada, integrando engenharia de alta performance e inteligência artificial preditiva.", technical_requirement: "Lógica de Programação, Estrutura de Dados, Sistemas Distribuídos, Mensageria Assíncrona, Resiliência de Software, Computação em Nuvem."},
            { hook: "DevOps", path: hookfigma.hook18, label: "🚀 Ledger Reconciliation AI API: Sistema de Conciliação Bancária IA-Native", url: github+"/ledger-reconciliation-api", description: "🌍 Público - Projeto de microsserviço de missão crítica para conciliação contábil e liquidação financeira automatizada, integrando engenharia de alta performance e inteligência artificial preditiva.", technical_requirement: "Lógica de Programação, Estrutura de Dados, Sistemas Distribuídos, Mensageria Assíncrona, Resiliência de Software, Computação em Nuvem." },
            { hook: "Fund", path: hookfigma.hook5, label: "🚀 PCB Mapper, Sistema de Diagnóstico e Reparo de Circuitos Eletrônicos Assistido por IA", url: github+"/pcb_mapper", description: "[uma Descrição do projeto]: Desenvolvimento de uma plataforma web avançada para mapeamento de PCBs, análise de esquemas e suporte ao diagnóstico e reparo de circuitos eletrônicos com auxílio de Inteligência Artificial, contando com ferramentas auxiliares de cálculo.", technical_requirement: "[os requerimetos]: Diagnóstico de Falhas, Engenharia Reversa de Hardware, Análise de Circuitos, Manipulação de JSON, Lógica de Programação."},
            { hook: "Dev", path: hookfigma.hook8, label: "🚀 PCB Mapper, Sistema de Diagnóstico e Reparo de Circuitos Eletrônicos Assistido por IA", url: github+"/pcb_mapper", description: "[uma Descrição do projeto]: Desenvolvimento de uma plataforma web avançada para mapeamento de PCBs, análise de esquemas e suporte ao diagnóstico e reparo de circuitos eletrônicos com auxílio de Inteligência Artificial, contando com ferramentas auxiliares de cálculo.", technical_requirement: "[os requerimetos]: Diagnóstico de Falhas, Engenharia Reversa de Hardware, Análise de Circuitos, Manipulação de JSON, Lógica de Programação."},
            { hook: "Skils", path: hookfigma.hook9, label: "🚀 PCB Mapper, Sistema de Diagnóstico e Reparo de Circuitos Eletrônicos Assistido por IA", url: github+"/pcb_mapper", description: "[uma Descrição do projeto]: Desenvolvimento de uma plataforma web avançada para mapeamento de PCBs, análise de esquemas e suporte ao diagnóstico e reparo de circuitos eletrônicos com auxílio de Inteligência Artificial, contando com ferramentas auxiliares de cálculo.", technical_requirement: "[os requerimetos]: Diagnóstico de Falhas, Engenharia Reversa de Hardware, Análise de Circuitos, Manipulação de JSON, Lógica de Programação."},
            { hook: "Fund", path: hookfigma.hook8, label: "☁️ Quiz Essencial", url: github+"/quiz_essencial", description: "🌍 Aplicação web para criação e fixação de quizzes através da geração de JSON estruturado via IA, com recurso exclusivo de Recomeço Seletivo (Repescagem) em questões erradas.", technical_requirement: "JavaScript (Vanilla DOM Manipulation), HTML5, CSS3 (Dark Theme), JSON, Prompts Estruturados.", },
            { hook: "Dev", path: hookfigma.hook12, label: "☁️ Quiz Essencial", url: github+"/quiz_essencial", description: "🌍 Aplicação web para criação e fixação de quizzes através da geração de JSON estruturado via IA, com recurso exclusivo de Recomeço Seletivo (Repescagem) em questões erradas.", technical_requirement: "JavaScript (Vanilla DOM Manipulation), HTML5, CSS3 (Dark Theme), JSON, Prompts Estruturados.", },
            { hook: "Skils", path: hookfigma.hook13, label: "☁️ Quiz Essencial", url: github+"/quiz_essencial", description: "🌍 Aplicação web para criação e fixação de quizzes através da geração de JSON estruturado via IA, com recurso exclusivo de Recomeço Seletivo (Repescagem) em questões erradas.", technical_requirement: "JavaScript (Vanilla DOM Manipulation), HTML5, CSS3 (Dark Theme), JSON, Prompts Estruturados.",  }
        ];