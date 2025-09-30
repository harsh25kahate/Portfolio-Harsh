// Tech Logos
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import ReactNativeLogo from './assets/tech_logo/reactjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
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
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      // { name: 'Sass', logo: sassLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'React Native', logo: ReactNativeLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Firebase', logo: firebaseLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Compass', logo: mcLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Figma', logo: figmaLogo },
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
    title: "Divyan Chatbot – AI Conversational Assistant",
    description: "Divyan Chatbot is an AI-powered conversational assistant built with React.js and Node.js. It provides instant responses, fetches relevant data from APIs, and helps users navigate through complex queries seamlessly. Ideal for websites, help desks, and personal assistants.",
    tags: ["React JS", "Node.js", "API", "Chatbot", "AI"],
    github: "https://github.com/harsh25kahate/divyan-chatbot",
  },
  {
    id: 1,
    title: "Smart Nagar Palika – Citizen Complaint Management System",
    description: "A comprehensive full-stack web and mobile application built using React Native, React.js, Node.js, and MySQL. It allows citizens to easily lodge complaints regarding municipal issues, track their status in real-time, and ensures prompt resolution by municipal staff. Designed for seamless communication, transparency, and efficient local governance.",

    tags: ["HTML", "CSS", "JavaScript", "React JS", "API", "Node.js", "MySQL"],
    github: "https://github.com/harsh25kahate/",
    webapp: "https://githubprofiledetective.netlify.app/",
  },
  {
    id: 2,
    title: "Advisor_AI – Product Recommendation Engine",
    description: "An intelligent search engine that interprets user queries and provides personalized product recommendations from a structured dataset. Built with React Native and Python, it leverages advanced algorithms for relevance ranking and user-centric suggestions, demonstrating practical AI-powered recommendation systems.",

    tags: ["React Native", "Python", "Gemini"],
    github: "https://github.com/harsh25kahate/",
  },
  {
    id: 3,
    title: "Resume Analyzer – AI Resume Screening Tool",
    description: "An AI-driven application that uses NLP and BERT models to analyze resumes and extract critical information such as skills, experience, and education. It automates candidate screening, helping recruiters shortlist profiles efficiently and accurately, reducing manual effort and improving hiring quality.",

    tags: ["Python", "NLP", "BERT"],
    github: "https://github.com/harsh25kahate/",
  },
  {
    id: 4,
    title: "OCR Scanner – Text Extraction Tool",
    description: "A mobile application built with Flutter and ML libraries to extract, digitize, and process text from images. Supports multiple image formats, enables copy and save options, and improves accuracy with preprocessing techniques. Ideal for converting physical documents into editable digital text.",

    tags: ["ML", "OCR"],
    github: "https://github.com/harsh25kahate/",
  },
  {
    id: 5,
    title: "Task Reminder Chrome Extension",
    description: "A productivity-enhancing Chrome extension that helps users manage tasks and set timely reminders. Built with JavaScript, HTML, and CSS, it provides a simple interface for creating, tracking, and completing tasks efficiently, boosting daily workflow and organization.",

    tags: ["JavaScript", "Chrome Extension", "HTML", "CSS"],
    github: "https://github.com/harsh25kahate/",
  },
  {
    id: 6,
    title: "Gold Price Prediction – ML Forecasting",
    description: "A machine learning project utilizing regression models to predict gold prices based on historical and market data. Implements feature selection and data transformation techniques to improve prediction accuracy, demonstrating data-driven financial forecasting solutions.",
    tags: ["Python", "Machine Learning", "Regression"],
    github: "https://github.com/harsh25kahate/",
  },
  {
    id: 7,
    title: "Fake News Detection – NLP Classifier",
    description: "An AI-powered application that classifies news articles as real or fake using natural language processing and machine learning models. Incorporates text preprocessing, feature extraction, and classification algorithms to accurately detect misinformation, promoting informed decision-making.",
    tags: ["Python", "Machine Learning", "Regression"],
    github: "https://github.com/harsh25kahate/",
  },
  {
    id: 8,
    title: "Divyan Chatbot – AI Conversational Assistant",
    description: "Divyan Chatbot is an AI-powered conversational assistant built with React.js and Node.js. It provides instant responses, fetches relevant data from APIs, and helps users navigate through complex queries seamlessly. Ideal for websites, help desks, and personal assistants.",
    tags: ["React JS", "Node.js", "API", "Chatbot", "AI"],
    github: "https://github.com/harsh25kahate/divyan-chatbot",
  },
];

