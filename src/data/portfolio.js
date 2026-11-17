// Portfolio content is kept separate from the presentation so the design can evolve.
export const profile = {
  name: 'Abinesh G',
  role: 'Junior Software Developer',
  headline: 'Building useful software, from web platforms to intelligent systems.',
  shortIntro: 'I am a software developer with a foundation in Artificial Intelligence and Data Science. I build web applications, APIs, dashboards, and AI-powered solutions for real-world problems.',
  about: [
    'I completed my B.Tech in Artificial Intelligence and Data Science at KIT in 2026. My interest in programming grew through personal projects that combine web development, problem solving, and machine learning.',
    'Today I work as a Junior Software Developer at Ascent E-Digit Solutions, contributing to business applications, data-driven reporting, GIS-based vehicle monitoring, and computer-vision systems.',
    'I enjoy understanding how systems fit together — from user interfaces and APIs to databases, retrieval pipelines, and deployment. I aim to build maintainable software that people can rely on.'
  ],
  location: 'Tiruppur, Tamil Nadu, India',
  email: '05abinesh06@gmail.com',
  github: 'https://github.com/Abineshgiriraj',
  linkedin: 'https://www.linkedin.com/in/abinesh-giriraj-429279265/',
  portrait: '/Profile.png',
  // Add a PDF to public/ and set this to its URL (e.g. '/Abinesh_G_Resume.pdf') when ready.
  resumeUrl: '',
};

export const highlights = [
  { value: '2026', label: 'B.Tech · AI & Data Science' },
  { value: 'May 2026', label: 'Professional journey began' },
  { value: 'IEEE', label: 'Research publication' },
];

export const experience = [
  {
    role: 'Junior Software Developer',
    organization: 'Ascent E-Digit Solutions Pvt. Ltd.',
    location: 'Tiruppur, Tamil Nadu',
    period: 'May 2026 — Present',
    kind: 'Professional',
    summary: 'Developing and maintaining database-driven web applications, dashboards, API integrations and intelligent monitoring solutions.',
    details: [
      'Contributed to CCTV analytics and centralized camera-monitoring workflows, including event logs and operational dashboards.',
      'Built vehicle tracking, location history and GIS reporting features using GPS telemetry and interactive maps.',
      'Worked on AI-powered document question-answering and retrieval workflows.',
      'Integrated REST APIs, implemented MySQL-backed reporting, and supported debugging, testing and deployment.'
    ],
    technologies: ['PHP', 'MySQL', 'JavaScript', 'AJAX', 'Bootstrap', 'Python', 'REST APIs', 'GIS', 'AI/ML'],
  },
  {
    role: 'Artificial Intelligence with Python Intern',
    organization: 'Live Stream Technologies',
    location: 'Coimbatore, Tamil Nadu',
    period: 'July 2024',
    kind: 'Internship',
    summary: 'Gained hands-on exposure to Python-based AI development and model training.',
    details: [
      'Explored image processing, chatbot development and prediction systems.',
      'Practiced applying Python and machine-learning concepts to real-world examples.'
    ],
    technologies: ['Python', 'AI/ML', 'Image Processing'],
  }
];

