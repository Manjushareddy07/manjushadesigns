/* ==========================================================================
   MANJUSHA DESIGNS — PORTFOLIO DATA ARCHITECTURE (REFINED)
   Senior Product Design & UX portfolio data layer with curated Playground.
   ========================================================================== */

const PORTFOLIO_DATA = {
  profile: {
    name: "Manjusha Reddy",
    brand: "Manjusha",
    role: "Product Designer",
    headline: "Product Designer who likes to make things make sense.",
    supportingText: "I design thoughtful digital experiences by combining UX thinking, visual design, technology, and curiosity.",
    email: "manjushareddy.design@gmail.com",
    links: {
      linkedin: "https://linkedin.com/in/manjusha-reddy",
      behance: "https://behance.net/manjushadesigns",
      figma: "https://figma.com/@manjushadesigns",
      github: "https://github.com/manjushadesigns"
    },
    aboutStory: "I'm a Computer Science student who found my sweet spot between technology, people, and visual design. I enjoy understanding why people struggle with digital products, turning messy problems into clear, structured experiences, and bringing visual creativity into interfaces. When I'm not in Figma, I'm usually painting, drawing mandalas, experimenting with bottle art, or building physical DIY crafts.",
    interests: ["Painting", "Mandala Art", "Bottle Painting", "DIY Crafts", "Sketching", "Visual Experimentation"]
  },

  selectedWork: [
{
  id: "supplix",
  number: "01",
  title: "SUPPLIX",
  subtitle: "B2B Supplier Discovery & Comparison Platform",
  description:
    "A B2B sourcing platform concept designed to help small retailers discover suppliers, compare key sourcing details, and make more confident purchasing decisions.",
  tags: ["Product Design", "UX Research", "UI Design"],
  image:"assets/images/Supplix_HighFi_CaseStudy_Mockup.jpg",

  caseStudy: {
    overview: {
      role: "Product Designer",
      timeline: "6 Weeks",
      tools: "Figma, FigJam"
    },

    problem:
      "Small and independent retailers often search across multiple platforms, supplier catalogs, social media, and messaging channels to find suitable wholesalers. Comparing prices, minimum order quantities, delivery timelines, locations, and supplier reliability can become a time-consuming and fragmented process.",

    users:
      "Small and independent retailers, including boutique owners, local store owners, and online sellers who regularly source products from wholesalers.",

    research:
      "I explored the supplier discovery and purchasing journey to understand where retailers experience friction when searching for wholesalers. The research focused on supplier discovery, product comparison, MOQ, pricing, delivery expectations, trust, and the effort involved in contacting multiple suppliers.",

    insights: [
      "Retailers need more than product prices to evaluate a supplier; MOQ, delivery time, location, and supplier credibility also influence purchasing decisions.",

      "Searching across multiple platforms makes it difficult to compare suppliers consistently because important information is often presented in different formats.",

      "Retailers need a quick way to shortlist promising suppliers before spending time contacting them or requesting samples."
    ],

    problemDefinition:
      "How might we create a more structured B2B sourcing experience that helps retailers discover relevant suppliers, compare important supplier details, and confidently shortlist the right options?",

    goals: [
      "Make supplier discovery faster and easier for small retailers.",
      "Provide a consistent way to compare important supplier and product information.",
      "Reduce the effort involved in shortlisting suppliers and initiating the next step."
    ],

    ia:
      "The information architecture was organized around four core areas: Supplier Discovery, Product & Supplier Comparison, Requests, and Supplier Tracking.",

    userFlow:
      "Search by product or category → Apply relevant filters → Explore supplier details → Add suppliers to comparison → Compare key parameters → Select a supplier → Initiate a request.",

    wireframes:
      "I explored multiple low-fidelity layouts to determine how supplier information, filters, product details, and comparison functionality could work together without overwhelming the user.",

    designDecisions: [
      {
        problem:
          "Comparing suppliers requires users to repeatedly switch between different supplier pages.",

        decision:
          "Introduced a comparison experience that allows users to shortlist suppliers and view their key details side-by-side.",

        why:
          "Keeping important parameters in one view reduces the need to remember information across multiple pages and makes supplier evaluation easier."
      },

      {
        problem:
          "Retailers may hesitate to consider unfamiliar suppliers when credibility information is difficult to identify.",

        decision:
          "Made supplier ratings, reviews, verification indicators, and relevant business information visible within supplier cards and detail views.",

        why:
          "Surfacing trust-related information earlier helps users evaluate suppliers before initiating a conversation or purchase."
      },

      {
        problem:
          "MOQ and delivery information can significantly affect whether a supplier is suitable for a retailer.",

        decision:
          "Highlighted important sourcing parameters such as MOQ, pricing, location, and estimated delivery information within the supplier and product experience.",

        why:
          "Presenting these details together helps retailers quickly determine whether a supplier fits their requirements."
      }
    ],

    highFidelity:
      "Translated the validated structure into a high-fidelity SaaS-style interface in Figma, focusing on clear information hierarchy, structured data presentation, consistent components, responsive layouts, and accessible visual contrast.",

    prototype:
      "Created an interactive Figma prototype connecting the key discovery, filtering, supplier evaluation, comparison, and request flows.",

    testing:
      "Reviewed the prototype and interaction flow to identify usability issues and refine the hierarchy, comparison experience, navigation, and key interaction states before finalizing the high-fidelity screens.",

    finalSolution:
      "Supplix is a B2B supplier discovery and comparison platform concept that brings supplier search, structured information, comparison, and supplier evaluation into a more focused sourcing experience.",

    learnings:
      "Supplix taught me how to approach a complex B2B problem where users need to process a large amount of information before making a decision. I learned the importance of information hierarchy, progressive disclosure, comparison patterns, and designing trust into data-heavy product experiences."
  }
},

    {
  id: "college-erp",

  number: "02",

  title: "COLLEGE ERP REDESIGN",

  subtitle: "Redesigning a complex university ERP into a clearer, student-first experience.",

  description:
    "Redesigned the KLERP student portal to reduce navigation complexity, surface the information students use most, and create a more intuitive academic experience centered around timetable, subject-wise attendance, academic performance, and essential student services.",

  tags: ["UX Research", "UX/UI Design", "Information Architecture"],

  image: "assets/images/KLERP_Timetable_Case_Study_Hero.jpg",

  caseStudy: {

    overview: {
      role: "UX Researcher & UI Designer",
      timeline: "4 Weeks",
      tools: "Figma, FigJam, Google Forms"
    },

    problem:
      "The existing KLERP ERP contains a large number of features presented through a long, unstructured navigation menu. Students often have to search through multiple sections to access frequently used information such as attendance, timetable, internal marks, exams, and fee details. Research also revealed frustrations with CAPTCHA, slow loading, repeated semester selection, intrusive notifications, server issues, and limited profile editing.",

    users:
      "University students who regularly use the ERP to check attendance, timetables, internal marks, exam information, CGPA, fee payments, and other academic and campus services.",

    research:
      "Conducted a survey with 16 students to understand how they use the ERP, what information they look for most often, and where they experience frustration. The research showed that 68.8% of students use the ERP multiple times a day, while timetable and attendance were among the most frequently accessed features.",

    insights: [

      "Students frequently rely on the ERP for attendance and timetable information, making these two of the most important dashboard priorities.",

      "93.8% of students wanted timetable information immediately on the dashboard.",

      "81.3% wanted attendance information immediately on the dashboard, while 100% found subject-wise and overall attendance visibility useful.",

      "Students found the long list of ERP modules difficult to navigate and wanted a simpler, more organized interface.",

      "Students expressed frustration with CAPTCHA, slow loading, repeated semester selection, notification prompts, server issues, and the lack of profile editing."
    ],

    problemDefinition:
      "How might we redesign the KLERP ERP into a simpler, more intuitive student portal that helps students access their most important academic information quickly while reducing navigation complexity?",

    goals: [

      "Prioritize high-frequency student tasks such as attendance, timetable, internal marks, exams, and fees.",

      "Reduce cognitive load by reorganizing the existing navigation into clear, priority-based categories.",

      "Make subject-wise attendance easier to understand by clearly showing each subject against the 85% attendance requirement.",

      "Create a dashboard that gives students important academic information at a glance instead of making them search through multiple modules.",

      "Improve the overall usability, consistency, accessibility, and visual hierarchy of the ERP."
    ],

    ia:
      "Restructured the long, feature-heavy sidebar into priority-based categories: Home, Academics, Career & CRT, Finance, Campus, and Services, with Profile, Settings, and Help & Support separated as secondary account actions.",

    userFlow:
      "Student Login → Dashboard → View Today's Schedule → Check Subject-wise Attendance → Explore Academic Information → Access Exams, Fees, and Other Services.",

    wireframes:
      "Created low-fidelity wireframes to explore a simplified information architecture, dashboard hierarchy, subject-wise attendance presentation, timetable structure, and priority-based navigation.",

    designDecisions: [

      {
        problem:
          "Students had to navigate through a long list of ERP modules to find frequently used academic information.",

        decision:
          "Reorganized the navigation into priority-based categories such as Academics, Career & CRT, Finance, Campus, and Services.",

        why:
          "Grouping related features reduces cognitive load and makes frequently used tasks easier to discover."
      },

      {
        problem:
          "Students needed quick access to timetable information, with 93.8% specifically requesting it on the dashboard.",

        decision:
          "Made Today's Schedule and the next class prominent dashboard elements, with a dedicated timetable experience for detailed weekly planning.",

        why:
          "Students can understand what they have next without opening a separate module first."
      },

      {
        problem:
          "Attendance needs to be evaluated subject by subject, with an 85% attendance requirement.",

        decision:
          "Designed a subject-wise attendance system showing each subject's percentage, attended classes, progress toward the 85% requirement, and attention status.",

        why:
          "Students can immediately identify which subjects are on track and which ones require attention instead of relying on a misleading single overall percentage."
      },

      {
        problem:
          "The existing dashboard prioritized information such as journals, awards, workshops, and projects instead of students' most frequently used academic information.",

        decision:
          "Redesigned the dashboard around timetable, subject-wise attendance, academic performance, upcoming exams, fee status, and quick actions.",

        why:
          "The dashboard now reflects actual student needs identified through research rather than treating every ERP feature as equally important."
      },

      {
        problem:
          "Students reported frustration with repeated semester selection and unnecessary notification prompts.",

        decision:
          "Introduced persistent academic context and more purposeful notification patterns.",

        why:
          "Reducing repetitive actions makes common ERP tasks faster and less frustrating."
      },

      {
        problem:
          "Students reported that personal information could not be easily edited.",

        decision:
          "Redesigned the profile experience with a clear edit mode, editable fields, validation, save, and cancel actions.",

        why:
          "Students should be able to manage their information clearly while maintaining appropriate university data controls."
      }
    ],

    highFidelity:
      "Developed a modern student-focused interface with a clean visual hierarchy, university-inspired blue and purple accents, accessible typography, consistent components, responsive layouts, and clear academic information patterns.",

    prototype:
      "Created an interactive prototype connecting the key student journey from login to dashboard, attendance, timetable, academic information, exams, fees, and profile.",

    testing:
      "The initial research identified the major usability issues and informed the redesign priorities. The next validation phase will test whether students can find key information faster, understand subject-wise attendance more easily, and navigate the reorganized information architecture with less effort.",

    finalSolution:
      "A redesigned KLERP experience that transforms a feature-heavy university ERP into a clearer student command center. The new experience prioritizes the information students use most, simplifies navigation, makes subject-wise attendance easier to understand, and reduces unnecessary steps across common academic tasks.",

    learnings:
      "This project taught me that redesigning an existing enterprise product is not simply about making the interface look modern. The biggest improvements came from understanding what students actually use, identifying where the existing information architecture created friction, and prioritizing clarity over adding more features."
  }
},
    {
  id: "simplpay",
  number: "03",
  title: "SIMPLPAY",
  subtitle: "Making digital payments simpler, clearer, and easier to navigate.",
  description: "A collaborative payment experience designed to simplify everyday digital transactions through a clear user flow, focused interface, and intuitive payment states.",

  tags: ["UI/UX Design", "Secondary Research", "Team Project"],

  image: "assets/images/simplpay_case_study_mockup_1920x1080.jpg",

  caseStudy: {

    overview: {
      role: "UI/UX Designer",
      timeline: "Team Project",
      tools: "Figma"
    },

    problem: "Digital payment experiences can become overwhelming when essential actions, transaction details, and payment states are not presented with enough clarity. SimplPay explores a more straightforward experience for completing and understanding everyday digital payments.",

    users: "People who regularly use digital payment applications and need a simple, predictable way to initiate payments, review transaction details, and understand payment outcomes.",

    research: "Conducted secondary research to understand existing digital payment experiences, common interaction patterns, and usability opportunities across payment applications. The research helped inform the team's design direction and interface decisions.",

    insights: [
      "Payment interfaces should make the primary action immediately clear and easy to access.",
      "Users need clear feedback during different stages of a transaction.",
      "Success and failure states should communicate the outcome instantly and provide an obvious next step.",
      "Transaction information should be organized so users can quickly understand what happened."
    ],

    problemDefinition: "How might we create a simpler digital payment experience that makes essential actions and transaction outcomes easy to understand?",

    goals: [
      "Create a clear and intuitive payment experience.",
      "Reduce unnecessary complexity across key payment interactions.",
      "Provide clear visual feedback for different transaction states.",
      "Maintain a consistent and approachable interface across the product."
    ],

    ia: "Structured the experience around essential payment actions, transaction information, and clear system feedback.",

    userFlow: "Open App → Sign In → Home → Initiate Payment → Enter Payment Details → Confirm Payment → Success / Failure",

    wireframes: "Explored the structure and hierarchy of key payment screens before moving into the high-fidelity interface.",

    designDecisions: [
      {
        problem: "Payment experiences can become confusing when primary actions compete with secondary information.",
        decision: "Prioritized the main payment actions and kept supporting information visually secondary.",
        why: "Creates a clearer hierarchy and helps users complete transactions with less cognitive effort."
      },

      {
        problem: "Users need immediate confirmation after completing a payment.",
        decision: "Designed distinct success and failure states with prominent visual feedback.",
        why: "Allows users to understand the transaction outcome immediately and know what to do next."
      },

      {
        problem: "Different screens can feel disconnected when visual patterns are inconsistent.",
        decision: "Maintained consistent components, spacing, colors, and interaction patterns across the high-fidelity screens.",
        why: "Creates a more cohesive and predictable product experience."
      }
    ],

    highFidelity: "Contributed to the high-fidelity design of selected SimplPay screens, translating the team's design direction into polished interfaces with consistent visual hierarchy, components, and payment states.",

    prototype: "Contributed to connecting the key payment screens into a coherent product flow, including payment interactions and transaction outcome states.",

    testing: "The project focused on collaborative design exploration and research-driven decisions rather than formal usability testing.",

    finalSolution: "SimplPay presents a streamlined digital payment experience with a clear visual hierarchy, focused payment interactions, and distinct transaction feedback states.",

    learnings: "Working on SimplPay as a team project strengthened my understanding of collaborative product design, research synthesis, and maintaining visual consistency while contributing to high-fidelity screens."
  }
}
  ],

  howIWork: [
    { step: "01", name: "Understand", desc: "Deconstruct the core problem, user needs, business objectives, and constraints." },
    { step: "02", name: "Define", desc: "Synthesize research into actionable problem statements, user journeys, and Information Architecture." },
    { step: "03", name: "Explore", desc: "Sketch divergent ideas, low-fi wireframes, and test architectural alternatives." },
    { step: "04", name: "Design", desc: "Craft pixel-precise design systems, UI components, interaction states, and responsive flows." },
    { step: "05", name: "Test", desc: "Validate prototypes with real users, gather feedback, and iterate before handoff." }
  ],

  playground: [
    {
      id: "art-mandala",
      category: "Art",
      type: "Mandala Studies",
      title: "Intricate Mandala Geometries",
      desc: "Exploring radial symmetry, repetition, fine-line ink control, and visual rhythm.",
      image: "assets/images/painting_abstract.jpg",
      badge: "Mandala Art"
    },
    {
      id: "art-bottle",
      category: "Art",
      type: "Bottle Art",
      title: "Hand-Painted Glass Bottles",
      desc: "Upcycled glass experiments exploring vibrant acrylic blending, dot work, and light reflection.",
      image: "assets/images/painting_botanical.jpg",
      badge: "Bottle Painting"
    },
    {
      id: "art-sunset",
      category: "Art",
      type: "Painting",
      title: "Lavender Golden Hour",
      desc: "Expressive landscape on linen canvas exploring sunset light and heavy palette knife texture.",
      image: "assets/images/painting_sunset.jpg",
      badge: "Acrylic Canvas"
    },
    {
      id: "art-botanica",
      category: "Art",
      type: "Painting",
      title: "Tropical Botanica & Gold Leaf",
      desc: "Lush botanical gouache study with delicate hand-applied gold leaf highlights on deckled paper.",
      image: "assets/images/painting_botanical.jpg",
      badge: "Gouache"
    },
    {
      id: "exp-ai-ux",
      category: "Experiments",
      type: "UI / AI Concept",
      title: "CanvasAI Copilot Interface",
      desc: "Spatial prompt crafting and generative design assistant interface exploring human-AI co-creation.",
      image: "assets/images/supplix_hero.jpg",
      badge: "AI + UX"
    },
    {
      id: "exp-kinetic",
      category: "Experiments",
      type: "Visual Studies",
      title: "Kinetic Typography Posters",
      desc: "Interactive web posters mapping variable font axes to cursor velocity and spring physics.",
      image: "assets/images/finflow_mockup.jpg",
      badge: "Creative Code"
    },
    {
      id: "exp-sketches",
      category: "Experiments",
      type: "Sketches",
      title: "Daily Visual Notes & Doodles",
      desc: "Quick character sketches, icon concept ideations, and micro-interaction storyboards.",
      image: "assets/images/painting_abstract.jpg",
      badge: "Sketches"
    },
    {
      id: "diy-journal",
      category: "DIY",
      type: "Handmade",
      title: "Hand-Bound Leather Journal",
      desc: "Custom 240-page landscape sketchbook bound with waxed linen thread and French-link stitching.",
      image: "assets/images/painting_sunset.jpg",
      badge: "Bookbinding"
    },
    {
      id: "diy-mug",
      category: "DIY",
      type: "Craft",
      title: "Wheel-Thrown Ceramic Studio Mug",
      desc: "Speckled stoneware coffee mug with custom thumb-rest handle and pastel glaze.",
      image: "assets/images/painting_botanical.jpg",
      badge: "Ceramics"
    },
    {
      id: "diy-lamp",
      category: "DIY",
      type: "Physical Experiment",
      title: "Origami Geometric Studio Lamp",
      desc: "Faceted geometric lampshade folded from heavy watercolor paper casting architectural ambient shadows.",
      image: "assets/images/painting_abstract.jpg",
      badge: "Origami"
    }
  ],

  skillsCategorized: {
    uxProduct: [
      "User Research",
      "User Flows",
      "Information Architecture",
      "Problem Solving",
      "Wireframing",
      "Usability Testing",
      "UX Strategy"
    ],
    uiVisual: [
      "Visual Design",
      "Design Systems",
      "Prototyping",
      "Responsive Design",
      "Interaction Design"
    ],
    tools: [
      "Figma",
      "FigJam",
      "Canva",
      "UXPressia",
      "Notion"
    ],
    technical: [
      "HTML",
      "CSS",
      "JavaScript",
      "React"
    ]
  }
};
