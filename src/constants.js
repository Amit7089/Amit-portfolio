// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import reduxLogo from './assets/tech_logo/redux.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import pythonLogo from './assets/tech_logo/python.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';


// Experience Section Logo's
import Edunet from './assets/company_logo/edunet.jpg';
import Celeble from './assets/company_logo/celebal.jpg';
import codesoft from './assets/company_logo/codesoft.png';


// Education Section Logo's
import RGPV from './assets/education_logo/RGPV Logo.jpg';
// import bsaLogo from './assets/education_logo/bsa_logo.png';
import School from './assets/education_logo/school logo.png';

// Project Section Logo's
import wonderlust from './assets/work_logo/wonderlust.png';
import movierecLogo from './assets/work_logo/movie_rec.png';
import LMS from './assets/work_logo/LMS.png';
import amazon_clone from './assets/work_logo/amazon-clon.png';



export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'GSAP', logo: gsapLogo },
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
      { name: 'PostgreSQL', logo: postgreLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'JavaScript', logo: javascriptLogo },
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
    ],
  },
];

  export const experiences = [
       {
      id: 0,
      img: Celeble,
      certificateLink: "https://drive.google.com/file/d/11SP_gbZCZnntWto_EBI3kUCeKrJ_HqDP/view?usp=drivesdk",
      role: "Node JS Developer",
      company: "Celeble",
      date: "May 2025 - July 2025",
      desc: "Currently working as a Node.js Developer, focusing on backend development and API integration. Collaborating with the team to design and implement scalable server-side applications, ensuring high performance and responsiveness to requests from the frontend.",
      skills: [
        "Node JS",
        "Express JS",
        "MongoDB",
        "PostgreSQL",
        "JavaScript",
        "HTML",
        "CSS",
      ],
      
    },
    {
      id: 1,
      img: Edunet,
      certificateLink:"https://drive.google.com/file/d/13JIAkv4TG1oMzyPGR1tCoL4tMTk5OxPA/view?usp=drivesdk",
      role: "MERNstack Developer",
      company: "Edunet Foundation",
      date: "Dec 2024 - Jan 2025",
      desc: "Developed dynamic and scalable web applications using the MERN stack, handling both frontend and backend development. Collaborated with cross-functional teams to build responsive UI, implement RESTful APIs, and optimize application performance in an agile environment.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React JS",
        "Node JS",
        "Tailwind CSS",
        "MongoDb",
        "Redux",
      ],
    },
    {
      id: 2,
      // img: agcLogo,
      role: "Fullstack Web Developer",
      img: codesoft,
      certificateLink:"https://drive.google.com/file/d/1E3zd8H_O1_irmMV_20YLq0UKw8Ib3gLO/view?usp=drivesdk",
      company: "codesoft",
      date: "July 2023 - March 2024",
      desc: "Contributed to innovative projects as a Fullstack Engineer, leading both frontend and backend development using technologies such as HTML, CSS, JavaScript, PHP, SQL, Bootstrap, and ReactJS. Worked closely with the team to deliver responsive, high-performance web applications and improve user experience through seamless integration of various technologies.",
      skills: [
        "Redux",
        "JavaScript",
        "Tailwind CSS",
        "HTML",
        "CSS",
        "SQL",
      ],
    },
 
  ];
  
  export const education = [
    {
      id: 0,
      img: RGPV,
      school: "RGPV University, Bhopal",
      date: "At Present",
      grade: "7.99 CGPA",
      desc: "I am currently pursuing my Bachelor degree in Computer Science Engineering from RGPV University, Bhopal. My coursework includes advanced topics in software development, data science, and machine learning. I am actively involved in research projects that focus on innovative solutions in the field of computer science.",
      degree: "Bachelor of Computer Science Engineering  - B.Tach",
    },
    {
      id: 2,
      img: School,
      school: "Govt. Ex. H. S. School Nowgong, Madhya Pradesh",
      date: "Apr 2021 - March 2022",
      grade: "64.04%",
      desc: "I completed my class 12 education from Govt. Ex. H. S. School,  Nowgong, under the MP board, where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science.",
      degree: "MP(XII) - PCM with Computer Science",
    },
    {
      id: 3,
      img: School,
      school: "Govt. Ex. H. S. School Nowgong, Madhya Pradesh",
      date: "Apr 2019 - March 2020",
      grade: "83.75%",
      desc: "I completed my class 10 education from Govt. Ex. H. S. School Nowgong, Madhya Pradesh under the MP board, where I studied Science with Computer.",
      degree: "MP(X), Science with Computer Application",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "GitHub Profile Detective",
      description:
        "A powerful and user-friendly React.js application designed to uncover and showcase detailed GitHub profile information. Simply enter a GitHub username, and the app fetches comprehensive data, including profile stats, repositories, followers, and contributions. The intuitive interface ensures a seamless experience, making it a must-visit tool for developers and recruiters.",
      image: wonderlust,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "API"],
      github: "https://github.com/Amit7089/WonderlustProject.git",
      webapp: "https://wonderlustproject.onrender.com",
    },

    {
      id: 1,
      title: "Movie Recommendation App",
      description:
        "A React-based web application that provides movie recommendations based on different criteria, such as genres, user preferences, and popular trends. The intuitive design and smooth experience make it a go-to app for movie enthusiasts.",
      image: movierecLogo,
      tags: ["React JS", "API", "HTML", "CSS", "JavaScript"],
      github: "",
      webapp: "https://movie-recommendation-app-jet.vercel.app/",
    },
    {
      id: 2,
      title: "Amazon Clone",
      description:
        "A full-stack e-commerce web application that replicates key features of Amazon, including product listings, user authentication, shopping cart functionality, and order processing. Built using the HTML ,CSS Seamless shopping experience.",
      image: amazon_clone,
      tags: [ "HTML", "CSS", "JavaScript"],
      github: "",
      webapp: "https://amazon-cloneamit.vercel.app/",
    },
   

    {
      id: 5,
      title: "Learning Management System",
      description:
        "The official website for Learning Management System, a creative for Study Material. Built using React.js, Tailwind CSS, , it features visually appealing animations and a clean design to showcase the agency's services.",
      image: LMS,
      tags: ["REACT.JS", "TAILWIND CSS", "JavaScript", "Framer Motion"],
      github: "https://github.com/Amit7089/LMS.git",
      webapp: "https://lmsamit.vercel.app/"
    },
    
  ];  