// src/data/project.js

export const projectsData = [
  {
  id: 1,
  title: "ARKIVA",
  category: "Apps & Web",

  role: [
    "System Analyst",
    "UI/UX Designer",
    "Product Designer"
  ],

  techtools: [
    "Figma",
    "FigJam",
    "Draw.io"
  ],

  descCover:
    "A digital archive management system designed to modernize manual archival processes through user-centered design, system analysis, and intuitive information architecture.",

  gallery: [
    "/images/arkiva1.jpg",
    "/images/arkiva2.jpg",
    "/images/arkiva3.jpg",
    "/images/arkiva4.jpg",
    "/images/arkiva5.jpg"
  ],

  githubLink: null,
  liveLink: null,

  descTitle1: "Project Background",

  desc1:
    "ARKIVA was developed to address the challenges of manual archive management within government institutions. The project focuses on simplifying document retrieval, improving archive organization, and supporting the transition toward a digital archival system. The solution was designed using a user-centered approach to ensure that both administrative workflows and user experience aligned with organizational needs.",

  descTitle2: "Design & Analysis Process",

  desc2: `1. Conducted user research and requirement gathering to understand archival workflows and operational challenges.
          2. Defined system requirements through user personas, user journeys, role matrices, and priority matrices.
          3. Produced comprehensive system documentation, including use case diagrams, activity diagrams, DFDs, and class diagrams.
          4. Designed the information architecture and interaction flow to simplify archive searching and management.
          5. Created wireframes and high-fidelity UI designs for 11 core system features, emphasizing usability and efficient navigation.`,

  descTitle3: "Project Snapshot",

  desc3: `• Government digital transformation case study
          • User Research & Requirement Analysis
          • User Journey & User Persona
          • Information Architecture
          • Use Case, DFD & Class Diagram
          • Wireframing & High-Fidelity UI Design
          • 11 Core Features Designed
          • Fast archive search experience
          • User-Centered Design approach`
},
  {
  id: 2,
  title: "Ayam Geprek Delivery System",
  category: "Apps & Web",

  role: [
    "UI/UX Researcher",
    "UI/UX Designer",
  ],

  techtools: [
    "Figma",
    "Laravel",
    "WhatsApp Bot",
    "Midtrans QRIS"
  ],

  descCover:
    "A delivery ordering system that connects a WhatsApp Bot, E-Menu, and Admin Dashboard into one integrated flow, from incoming orders to sales reports.",

  gallery: [
    "/images/GS1.png",
    "/images/GS2.png",
    "/images/GS3.png",
    "/images/GS4.png",
    "/images/GS5.png",
    "/images/GS6.png",
    "/images/GS7.jpg",
    "/images/GS8.jpg",
    "/images/GS9.jpg",
    "/images/GS10.jpg",
    "/images/GS11.jpg"
  ],

  githubLink: "https://github.com/aoefiles/OMS-AyamGeprek",
  liveLink: null,

  descTitle1: "Project Background",

  desc1:
    "Manual ordering through chat requires sellers to reply to customers one by one, which risks missed orders and unorganized transaction records. This project connects a WhatsApp Bot, an E-Menu, and an Admin Dashboard so customers can order without installing an app, while sellers manage every order in a more structured way.",

  descTitle2: "System Flow",

  desc2: `1. Customers message the store's WhatsApp number and receive an automatic reply with the E-Menu link.

2. Customers choose menu items, set quantities, and enter their delivery address and location.

3. Customers review the order and pay via QRIS or Cash on Delivery.

4. The WhatsApp Bot sends order status updates, from payment and cooking to delivery.

5. Sellers manage orders, menus, and transaction records through the Admin Dashboard.`,

  descTitle3: "Project Snapshot",

  desc3: `• WhatsApp Bot with Automatic Replies & Status Updates
• E-Menu with Delivery Location Pinpoint
• QRIS & Cash on Delivery Payment
• Order & Transaction Management
• Menu & Category Management
• Sales Analytics Dashboard
• PDF & Excel Report Export`
},
  {
  id: 3,
  title: "Concert Lineup Optimization",
  category: "Data & ML",

  role: [
    "Machine Learning Engineer",
    "Algorithm Developer"
  ],

  techtools: [
    "Python",
    "Genetic Algorithm",
    "Pandas",
    "NumPy",
    "Matplotlib"
  ],

  descCover:
    "An optimization system that generates the ideal concert lineup by balancing artist popularity, audience energy flow, and headliner placement using Genetic Algorithm.",

  gallery: [
    "/images/lineup1.jpg"
  ],

  githubLink: "https://github.com/aoefiles/Optimasi-LineUp-Konser-Musik",
  liveLink: "https://concert-harmony-engine.lovable.app/",

  descTitle1: "Project Background",

  desc1:
    "Inspired by real-world music festivals, this project explores how optimization algorithms can support event organizers in arranging artist schedules. Instead of manually determining the performance order, the system evaluates thousands of possible combinations to find a lineup that maximizes audience engagement while satisfying scheduling constraints.",

  descTitle2: "Optimization Process",

  desc2: `1. Collected and enriched artist data from Spotify, SongBPM, and festival references.
2. Defined multiple optimization criteria including popularity, energy level, tempo, and headliner placement.
3. Designed a multi-objective fitness function to evaluate lineup quality.
4. Applied a Genetic Algorithm with 100 individuals and 300 generations to search for the optimal solution.
5. Compared fitness progression across generations and validated the final lineup against predefined constraints.`,

  descTitle3: "Project Snapshot",

  desc3: `• 31 artists across 3 festival days
• Multi-objective optimization
• 100 population size
• 300 evolutionary generations
• 80% crossover rate
• 10% mutation rate
• 100% headliner placement accuracy
• 100% constraint satisfaction`
},
  {
  id: 4,
  title: "Pro.Log",
  category: "Apps & Web",

  role: [
    "Product Designer",
    "Product Strategist",
    "UI/UX Designer"
  ],

  techtools: [
    "Figma",
    "FigJam",
    "Canva",
    "Notion"
  ],

  descCover:
    "A productivity-sharing platform concept designed to encourage users to document and share their daily progress through visual templates and social interaction.",

  gallery: [
    "/images/prolog1.jpg",
    "/images/prolog2.jpg",
    "/images/prolog3.jpg",
    "/images/prolog4.jpg",
    "/images/prolog5.jpg",
    "/images/prolog6.jpg",
    "/images/prolog7.jpg"
  ],

  githubLink: "https://github.com/aoefiles/prolog-app",
  liveLink: "https://your-prolog.vercel.app/",

  descTitle1: "Product Discovery",

  desc1:
    "Pro.Log was initiated from a simple question: why are fitness activities easy to share, while daily productivity often remains invisible? This project explores how social interaction and visual storytelling can motivate people to consistently document their progress. Through market research and competitor analysis, I identified an opportunity to create a platform focused on productivity sharing rather than activity tracking.",

  descTitle2: "Design Process",

  desc2: `1. Conducted comparative analysis of Strava, BeReal, and Locket to identify market gaps and unique value propositions.

2. Defined product vision, target users, and core platform positioning.

3. Designed user flow and interaction scenarios for the early-stage product experience.

4. Created low-fidelity wireframes and high-fidelity UI designs for four primary application pages.

5. Developed the visual identity, logo, brand guidelines, and copywriting to establish a consistent product personality.`,

  descTitle3: "Project Snapshot",

  desc3: `• Product Discovery & Market Research
          • Competitor Analysis
          • Product Positioning
          • User Flow Design
          • Wireframing & UI Design
          • Branding & Visual Identity
          • UX Copywriting
          • Intellectual Property (HKI) Registration`
},
  {
  id: 5,
  title: "Food Demand Forecasting",
  category: "Data & ML",

  role: [
    "Machine Learning Engineer",
    "Data Analyst"
  ],

  techtools: [
    "Python",
    "Pandas",
    "NumPy",
    "Scikit-Learn",
    "XGBoost",
    "Matplotlib"
  ],

  descCover:
    "An end-to-end machine learning project that transforms over 456K historical food orders into demand forecasts and operational insights for inventory planning.",

  gallery: [
    "/images/food1.jpg",
    "/images/food2.jpg",
    "/images/food3.jpg",
    "/images/food4.jpg",
    "/images/food5.jpg",
    "/images/food6.jpg",
    "/images/food7.jpg",
    "/images/food8.jpg",
    "/images/food9.jpg"
  ],

  githubLink: "https://github.com/aoefiles/food-demand-prediction-using-machine-learning",
  liveLink: null,

  descTitle1: "Project Background",

  desc1:
    "This project explores how historical ordering data can be transformed into actionable demand forecasts. Using more than 456,000 transactions across 77 fulfillment centers and 51 menu items, I developed an end-to-end machine learning workflow that focuses not only on prediction accuracy, but also on understanding the factors influencing customer demand.",

  descTitle2: "Analytics Workflow",
  desc2: `1.Collected and merged multiple datasets into a unified analytical dataset.
          \n 2.Performed data cleaning, exploratory data analysis (EDA), and statistical exploration.
          \n 3.Engineered seven new features including promotion, pricing, discount, and temporal variables.
          \n 4.Compared Random Forest and XGBoost models.
          \n 5.Evaluated model performance and generated business insights.`,
 
  descTitle3: "Project Highlights",
  desc3: `• 456,548 historical order records
          • 77 fulfillment centers
          • 51 menu categories
          • End-to-end data preparation pipeline
          • Feature Engineering
          • Model Comparison (Random Forest & XGBoost)
          • Business-oriented demand forecasting
          • Inventory planning insights`
  },
  {
  id: 6,
  title: "NusaKids",
  category: "Apps & Web",

  role: [
    "UI/UX Designer",
    "Mobile Developer"
  ],

  techtools: [
    "Figma",
    "Flutter",
    "Dart",
    "Canva"
  ],

  descCover:
    "A mobile storytelling application that introduces Indonesian folklore through engaging illustrations, interactive reading experiences, and child-friendly interface design.",

  gallery: [
    "/images/nusakids1.jpg",
    "/images/nusakids2.jpg",
    "/images/nusakids3.jpg",
    "/images/nusakids4.jpg",
    "/images/nusakids5.jpg",
    "/images/nusakids6.jpg"
  ],

  githubLink: "https://github.com/aoefiles/NusaKidsApp",
  liveLink: null,

  descTitle1: "Project Background",

  desc1:
    "NusaKids is a mobile application designed to make Indonesian folklore more engaging and accessible for children. The project combines visual storytelling, intuitive navigation, and interactive learning to encourage young users to explore local culture through a fun digital experience.",

  descTitle2: "Design Process",

  desc2: `1. Defined the application's learning objectives and target users.

2. Designed a child-friendly user interface with simple navigation and engaging visual elements.

3. Created original illustrations inspired by Indonesian folklore to strengthen storytelling.

4. Designed user flows and interactions for reading stories and exploring educational content.

5. Collaborated on the mobile application prototype developed using Flutter and Dart.`,

  descTitle3: "Project Snapshot",

  desc3: `• Mobile Application Design
• Child-Centered UI/UX
• Digital Storytelling
• Custom Illustration
• User Flow Design
• Interactive Reading Experience
• 4 Core Features
• Flutter Prototype`
}

];