export const projects = [
  {
    title: 'AI-Based CCTV Video Analytics & Detection',
    category: 'Professional',
    type: 'Computer Vision / Video Analytics',
    description: 'Contributed to a multi-camera analytics platform for real-time object detection, vehicle tracking and event monitoring, with evidence and historical reporting workflows.',
    contributions: ['YOLOv8 and ByteTrack-based detection and tracking', 'Camera and RTSP integration', 'Event logs, reporting and centralized monitoring'],
    technologies: ['Python', 'YOLOv8', 'OpenCV', 'ByteTrack', 'Flask', 'MySQL', 'PHP'],
    github: '',
  },
  {
    title: 'Vehicle Tracking & GIS — Smart City Tiruppur',
    category: 'Professional',
    type: 'GPS / GIS / Web Applications',
    description: 'Built vehicle tracking and analytics features around GPS telemetry, map visualization, historical trips, and location-based reporting.',
    contributions: ['Interactive mapping and vehicle location visualization', 'Trip history and telemetry-driven analytics', 'MySQL reporting and API integration'],
    technologies: ['PHP', 'MySQL', 'JavaScript', 'Leaflet', 'Turf.js', 'REST APIs'],
    github: '',
  },
  {
    title: 'AI-Powered Document Intelligence & RAG Chatbot',
    category: 'Professional',
    type: 'Generative AI / Information Retrieval',
    description: 'Developed document-grounded question-answering features, including OCR, retrieval, session memory, and Tamil/English query support.',
    contributions: ['Document ingestion and retrieval pipeline', 'FAISS and BM25 retrieval with source visibility', 'OCR and multilingual conversation workflows'],
    technologies: ['Python', 'Django', 'LangChain', 'FAISS', 'Groq', 'Hugging Face', 'OCR'],
    github: '',
  },
  {
    title: 'Real-Time Video Surveillance & Monitoring',
    category: 'Professional',
    type: 'Monitoring / API Integration',
    description: 'Developed camera monitoring screens and reporting modules that bring device information, event data and playback access into a unified application.',
    contributions: ['External camera API integrations', 'Device health and event history dashboards', 'Data synchronization and GIS visualizations'],
    technologies: ['PHP', 'MySQL', 'Leaflet', 'AJAX', 'Bootstrap', 'REST APIs'],
    github: '',
  },
  {
    title: 'SkyPad IDE',
    category: 'Personal',
    type: 'Collaborative Coding Platform',
    description: 'A MERN-stack learning and coding environment designed for collaborative editing, debugging, and programming practice.',
    contributions: ['Collaborative code editing', 'Coding challenges and practice workflows', 'Full-stack application architecture'],
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO'],
    github: '', // Private repository; intentionally not linked publicly.
  },
  {
    title: 'QuizCrafter — AI-Powered Quiz Generator',
    category: 'Personal',
    type: 'RAG / LLM Application',
    description: 'Generates context-aware quizzes from online content and supports closed-book and web-RAG answering modes.',
    contributions: ['Content extraction and quiz generation', 'Llama 3-based question answering', 'Groq-powered inference with Haystack pipelines'],
    technologies: ['Python', 'Haystack', 'Llama 3', 'Groq', 'Gradio', 'RAG'],
    github: 'https://github.com/Abineshgiriraj/QuizCrafter',
  },
  {
    title: 'LockPixel — AES-Driven Image Security',
    category: 'Personal',
    type: 'Information Security',
    description: 'Python-based image encryption and decryption using AES to help protect image data during storage and transmission.',
    contributions: ['AES-based file encryption and decryption', 'Secure handling of image content'],
    technologies: ['Python', 'AES', 'Cryptography'],
    github: 'https://github.com/Abineshgiriraj/LockPixel',
  },
  {
    title: 'AI-Powered ISL Communication Assistant',
    category: 'Personal',
    type: 'Accessibility / Research',
    description: 'Research and development work focused on AI-based bidirectional communication assistance for Indian Sign Language.',
    contributions: ['Accessible communication as a primary design goal', 'Research presented through an IEEE Xplore publication'],
    technologies: ['AI/ML', 'Computer Vision', 'Indian Sign Language'],
    github: 'https://github.com/Abineshgiriraj/AI-Powered-ISL-Communication-Assistant-for-Inclusive-Interaction',
  },
  {
    title: 'DevLogix — Developer Learning Tracker',
    category: 'Personal',
    type: 'React / Productivity',
    description: 'A personal learning platform combining a learning hub, checklist, online compiler, calendar tracker and dashboard.',
    contributions: ['Learning hub and programming practice', 'Goal tracking and activity calendar', 'Progress dashboard'],
    technologies: ['React', 'JavaScript', 'CSS'],
    github: 'https://github.com/Abineshgiriraj/DevLogix',
  },
  {
    title: 'IT Expenditure Dashboard',
    category: 'Personal',
    type: 'Data Analytics / Visualization',
    description: 'Power BI dashboard for visualizing IT spending trends and supporting expenditure analysis.',
    contributions: ['Dashboard reporting', 'Spending trend visualization', 'Data modeling'],
    technologies: ['Power BI', 'DAX', 'Data Visualization'],
    github: 'https://github.com/Abineshgiriraj/IT-Expenditure-Dashboard-Using-Power-BI-',
  },
  {
    title: 'DevFolio — Previous Portfolio',
    category: 'Personal',
    type: 'Frontend / Personal Branding',
    description: 'The previous version of my personal portfolio, built around a dark emerald theme and project-led presentation.',
    contributions: ['Responsive portfolio layout', 'Skills and project showcase', 'GitHub and LinkedIn integration'],
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    github: 'https://github.com/Abineshgiriraj/DevFolio',
    demo: 'https://abinesh-portfolio-xi.vercel.app/',
  },
];

