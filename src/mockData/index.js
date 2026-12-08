import {
  biocollection,
  fmsLogo,
  prana,
  profile,
  shop,
  sports,
} from "../assets/image";

export const main = {
  name: "Shivam Gupta",
  description:
    "Senior Software Engineer with 7+ years of experience specializing in React Native, Expo, React.js, TypeScript, Angular.js and Node.js. I build scalable mobile and web applications across healthcare, fintech, e-commerce, and real-time platforms, with a focus on payment integrations, native mobile capabilities, CI/CD automation, and automated testing.",
  image: "profilepic.jpg",
  bio: "I am a Senior Software Engineer focused on turning complex product requirements into reliable, high-performance digital experiences. I have led development and delivery of 9+ production applications, built 20+ reusable UI components, and collaborated with cross-functional teams across the full product lifecycle. I enjoy technical leadership, mentoring engineers, and improving application quality through thoughtful architecture, automated testing, and continuous delivery.",
  contactmessage:
    "Here is where you should write your message to readers to have them get in contact with you.",
  email: "shivam.software.eng@gmail.com",
  phone: "+91 8320681757",
  profilepic: profile,
  github: "https://github.com/ShivamGupta1310/Shivam-CV",
  project: "https://github.com/ShivamGupta1310/Shivam-Gupta-CV",
  address: {
    street: "Chandkheda",
    city: "Ahmedabad",
    state: "Gujarat",
    zip: "India",
  },
  social: [
    {
      name: "Linked In",
      url: "https://www.linkedin.com/in/shivam-gupta-39b992148",
      className: "fa fa-linkedin",
    },
    {
      name: "Github",
      url: "https://github.com/ShivamGupta1310/Shivam-CV",
      className: "fa fa-github",
    },
  ],
  resume: {
    skillmessage: "A practical toolkit spanning product engineering, native mobile development, cloud delivery, and quality automation.",
    achievements: [
      "Led development and delivery of 9+ production applications across React Native and React.js.",
      "Built 20+ reusable UI components, reducing development time for new features by approximately 30%.",
      "Implemented Stripe, Apple Pay, and Google Pay integrations for mobile transactions and subscriptions.",
      "Integrated Zoom SDK, Google Fit, and Apple HealthKit for video consultations and health platforms.",
      "Achieved 80%+ automated test coverage using Jest and supported debugging with AI-assisted development tools.",
    ],
    additionalInfo: {
      title: "Electric Bill Split",
      description: "Published personal application available on the Google Play Store.",
      url: "https://play.google.com/store/apps/details?id=com.shivamGupta.electricbillsplit",
    },
    education: [
      {
        school: "GLS University",
        degree: "Master of Computer Applications (MCA)",
        graduated: "2019",
        description: "",
      },
      {
        school: "Gujarat University",
        degree: "Bachelor of Computer Applications (BCA)",
        graduated: "2017",
        description: "",
      },
    ],
    work: [
      {
        company: "TatvaSoft Technologies",
        title: "Senior Software Engineer",
        years: "July 2019 - Present",
        description: "Led and coordinated a 5-member development team, managed end-to-end application delivery and production releases, reviewed pull requests, maintained coding standards, supported technical estimation and requirement analysis, and mentored engineers across debugging and performance optimization.",
      },
    ],
    skills: [
      {
        name: "React.js",
        level: "90",
      },
      {
        name: "Tailwind CSS",
        level: "90",
      },
      {
        name: "React Native",
        level: "80",
      },
      {
        name: "TypeScript",
        level: "90",
      },
      {
        name: "Redux & Redux-Saga",
        level: "80",
      },
      {
        name: "In-App Purchases & Payments",
        level: "80",
      },
      {
        name: "REST & GraphQL APIs",
        level: "80",
      },
      {
        name: "Node.js & AWS",
        level: "80",
      },
      {
        name: "Zoom SDK, Google Fit & HealthKit",
        level: "80",
      },
      {
        name: "Biometrics & SQLite",
        level: "80",
      },
      {
        name: "Testing & Performance",
        level: "80",
      },
    ],
    tools: [
      {
        name: "GitHub Actions",
        level: "100",
      },
      {
        name: "Git",
        level: "90",
      },
      {
        name: "Jest & Detox",
        level: "90",
      },
      {
        name: "Android Studio & Xcode",
        level: "90",
      },
      {
        name: "Firebase & App Center",
        level: "80",
      },
      {
        name: "Jira",
        level: "80",
      },
      {
        name: "CI/CD & Release Management",
        level: "80",
      },
    ],
  },
  portfolio: {
    projects: [
      {
        title: "Hospital Management & Healthcare Platform",
        frontend: "React.js, React Native",
        backend: "Binah SDK, Zoom SDK, Stripe",
        points: [
          "Led end-to-end delivery activities, including client communication, coordination, and release management.",
          "Implemented multi-role user management and a dynamic assessment system.",
          "Integrated facial scanning to generate health scores and support consultation recommendations.",
          "Enabled doctor video consultations through Zoom SDK, including generation and sharing of consultation reports.",
          "Integrated Stripe payments, subscription management, and in-app purchases.",
          "Optimized performance through efficient state management, memoization, and rendering optimization.",
          "Implemented offline-first functionality using SQLite, local data persistence, connectivity monitoring, and automatic synchronization.",
        ],
        logo: prana,
        url: null,
      },
      {
        title: "Fuel Management System",
        frontend: "React.js, React Native, TypeScript",
        backend: "Redux Thunk, REST APIs, GitHub Actions",
        points: [
          "Developed responsive dashboards to track fuel data across multiple operational units.",
          "Implemented secure authentication using OTP, biometric login, and two-factor authentication.",
          "Built reusable components for dashboards, tables, forms, filters, authentication, and reporting workflows.",
          "Implemented line, pie, and bar charts with report exports in PNG, CSV, and PDF formats.",
          "Maintained CI/CD pipelines using GitHub Actions and Microsoft App Center with automated tests and code-quality checks.",
        ],
        logo: fmsLogo,
      },
      {
        title: "Sports Engagement Platform",
        frontend: "React Native, TypeScript, Redux",
        backend: "REST APIs, WebSockets, Jest",
        points: [
          "Developed a real-time sports platform supporting live match updates and tournament management.",
          "Implemented a video player with portrait and landscape full-screen support.",
          "Built team creation, match scheduling, scorecard management, and an interactive stadium simulation feature.",
          "Implemented personalized user profiles and recommendation features.",
          "Achieved 80%+ unit test coverage using Jest.",
        ],
        logo: sports,
      },
      {
        title: "Bio Collection Application",
        frontend: "React Native, Facebook/Google Auth",
        backend: "GraphQL, Jest, Biometrics",
        points: [
          "Built the application foundation for scalable data-collection workflows.",
          "Implemented social login, face-based biometric login, and barcode scanning for sample collection.",
          "Designed workflows supporting franchises, sub-franchises, and laboratories.",
          "Enabled laboratories to collect samples, conduct tests, and digitally share reports with stakeholders.",
        ],
        logo: biocollection,
      },
      {
        title: "GoShop – E-commerce Platform",
        frontend: "React.js, Node.js",
        backend: "REST APIs, AWS Serverless, AWS Lambda",
        points: [
          "Built an e-commerce web platform with product catalog, search, filters, cart, and wishlist functionality.",
          "Implemented checkout, multiple payment options, order tracking, and order history.",
          "Developed Tap & Win and Spin & Win features using AWS Lambda and serverless configuration.",
          "Implemented backend game-processing logic using Node.js and serverless.yml.",
        ],
        logo: shop,
      },
    ],
  },
};
