// Tech Logos
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import ReactNativeLogo from './assets/tech_logo/reactnative.png';
import reduxLogo from './assets/tech_logo/redux.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import apiLogo from './assets/tech_logo/api.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import vercelLogo from './assets/tech_logo/vercel.png';

// Company Logos
import AltwiseLogo from './assets/company_logo/altwise.png';
import ByteXLLogo from './assets/company_logo/ByteXL.png';

// Education Logos
import PULOGO from './assets/education_logo/Pu.png';
import bvbLogo from './assets/education_logo/bvb.png';
import narayanaLogo from './assets/education_logo/narayana.png';

// Project Logos
import githubdetLogo from './assets/work_logo/github_det.png';
import csprepLogo from './assets/work_logo/cs_prep.png';
import movierecLogo from './assets/work_logo/movie_rec.png';
import taskremLogo from './assets/work_logo/task_rem.png';
import npmLogo from './assets/work_logo/npm.png';
import webverLogo from './assets/work_logo/web_dig.png';
import imagesearchLogo from './assets/work_logo/image_search.png';
import removebgLogo from './assets/work_logo/remove_bg.png';

export const SkillsInfo = [
  {
    title: 'Languages',
    skills: [
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'JAVA', logo: javaLogo },
      { name: 'SQL', logo: mysqlLogo },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'React.js', logo: reactjsLogo },
      { name: 'React Native (Expo)', logo: ReactNativeLogo },
      { name: 'HTML5', logo: htmlLogo },
      { name: 'CSS3', logo: cssLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
      { name: 'Material UI (MUI)', logo: materialuiLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', logo: nodejsLogo },
      { name: 'Express.js', logo: expressjsLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'REST API Development', logo: apiLogo },
      { name: 'Client-Server Architecture' },
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
    ],
  },
  {
    title: 'Cloud',
    skills: [
      { name: 'AWS (EC2, S3, API Gateway)' },
      { name: 'Google Cloud Platform (GCP)' },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
  {
    title: 'AI / ML',
    skills: [
      { name: 'LLM based services (OpenAI, Gemini)' },
      { name: 'RAG' },
      { name: 'embeddings' },
      { name: 'API-based AI Systems' },
      { name: 'Generative AI' },
    ],
  },
  {
    title: 'Core Concepts',
    skills: [
      { name: 'Data Structures (DSA)' },
      { name: 'Object-Oriented Programming (OOP) & Algorithms' },
      { name: 'Debugging & problem-solving' },
      { name: 'scalable design' },
    ],
  },
];

export const experiences = [
  {
    id: 0,
    img: AltwiseLogo,
    role: "Software Development Engineer (SDE)",
    company: "Altwise",
    date: "June 2025 - Present",
    desc: "Full-stack development using React.js, React Native, and modern web technologies.",
    skills: ["JavaScript", "React JS", "TypeScript", "Node JS", "Tailwind CSS", "MySQL", "React Native", "Python", "Git", "GitHub"],
  },
  {
    id: 1,
    img: ByteXLLogo,
    role: "Trainee",
    company: "ByteXL",
    date: "May 2024 - Jun 2024",
    desc: "Training in modern software development practices and technologies.",
    skills: ["JavaScript", "HTML", "CSS", "SQL", "Python", "Git", "GitHub", "VS Code"],
  },
];

export const education = [
  {
    id: 0,
    img: PULOGO,
    school: "Parul University, Vadodara",
    date: "2021 - 2025",
    grade: "7.43 CGPA",
    desc: "Specialized in AI/ML with coursework in machine learning, NLP, and software engineering.",
    degree: "Bachelor of Technology in Computer Science and Engineering (Artificial intelligence)",
  },
  {
    id: 1,
    img: narayanaLogo,
    school: "narayana junior college, Hyderabad",
    date: "2019 - 2021",
    grade: "78%",
    desc: "Completed class 12 education under TSBIE board with PCM .",
    degree: "CBSE(XII) - PCM ",
  },
  {
    id: 2,
    img: bvbLogo,
    school: "Bharatiya Vidya Bhavan's Residential Public School in Tadepalligudem",
    date: "Apr 2017 - Mar 2019",
    grade: "78.4%",
    desc: "Completed class 10 education under CBSE board.",
    degree: "CBSE(X)-All Subjects"
  },
];

export const projects = [
  {
    id: 0,
    title: "The Pro Doctors – Second Opinion Platform",
    description: "Developed both Admin and Patient Portal applications using React.js, Vite, REST APIs, and scalable feature-based architecture. Integrated 80+ APIs including OTP/JWT authentication, doctor management, appointment booking, patient onboarding, and Razorpay payment workflows. Built complete patient consultation flow where users can select doctors, book appointments, make payments, and receive Google Meet links via WhatsApp. Implemented role-based dashboards where admins can monitor appointments, patients, and doctors, while doctors can manage profiles, availability, and consultations.",
    tags: ["React.js", "Vite", "REST API", "Razorpay", "WhatsApp API", "JWT", "Node.js"],
    github: "",
    webapp: "https://theprodoctors.com/",
  },
  {
    id: 1,
    title: "Quality Management System (QMS)",
    description: "Designed and implemented reusable React.js components using a scalable component-based architecture and structured folder organization for maintainability. Developed CAPA and NC modules with comprehensive validation logic, controlled inputs, and robust failure-state handling. Built API-driven modules utilizing asynchronous JavaScript (Async/Await, Promises) for highly efficient data handling, along with testing, debugging, and resolving issues to optimize application stability.",
    tags: ["React.js", "Tailwind CSS", "REST API", "Frontend Development", "QMS"],
    github: "",
    webapp: "https://qms-web-snowy.vercel.app/login",
  },

  {
    id: 2,
    title: "AI Advisor (React Native)",
    description: "Built a robust React Native (Expo) mobile application integrating the Gemini API for AI-driven conversational interactions, dynamic responses, and conversational assistance. Designed a component-based UI architecture with state-driven rendering for exceptionally smooth conversational flows.",
    tags: ["React Native", "Python", "Gemini"],
    github: "https://github.com/harsh25kahate/Advisor--AI",
    webapp: "",
  },
  {
    id: 3,
    title: "Divyang Chatbot (Citizen Interaction System)",
    description: "Developed an LLM-based chatbot using React.js and Node.js, integrating the Gemini API to help divyang (disabled) people easily understand and navigate government schemes (yojanas). Explored retrieval-based response enhancement (basic RAG) to achieve high accuracy, and optimized the architecture to comfortably support heavy interaction volumes of 5000+ users.",
    tags: ["React JS", "Node.js", "API", "Chatbot", "AI"],
    github: "",
    webapp: "https://www.sakshamparbhani.in/",
  },
  {
    id: 4,
    title: "Smart Nagar Palika Citizen Complaint System",
    description: "Independently built comprehensive web and mobile application modules, including complaint registration/resolution workflows and pagination logic. Designed powerful admin interfaces and structured data flows for complaint management, supported by robust backend services developed using Node.js, Express.js, and MySQL.",
    tags: ["HTML", "CSS", "JavaScript", "React JS", "API", "Node.js", "MySQL"],
    github: "",
    webapp: "",
  },

  {
    id: 5,
    title: "Resume Analyzer (Machine Learning / NLP)",
    description: "Developed a resume classification and semantic analysis system using a fine-tuned BERT model. Implemented robust text preprocessing, embeddings generation, and structured evaluation workflows, alongside designing an end-to-end prediction pipeline for text-based feature extraction and relevance analysis.",
    tags: ["Python", "NLP", "BERT"],
    github: "https://github.com/harsh25kahate/Resume-Analyser",
    webapp: "",
  },
  {
    id: 6,
    title: "OCR Scanner – Text Extraction Tool",
    description: "A mobile application built with Flutter and ML libraries to extract, digitize, and process text from images. Supports multiple image formats, enables copy and save options, and improves accuracy with preprocessing techniques. Ideal for converting physical documents into editable digital text.",
    tags: ["ML", "OCR"],
    github: "https://github.com/harsh25kahate/ocr_scanner",
    webapp: "",
  },
  {
    id: 7,
    title: "Gold Price Prediction – ML Forecasting",
    description: "A machine learning project utilizing regression models to predict gold prices based on historical and market data. Implements feature selection and data transformation techniques to improve prediction accuracy, demonstrating data-driven financial forecasting solutions.",
    tags: ["Python", "Machine Learning", "Regression"],
    github: "https://github.com/harsh25kahate/machine-learning-training",
    webapp: "",
  },
  {
    id: 8,
    title: "Fake News Detection – NLP Classifier",
    description: "An AI-powered application that classifies news articles as real or fake using natural language processing and machine learning models. Incorporates text preprocessing, feature extraction, and classification algorithms to accurately detect misinformation, promoting informed decision-making.",
    tags: ["Python", "Machine Learning", "Regression"],
    github: "https://github.com/harsh25kahate/machine-learning-training",
    webapp: "",
  },

];