export const skills = [
  { title: 'Programming', items: ['Python', 'PHP', 'JavaScript', 'C', 'Java'] },
  { title: 'Frontend', items: ['React.js', 'HTML5', 'CSS3', 'Bootstrap 5', 'AJAX'] },
  { title: 'Backend & APIs', items: ['Django', 'Flask', 'Node.js / Express', 'REST APIs', 'API Integration'] },
  { title: 'Databases & Data', items: ['MySQL', 'MongoDB', 'SQL', 'Power BI', 'Reporting & Dashboards'] },
  { title: 'AI / ML & Vision', items: ['YOLO', 'OpenCV', 'MediaPipe', 'ByteTrack', 'scikit-learn', 'CNN', 'LSTM'] },
  { title: 'GenAI & Retrieval', items: ['RAG', 'LangChain', 'FAISS', 'BM25', 'Groq', 'Hugging Face', 'OCR'] },
  { title: 'Maps & Development Tools', items: ['Leaflet', 'Turf.js', 'GPS / GIS', 'Git', 'GitHub', 'Postman', 'VS Code', 'XAMPP'] },
];

export const education = [
  {
    degree: 'B.Tech — Artificial Intelligence and Data Science',
    institution: 'KIT — Kalaignar Karunanidhi Institute of Technology',
    period: '2022 — 2026',
    detail: 'CGPA: 7.5',
  },
  {
    degree: 'Higher Secondary and Secondary School Education',
    institution: 'Gandhi Vidyalaya Matriculation School',
    period: '2019 — 2022',
    detail: 'HSC and SSLC',
  },
];

export const publications = [
  {
    title: 'An Intelligent Bidirectional AI-Based Communication Assistance System for Indian Sign Language',
    venue: 'IEEE Xplore',
    year: '2026',
    description: 'Research exploring AI-supported bidirectional communication assistance for Indian Sign Language.',
    url: 'https://ieeexplore.ieee.org/document/11741885',
  },
];

export const certifications = [
  { title: 'Software Testing', issuer: 'NPTEL' },
  { title: 'Data Mining', issuer: 'NPTEL' },
  { title: 'Data Analytics / Traineeship Program', issuer: 'Maiyyam' },
  { title: 'Machine Learning', issuer: 'Altair' },
  { title: 'Foundations of Data Science', issuer: 'Coursera' },
  { title: 'HTML, CSS and JavaScript', issuer: 'DigiLabes' },
  { title: 'IT Programming', issuer: 'Training / Diploma (provider to verify)' },
];

export const codingProfiles = [
  { name: 'LeetCode', count: '150+', note: 'problems recorded in earlier résumé', url: 'https://leetcode.com/u/Abi45/' },
  { name: 'CodeChef', count: '400+', note: 'problems recorded in earlier résumé', url: 'https://www.codechef.com/users/abinesh45' },
  { name: 'Code360', count: '50+', note: 'problems recorded in earlier résumé', url: 'https://www.naukri.com/code360/profile/AbineshGiriraj' },
];

export const languages = ['Tamil', 'Kannada', 'English'];
export const strengths = ['Problem Solving', 'Teamwork', 'Adaptability', 'Time Management', 'Communication'];
