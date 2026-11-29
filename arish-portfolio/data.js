/*
  Portfolio content is centralized here so the site can be updated without
  changing layout or interaction code. Professional details are based on the
  resume supplied for this rebuild.
*/
window.PORTFOLIO_DATA = {
  name: "Arish Manasia",
  initials: "AM",
  location: "Mumbai, Maharashtra, India",
  headline: "AI & Automation Developer",
  subheadline: "Applied AI · Workflow Automation · Data Science",
  email: "arishmanasia.work@gmail.com",
  phone: "+91 9820321501",
  links: {
    linkedin: "https://www.linkedin.com/in/arish-manasia/",
    github: "https://github.com/arish2003"
  },
  intro: "I build practical AI-enabled tools and workflow automations that make information easier to use and operations easier to run.",
  about: "I’m an Artificial Intelligence and Data Science graduate from K. J. Somaiya Institute of Technology, with a foundation in software development, data analysis and applied machine learning. My recent work focuses on connecting business tools, structuring operational data and automating communication workflows. Earlier projects span language tools, task management, document-based question answering and deep-learning image classification. Alongside my technical work, research, publications and community leadership have shaped how I collaborate, communicate and approach complex problems.",
  approach: "Start with the problem. Understand the process, the data and the people around it — then build something practical, usable and maintainable.",
  focus: ["Applied AI", "Workflow automation", "Data-informed solutions"],
  highlights: [
    { value: "96.82%", label: "Reported model accuracy" },
    { value: "22K", label: "Fact-check dataset entries" },
    { value: "03", label: "Research publications" }
  ],
  experience: [
    {
      organization: "Innovator Web Solutions Pvt. Ltd.",
      role: "AI & Business Technology Developer",
      period: "Oct 2026 — Present",
      location: "Mumbai, India",
      kind: "Professional experience",
      summary: "Developing business workflow automation, integrated email management systems, spreadsheet-driven processes and AI-powered solutions.",
      points: [
        "Develop and maintain business workflow automation solutions using Google Apps Script, JavaScript and Google Sheets to streamline repetitive operational processes.",
        "Engineered automated email management workflows integrating Google Sheets and Gmail for personalized communication, scheduled follow-ups, reply tracking and activity monitoring.",
        "Designed spreadsheet-driven business systems with automated triggers, conditional execution logic and error-handling mechanisms to improve operational efficiency.",
        "Developed Python-based automation prototypes using Playwright and gspread for browser automation and seamless Google Sheets integration.",
        "Explored REST API integrations and webhook-based architectures to connect external applications with internal business workflows.",
        "Conducted technical website assessments to identify performance, responsiveness, usability, security and functional improvement opportunities.",
        "Researched and implemented AI-powered tools and automation solutions, collaborating with management to translate business requirements into practical technology-driven systems."
      ],
      tools: ["Google Apps Script", "JavaScript", "Google Sheets", "Gmail", "Python", "Playwright", "gspread", "RESTful APIs", "Webhooks"]
    },
    {
      organization: "Edinms Express",
      role: "Freelance AI & Automation Developer",
      period: "Jul 2025 — Oct 2026",
      location: "Mumbai, India",
      kind: "Professional experience",
      summary: "Designed connected automation systems for operational workflows and customer communication.",
      points: [
        "Architected and deployed end-to-end business automation pipelines using Pabbly Connect, webhooks and WhatsApp Business API, eliminating manual operational workflows.",
        "Engineered custom JavaScript modules to parse complex JSON data and dynamically generate interactive digital receipts, tracking updates and menu systems.",
        "Designed a role-based conversational AI assistant with staff authentication through a centralized database, enabling real-time logistics data retrieval.",
        "Integrated multi-channel intake systems for registration, booking and enquiry into a structured Google Sheets database with automated, condition-based communication routing."
      ],
      tools: ["Pabbly Connect", "JavaScript", "Webhooks", "WhatsApp Business API", "Google Sheets"]
    },
    {
      organization: "Michigan State University",
      role: "Student Intern",
      period: "May 2024 — Jul 2024",
      location: "East Lansing, USA",
      kind: "Internship",
      summary: "Contributed to research on digital technology for climate-smart agriculture.",
      points: [
        "Conducted research on digital technology for climate-smart agriculture, collaborating with faculty and peers to develop innovative solutions.",
        "Analyzed data and assisted in creating digital tools, research reports and presentations to enhance farming efficiency and sustainability."
      ],
      tools: ["Research", "Data analysis", "Digital agriculture"]
    },
    {
      organization: "Yanisa Execution",
      role: "Project Intern",
      period: "Oct 2023 — Dec 2023",
      location: "Mumbai, India",
      kind: "Internship",
      summary: "Supported the planning and development of a Learning Management System.",
      points: [
        "Defined project scope and objectives for a Learning Management System, ensuring alignment with business goals while creating user-friendly interface designs.",
        "Collaborated on integrating front-end and back-end systems, incorporating third-party tools such as payment gateways and video conferencing."
      ],
      tools: ["LMS", "Front-end integration", "Back-end integration", "Payment gateways"]
    },
    {
      organization: "Society for Data Science",
      role: "Data Science Intern",
      period: "Jun 2023",
      location: "Mumbai, India",
      kind: "Internship",
      summary: "Worked on systems for detecting and categorizing misinformation across different types of media.",
      points: [
        "Created a custom dataset of 22,000 entries by web scraping ANI News and India Today Fact Check using Beautiful Soup, Selenium, ColBERT and Google Reverse Image Search.",
        "Created systems for detecting and categorizing misinformation across different media types."
      ],
      tools: ["Beautiful Soup", "Selenium", "ColBERT", "Google Reverse Image Search"]
    }
  ],
  projects: [
    {
      id: "chat-pdf",
      number: "01",
      name: "Chat with PDF",
      category: "AI & ML",
      year: "2024",
      featured: true,
      accent: "violet",
      summary: "A conversational interface for asking questions about PDF documents and retrieving relevant information.",
      contribution: "Created a system for conversational interaction with PDFs, combining language processing, embeddings and retrieval components.",
      stack: ["Ollama", "Streamlit", "Hugging Face Embeddings", "LangChain", "ChromaDB"],
      visual: "document"
    },
    {
      id: "kidney-stone",
      number: "02",
      name: "Kidney Stone Detection",
      category: "AI & ML",
      year: "2023",
      featured: true,
      accent: "coral",
      summary: "A deep-learning system that classifies CT images for kidney stone detection.",
      contribution: "Developed a CNN-based detection system using a dataset of 17,999 CT images, achieving 96.82% accuracy.",
      stack: ["Python", "TensorFlow", "Convolutional Neural Network"],
      metric: { value: "96.82%", label: "Reported accuracy" },
      visual: "scan"
    },
    {
      id: "detect-translate",
      number: "03",
      name: "DetectNTranslate",
      category: "Web apps",
      year: "2024",
      featured: true,
      accent: "blue",
      summary: "A web application that detects the language of input text and translates it into a selected target language.",
      contribution: "Developed the application and its responsive web interface for language detection and translation.",
      stack: ["Flask", "HTML", "CSS", "Bootstrap"],
      github: "https://github.com/arish2003/DetectNTranslate",
      visual: "translate"
    },
    {
      id: "todo",
      number: "04",
      name: "ToDo",
      category: "Web apps",
      year: "2024",
      featured: false,
      accent: "green",
      summary: "A responsive task-management application with tools to add, edit, delete and search tasks.",
      contribution: "Built the task workflows and integrated a contact form, using Bootstrap for a mobile-friendly interface.",
      stack: ["Flask", "SQLAlchemy", "Bootstrap", "SQLite"],
      live: "https://todo-arish.onrender.com/",
      github: "https://github.com/arish2003/ToDo",
      visual: "tasks"
    },
    {
      id: "admission-chatbot",
      number: "05",
      name: "College Admission Chatbot",
      category: "AI & ML",
      year: "2022",
      featured: false,
      accent: "amber",
      summary: "A conversational chatbot that retrieves college admission information from a MySQL database.",
      contribution: "Developed a question-and-answer interface intended to reduce repetitive in-person enquiries for students and staff.",
      stack: ["Python", "MySQL", "Pyttsx3"],
      visual: "chatbot"
    },
    {
      id: "canteen",
      number: "06",
      name: "Canteen Management",
      category: "Software",
      year: "2022",
      featured: false,
      accent: "orange",
      summary: "A college canteen ordering system that lets students select items from a menu and receive generated bills.",
      contribution: "Built a system to store order data and organize canteen orders, helping reduce manual effort.",
      stack: ["Java", "BlueJ IDE"],
      github: "https://github.com/arish2003/Canteen-Management",
      visual: "canteen"
    }
  ],
  skills: [
    { category: "Programming languages", items: ["Python", "Java", "C", "JavaScript", "SQL", "HTML", "CSS"] },
    { category: "Frameworks, libraries & integrations", items: ["Flask", "Bootstrap", "Scikit-learn", "Pandas", "Matplotlib", "NumPy", "Plotly", "RESTful APIs", "WhatsApp Business API", "Gmail Integration"] },
    { category: "Databases & data stores", items: ["MySQL", "SQLite", "Google Sheets", "gspread"] },
    { category: "RPA & workflow automation", items: ["UiPath", "Make (AI Workflow Automation)", "Pabbly Chatflow & Connect", "Google Apps Script", "Browser Automation", "Email Automation", "Workflow Automation"] },
    { category: "Data analysis & BI", items: ["Microsoft Excel", "Pivot Tables", "VLOOKUP", "XLOOKUP", "INDEX/MATCH", "IF Statements", "Microsoft Power BI"] },
    { category: "Developer tools", items: ["VS Code", "Git", "Webhooks", "Google Apps Script", "Playwright"] }
  ],
  publications: [
    {
      date: "May 2026",
      venue: "Advances in Science and Technology · CRC Press (Taylor & Francis)",
      title: "Revolutionizing Efficiency: The Impact of Business Process Automation on Modern Enterprises",
      description: "Presented a case study of business process automation using Odoo ERP at EDINMS Technologies, covering service requests, inventory, invoicing, sales and CRM. Also examined WhatsApp/email communication, Kanban task tracking, centralized calendars and interactive dashboards."
    },
    {
      date: "Nov 2024",
      venue: "IEEE Region 10 Symposium (TENSYMP)",
      title: "Towards Mitigating Misinformation: A Structured Dataset of Fact-Checked Claims from News Media",
      description: "Developed Factrix, a structured dataset curated from trusted sources including India Today and ANI using machine learning and web-scraping techniques; proposed approaches for misinformation detection, trend analysis and multimodal insights."
    },
    {
      date: "Feb 2024",
      venue: "International Journal of Scientific Research in Engineering and Management",
      title: "AI in Healthcare and Biotechnology: Transforming Industries through Innovation",
      description: "Explored AI applications in healthcare and biotechnology, including diagnostics, treatment optimization and data-driven innovation."
    }
  ],
  education: [
    { institution: "K. J. Somaiya Institute of Technology", qualification: "B.Tech · Artificial Intelligence and Data Science", period: "2021 — 2025", result: "CGPA 9.53", location: "Mumbai, India" },
    { institution: "Mithibai College", qualification: "Higher Secondary Certificate (HSC)", period: "2019 — 2021", result: "86%", location: "Mumbai, India" },
    { institution: "St. John’s Universal School", qualification: "Indian Certificate of Secondary Education (ICSE)", period: "2009 — 2019", result: "78%", location: "Mumbai, India" }
  ],
  leadership: [
    { organization: "Aga Khan Development Network", role: "Convenor · ITREB India", period: "2026 — Present", detail: "Lead planning and execution of educational programmes and community initiatives; collaborate with board members and administration; support youth development, communication and leadership." },
    { organization: "Aga Khan Development Network", role: "Co-Convenor · ITREB India", period: "2023 — 2026", detail: "Supported community engagement by sharing information about events and encouraging participation in religious education activities." },
    { organization: "Computer Society of India · KJSIT Student’s Chapter", role: "Technical Admin", period: "2023 — 2024", detail: "Coordinated with domain admins and managed technical aspects of the annual technology festival." },
    { organization: "The Vigilance Scout and Guide Open Troop", role: "Scout", period: "2014 — Present", detail: "Participated in tree planting, beach cleanups and community camps, contributing to local initiatives and events." }
  ],
  certifications: [
    "Crash Course on Python — Google",
    "Python Programming — IIT Bombay",
    "Python for Data Science — IIT Madras",
    "British Airways Data Science Job Simulation — Forage",
    "Data Science Foundations — Great Learning",
    "Data Mining — IIT Kharagpur",
    "Data Visualisation: Empowering Business with Effective Insights — Tata",
    "Microsoft Excel: Beginner to Advanced — Udemy",
    "Develop AI Agents, Apps & Automations — Udemy",
    "Java Programming — IIT Bombay",
    "UiPath Certifications — UiPath Academy",
    "AI For All: AI Aware Stage — Intel & Digital India",
    "AI For All: AI Appreciate Stage — Intel & Digital India",
    "TCS iON Career Edge — Young Professional",
    "Introduction to AI — Simplilearn"
  ],
  achievements: [
    "Winner — National Design for Change Challenge 2020, Aga Khan Youth and Sports Board for India",
    "Certificate of Excellence — Code Odyssey 3.0; qualified among the Top 25 teams at the CSI, KJSIT offline hackathon",
    "Participant — National Level Poster cum Project Competition, INTECH 2023 and INTECH 2024",
    "Participant — Campus Hackathon, K. J. Somaiya Institute of Technology"
  ],
  workshops: [
    "Student Orientation Workshop on Android Application Development — Google Developers",
    "AI for Students: Build your Own Generative AI Model — NxtWave",
    "Practical Approach of Big Data Analysis — Industry and Institute Interaction Cell, K. J. Somaiya Institute",
    "Startup Success Story — National Innovation and Startup Policy (NISP)",
    "Innovation and Startup Opportunities in Healthcare — NISP / IIIC",
    "Innovation & Grit for a Successful Startup — Institution’s Innovation Council / Alumni Committee",
    "Power BI Workshop — Department of AI & DS, KJSIT / Society for Data Science",
    "Workshop on Making of Autonomous Bots — India STEM Mission",
    "Industrial visit — Tata Institute of Fundamental Research, Mumbai",
    "Industrial visit — Reliance Jio, Mumbai"
  ]
};
