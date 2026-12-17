// Contenido bilingüe del CV. Editá este archivo para actualizar textos.
export const content = {
  es: {
    lang: "es",
    nav: {
      toggle: "EN",
      items: [
        { label: "Inicio", sectionId: "home" },
        { label: "Conocimientos", sectionId: "skills" },
        { label: "Experiencia laboral", sectionId: "experience" },
        { label: "Formación académica", sectionId: "education" },
        { label: "R&D", sectionId: "projects" },
        { label: "Contacto", sectionId: "contact" },
      ],
    },
    hero: {
      name: "Matias Rolón",
      role: "AI Engineer · Python & AWS",
      location: "Moreno, Buenos Aires, Argentina",
      cta: "Hablemos",
      cvLabel: "Descargar CV",
      cvHref: "./cv-matias-rolon-ai-engineer.pdf",
    },
    profile: {
      label: "Sobre mi",
      body: [
        "Soy un ingeniero de software con más de 5 años de experiencia, liderando equipos en los últimos 3 años, con foco en la integración y mejora de productos B2B y B2C para el sector turístico, aplicando arquitecturas escalables en AWS.",
        "Mi experiencia técnica incluye principalmente el desarrollo de APIs utilizando todo tipo de frameworks (FastAPI, Django, Serverless), la optimización de performance de las mismas y la creación de dashboards en AWS QuickSight para el análisis de ventas y KPIs.",
        "Actualmente desarrollo aplicaciones con LLMs en producción, además de proyectos académicos y personales, y poseo bases sólidas de machine learning, en especial para modelos predictivos (fraude, bancarrota).",
        "Soy Analista Programador Universitario y estoy cursando la parte final de la Licenciatura en Sistemas de Información.",
        "En mi tiempo libre me apasiona leer ciencia ficción y hacer deporte.",
      ],
    },
    skills: {
      label: "Conocimientos",
      groups: [
        { title: "Lenguajes", icon: "code", items: ["Python", "SQL", "JavaScript"] },
        { title: "IA/ML", icon: "sparkles", items: ["LLMs", "LangChain", "RAG", "prompt engineering", "OpenAI API", "scikit-learn", "pandas"] },
        { title: "Backend", icon: "server", items: ["Django", "FastAPI", "Serverless Framework", "GraphQL"] },
        { title: "Cloud (AWS)", icon: "cloud", items: ["Lambda", "DynamoDB", "SQS", "CloudWatch", "ECS", "API Gateway", "QuickSight"] },
        { title: "Bases de datos", icon: "database", items: ["PostgreSQL", "Supabase", "MySQL", "SQL Server", "MongoDB", "Redis"] },
        { title: "Frontend", icon: "layout", items: ["React", "Next.js", "Redux","Material UI"] },
        { title: "Herramientas", icon: "tools", items: ["Git/GitHub", "GitHub Actions", "Docker", "Claude Code", "ClickUp"] },
        { title: "Idiomas", icon: "globe", items: ["Español (nativo)", "Inglés (Conversacional)"] },
      ],
    },
    experience: {
      label: "Experiencia laboral",
      items: [
        {
          company: "E2E Travel Solutions",
          logo: "./e2e.jpeg",
          url: "https://www.e2etravelsolutions.com/",
          period: "Abr 2021 — Nov 2026",
          roles: [
            {
              role: "Tech Lead",
              period: "Mar 2024 — Nov 2026",
              bullets: [
                "Liderazgo de un equipo de 3 desarrolladores: asignación de tareas, seguimiento de entregas (ClickUp) y code reviews.",
                "Diseño de la arquitectura backend de microservicios sobre AWS (ECS, API Gateway) para sistemas de venta online de vuelos y hoteles, definiendo prioridades técnicas junto a Producto y el área de QA.",
                "Diseño e implementación de un pipeline RAG (LLMs, embeddings, bases de datos vectoriales) para chatbots personalizados.",
                "Desarrollo de dashboards de Business Intelligence en AWS QuickSight para el seguimiento de ventas y KPIs del área comercial.",
              ],
            },
            {
              role: "Full Stack Developer",
              period: "Abr 2021 — Feb 2024",
              bullets: [
                "Desarrollo de APIs REST en Python (FastAPI, Django, Serverless Framework) con tests unitarios y de integración.",
                "Desarrollo de modelos de regresión de machine learning para la detección de pagos fraudulentos.",
                "Desarrollo frontend con React, utilizando librerías como Redux y Material UI.",
                "Despliegue y operación en AWS (Lambda, DynamoDB, SQS, CloudWatch).",
              ],
            },
          ],
        },
        {
          role: "Database Administrator (DBA)",
          company: "Inrots Corporation",
          logo: "./inrots.png",
          url: "https://www.inrots.com/",
          period: "Ene 2019 — Mar 2021",
          bullets: [
            "Administración de bases de datos SQL Server: consultas, triggers, optimización y mantenimiento.",
            "Automatización de reportes con VBA en Excel y creación de interfaces web (HTML y CSS).",
          ],
        },
      ],
    },
    education: {
      label: "Formación académica",
      items: [
        {
          title: "Licenciatura en Sistemas de Información",
          place: "Universidad Nacional de Luján",
          logo: "./unlu.png",
          url: "https://www.unlu.edu.ar/carg-sistemas-1713.html",
          period: "En progreso — 39/41 materias completadas",
        },
        {
          title: "Analista Programador Universitario",
          place: "Universidad Nacional de Luján",
          logo: "./unlu.png",
          period: "Mar 2015 — Feb 2021",
        },
      ],
    },
    projects: {
      label: "R&D",
      subtitle: "Investigación y desarrollo enfocado en las áreas que más me interesan actualmente.",
      repoLabel: "Repo",
      siteLabel: "Sitio",
      items: [
        {
          name: "Chatbot RAG para Portfolio",
          category: "AI Engineering",
          categoryColor: "purple",
          url: "https://github.com/matiasrolon/chat-rag-portfolio",
          repoUrl: "https://github.com/matiasrolon/chat-rag-portfolio",
          description:
            "API RAG (Retrieval-Augmented Generation) construida con FastAPI, LangChain, ChromaDB y Google Gemini Flash para potenciar el asistente virtual integrado en este portfolio. Optimizada para operar a costo mínimo en Google Cloud Run con almacenamiento de documentos y snapshots vectoriales en GCS, más control de rate limit y consumo de tokens por IP en PostgreSQL (Supabase).",
          tags: ["Python", "FastAPI", "LangChain", "RAG", "ChromaDB", "Gemini", "Cloud Run", "Supabase"],
        },
        {
          name: "Retroalimentación por pseudo-relevancia generativa",
          category: "Recuperación de Información",
          categoryColor: "blue",
          url: "https://github.com/matiasrolon/ri-query-optimization-by-rag",
          repoUrl: "https://github.com/matiasrolon/ri-query-optimization-by-rag",
          description:
            "Enmarcada dentro del área de Recuperación de Información, se propone realizar una comparación entre los métodos básicos de expansión de consultas y uno nuevo basado en la generación de términos adicionales a través del uso de un LLM contextualizado. El objetivo es optimizar la consulta original del usuario, formando una nueva que obtenga mejores resultados",
          tags: ["LLM", "Query Expansion", "API OpenAI","Python"],
        },
        {
          name: "Predicción de bancarrota mediante métodos de ensamble",
          category: "Machine Learning",
          categoryColor: "green",
          url: "https://github.com/matiasrolon/bankruptcy-prediction-ensemble",
          repoUrl: "https://github.com/matiasrolon/bankruptcy-prediction-ensemble",
          description:
            "Notebook de ML que predice bancarrota de empresas usando el dataset \"American Companies Bankruptcy Prediction\" (Kaggle). Incluye EDA con detección de outliers y correlaciones (Spearman), preprocesamiento (eliminación de variables redundantes, escalado, manejo de desbalanceo de clases), y entrenamiento de 4 modelos calibrados (Logistic Regression, Random Forest, MLP, SVC) combinados en un ensamble soft-voting. Se prioriza el recall (minimizar falsos negativos), y se incluye un breve análisis final incluyendo qué variables del dataset afectan más la predicción.",
          tags: ["Python", "Colab", "scikit-learn", "XGBoost", "Logistic Regression", "Ensemble Methods"],
        },
        {
          name: "Primatica Web",
          category: "Programación Web",
          categoryColor: "orange",
          siteUrl: "https://www.primatica.com.ar/",
          description:
            "Tienda web para un emprendimiento de impresiones 3D, totalmente administrable por el cliente. Desarrollada en React con infraestructura gratuita, utilizando Supabase para la base de datos y API, y Cloudinary para el almacenamiento de imágenes.",
          tags: ["React", "Supabase", "Cloudinary", "PostgreSQL", "E-commerce"],
        },
      ],
    },
    contact: {
      label: "Contacto",
      //heading: "Hablemos",
      body: "¿Tenés una oportunidad, un proyecto o simplemente querés charlar de tecnología? Estas son mis vías de contacto.",
      items: [
        { label: "Email", value: "matirolon96@gmail.com", href: "https://mail.google.com/mail/?view=cm&to=matirolon96@gmail.com", icon: "email" },
        { label: "LinkedIn", value: "linkedin.com/in/matiasrolon", href: "https://linkedin.com/in/matiasrolon", icon: "linkedin" },
        { label: "GitHub", value: "github.com/matiasrolon", href: "https://github.com/matiasrolon", icon: "github" },
      ],
    },
    footer: {
      text: "Construido con React 19 + Vite.",
    },
    chatbot: {
      fabLabel: "Asistente IA",
      openLabel: "Abrir asistente IA",
      closeLabel: "Cerrar asistente IA",
      clearLabel: "Limpiar conversación",
      title: "Asistente IA",
      subtitle: "Preguntame sobre mi experiencia o proyectos",
      greeting:
        "¡Hola! Soy el asistente virtual del portfolio de Matias Rolón. Podés preguntarme sobre su experiencia, habilidades, proyectos o formación.",
      suggestionsLabel: "Preguntas sugeridas",
      suggestions: [
        "¿Qué experiencia tiene en IA?",
        "¿Qué tecnologías usa en AWS?",
        "Contame sobre su rol como Tech Lead",
      ],
      inputLabel: "Escribí tu pregunta",
      placeholder: "Escribí una pregunta...",
      sendLabel: "Enviar mensaje",
      thinkingLabel: "Generando respuesta",
      poweredBy: "Powered by RAG + Gemini",
      quotaLabel: "{used}/{limit} consultas hoy",
      rateLimitError:
        "Se alcanzó el límite de consultas por hoy. Intentá nuevamente más tarde.",
      rateLimitErrorWithTime:
        "Se alcanzó el límite de consultas por hoy. Podés volver a intentar en aprox. {time}.",
      networkError:
        "No se pudo conectar con el asistente. Verificá tu conexión e intentá de nuevo.",
      genericError:
        "Ocurrió un error al generar la respuesta. Intentá nuevamente.",
    },
  },

  en: {
    lang: "en",
    nav: {
      toggle: "ES",
      items: [
        { label: "Home", sectionId: "home" },
        { label: "Skills", sectionId: "skills" },
        { label: "Experience", sectionId: "experience" },
        { label: "Education", sectionId: "education" },
        { label: "R&D", sectionId: "projects" },
        { label: "Contact", sectionId: "contact" },
      ],
    },
    hero: {
      name: "Matias Rolón",
      role: "AI Engineer · Python & AWS",
      location: "Buenos Aires, Argentina",
      cta: "Let's talk",
      cvLabel: "Download CV",
      cvHref: "./cv-matias-rolon-ai-engineer.pdf",
    },
    profile: {
      label: "About me",
      body: [
        "I am a software engineer with 5+ years of experience, leading teams over the past 3 years, focused on integrating and improving B2B and B2C products for the travel industry using scalable AWS architectures.",
        "My technical experience mainly includes developing APIs across various frameworks (FastAPI, Django, Serverless), optimizing their performance, and building dashboards in AWS QuickSight for sales and KPI analysis.",
        "I currently build LLM-powered applications in production, as well as academic and personal projects, backed by a solid foundation in machine learning, particularly for predictive models (fraud, bankruptcy).",
        "I am a University Programmer Analyst and am currently in the final stage of a Bachelor's Degree in Information Systems.",
        "In my free time, I am passionate about reading sci-fi and staying active through sports.",
      ],
    },
    skills: {
      label: "Skills",
      groups: [
        { title: "Languages", icon: "code", items: ["Python", "SQL", "JavaScript"] },
        { title: "AI/ML", icon: "sparkles", items: ["LLMs", "LangChain", "RAG", "prompt engineering", "OpenAI API", "scikit-learn", "pandas"] },
        { title: "Backend", icon: "server", items: ["Django", "FastAPI", "Serverless Framework", "GraphQL"] },
        { title: "Cloud (AWS)", icon: "cloud", items: ["Lambda", "DynamoDB", "SQS", "CloudWatch", "ECS", "API Gateway", "QuickSight"] },
        { title: "Databases", icon: "database", items: ["PostgreSQL", "Supabase", "MySQL", "SQL Server", "MongoDB", "Redis"] },
        { title: "Frontend", icon: "layout", items: ["React", "Next.js", "Redux","Material UI"] },
        { title: "Tools", icon: "tools", items: ["Git/GitHub", "GitHub Actions", "Docker", "Claude Code", "ClickUp"] },
        { title: "Languages", icon: "globe", items: ["Spanish (Native)", "English (Conversational)"] },
      ],
    },
    experience: {
      label: "Work Experience",
      items: [
        {
          company: "E2E Travel Solutions",
          logo: "./e2e.jpeg",
          url: "https://www.e2etravelsolutions.com/",
          period: "Apr 2021 — Nov 2026",
          roles: [
            {
              role: "Tech Lead",
              period: "Mar 2024 — Nov 2026",
              bullets: [
                "Led a team of 3 developers: task assignment, delivery tracking (ClickUp) and code reviews.",
                "Designed a microservices backend architecture on AWS (ECS, API Gateway) for online flight and hotel booking systems, defining technical priorities with the Product and QA teams.",
                "Designed and built a RAG pipeline (LLMs, embeddings, vector database) for custom chatbots.",
                "Built Business Intelligence dashboards in AWS QuickSight to track sales, bookings and KPIs for the commercial team.",
              ],
            },
            {
              role: "Full Stack Developer",
              period: "Apr 2021 — Feb 2024",
              bullets: [
                "Developed REST APIs in Python (Django, FastAPI, Serverless) with unit and integration tests.",
                "Built machine learning regression models to detect fraudulent payments.",
                "Built frontend projects with React, using libraries such as Redux and Material UI.",
                "Deployed and operated services on AWS (Lambda, DynamoDB, SQS, CloudWatch).",
              ],
            },
          ],
        },
        {
          role: "Database Administrator (DBA)",
          company: "Inrots Corporation",
          logo: "./inrots.png",
          url: "https://www.inrots.com/",
          period: "Jan 2019 — Mar 2021",
          bullets: [
            "Administered SQL Server databases: queries, triggers, optimization and maintenance.",
            "Automated reports with VBA in Excel and built web interfaces (HTML and CSS).",
          ],
        },
      ],
    },
    education: {
      label: "Education",
      items: [
        {
          title: "Bachelor's Degree in Information Systems",
          place: "Universidad Nacional de Luján",
          logo: "./unlu.png",
          url: "https://www.unlu.edu.ar/carg-sistemas-1713.html",
          period: "In progress — 39/41 courses completed",
        },
        {
          title: "University Programmer Analyst (intermediate degree)",
          place: "Universidad Nacional de Luján",
          logo: "./unlu.png",
          period: "Mar 2015 — Feb 2021",
        },
      ],
    },
    projects: {
      label: "R&D",
      subtitle: "Research and development focused on topics I am currently exploring.",
      repoLabel: "Repo",
      siteLabel: "Website",
      items: [
        {
          name: "Portfolio RAG Chatbot",
          category: "AI Engineering",
          categoryColor: "purple",
          url: "https://github.com/matiasrolon/chat-rag-portfolio",
          repoUrl: "https://github.com/matiasrolon/chat-rag-portfolio",
          description:
            "RAG (Retrieval-Augmented Generation) API built with FastAPI, LangChain, ChromaDB, and Google Gemini Flash powering the virtual assistant integrated into this portfolio. Optimized for near-zero cost on Google Cloud Run with document and vector-index snapshot sync in GCS, plus per-IP rate limiting and token usage tracking in PostgreSQL (Supabase).",
          tags: ["Python", "FastAPI", "LangChain", "RAG", "ChromaDB", "Gemini", "Cloud Run", "Supabase"],
        },
        {
          name: "Generative Pseudo-Relevance Feedback",
          category: "Information Retrieval",
          categoryColor: "blue",
          url: "https://github.com/matiasrolon/ri-query-optimization-by-rag",
          repoUrl: "https://github.com/matiasrolon/ri-query-optimization-by-rag",
          description:
            "Framed within Information Retrieval, this research compares basic query expansion methods with a novel approach based on generating additional terms using a contextualized LLM. The goal is to optimize the user's original query, creating a new one that achieves better results.",
          tags: ["LLM", "Query Expansion", "OpenAI API", "Python"],
        },
        {
          name: "Bankruptcy Prediction by Ensemble Methods",
          category: "Machine Learning",
          categoryColor: "green",
          url: "https://github.com/matiasrolon/bankruptcy-prediction-ensemble",
          repoUrl: "https://github.com/matiasrolon/bankruptcy-prediction-ensemble",
          description:
            "ML notebook predicting corporate bankruptcy using the \"American Companies Bankruptcy Prediction\" dataset (Kaggle). Includes EDA with outlier detection and Spearman correlations, preprocessing (feature selection, scaling, class imbalance handling), and training 4 calibrated models (Logistic Regression, Random Forest, MLP, SVC) combined in a soft-voting ensemble.  Recall is prioritized (minimizing false negatives), and we include a brief final analysis to explain key predictive features.",
          tags: ["Python", "Colab", "scikit-learn", "XGBoost", "Logistic Regression", "Ensemble Methods"],
        },
        {
          name: "Primatica Web",
          category: "Web Development",
          categoryColor: "orange",
          siteUrl: "https://www.primatica.com.ar/",
          description:
            "Web store for a 3D printing venture, fully manageable by the client. Built on React with free-tier infrastructure, using Supabase for the database and API, and Cloudinary for image storage.",
          tags: ["React", "Supabase", "Cloudinary", "PostgreSQL", "E-commerce"],
        },
      ],
    },
    contact: {
      label: "Contact",
      heading: "Let's talk",
      body: "Have an opportunity, a project, or just want to talk tech? Here's how to reach me.",
      items: [
        { label: "Email", value: "matirolon96@gmail.com", href: "https://mail.google.com/mail/?view=cm&to=matirolon96@gmail.com", icon: "email" },
        { label: "LinkedIn", value: "linkedin.com/in/matiasrolon", href: "https://linkedin.com/in/matiasrolon", icon: "linkedin" },
        { label: "GitHub", value: "github.com/matiasrolon", href: "https://github.com/matiasrolon", icon: "github" },
      ],
    },
    footer: {
      text: "Built with React 19 + Vite.",
    },
    chatbot: {
      fabLabel: "AI Assistant",
      openLabel: "Open AI assistant",
      closeLabel: "Close AI assistant",
      clearLabel: "Clear conversation",
      title: "AI Assistant",
      subtitle: "Ask me about Matias' experience or projects",
      greeting:
        "Hi! I'm the virtual assistant for Matias Rolón's portfolio. Ask me anything about his experience, skills, projects, or education.",
      suggestionsLabel: "Suggested questions",
      suggestions: [
        "What's his experience with AI?",
        "What AWS technologies does he use?",
        "Tell me about his Tech Lead role",
      ],
      inputLabel: "Type your question",
      placeholder: "Ask a question...",
      sendLabel: "Send message",
      thinkingLabel: "Generating response",
      poweredBy: "Powered by RAG + Gemini",
      quotaLabel: "{used}/{limit} requests today",
      rateLimitError:
        "Daily request limit reached. Please try again later.",
      rateLimitErrorWithTime:
        "Daily request limit reached. Please try again in approx. {time}.",
      networkError:
        "Couldn't reach the assistant. Please check your connection and try again.",
      genericError:
        "Something went wrong generating a response. Please try again.",
    },
  },
};
