import { FAQItem, BootcampModule } from "./types";

export const BOOTCAMP_MODULES: BootcampModule[] = [
  {
    id: 1,
    title: "AI Foundations",
    description: "What AI is, its history, and how modern large language models actually work under the hood.",
    details: [
      "History of artificial intelligence & computing landmarks",
      "Demystifying neural networks, machine learning, and training data",
      "How LLMs process and predict words (tokens, parameters)",
      "Prompt engineering basics and effective dialogue structuring"
    ]
  },
  {
    id: 2,
    title: "Living Responsibly with AI",
    description: "Spotting deepfakes, AI ethics, biases, and ensuring digital safety in an automated world.",
    details: [
      "Identifying deepfakes, synthetic voices, and manipulated media",
      "The ethics of training data, digital copyright, and intellectual property",
      "Understanding bias, algorithmic fairness, and data privacy limits",
      "Digital safety and building a constructive, ethical digital footprint"
    ]
  },
  {
    id: 3,
    title: "Studying Smarter with AI",
    description: "Boosting productivity, organizing study schedules, and learning faster without losing critical thinking.",
    details: [
      "Using AI as a personalized, hyper-intelligent tutor for any subject",
      "Summarization techniques and quick semantic search strategies",
      "Constructive brainstorming and planning study schedules",
      "Maintaining critical thinking, fact-checking, and academic integrity"
    ]
  },
  {
    id: 4,
    title: "Content Creation with AI",
    description: "Unlocking creative abilities by generating high-quality images, video, music, and copywriting.",
    details: [
      "Generating advanced visual art and graphic assets with AI models",
      "Drafting copy, scripts, and promotional campaigns",
      "Simple AI audio and background track generation",
      "Assembling multi-modal media presentations and storyboards"
    ]
  },
  {
    id: 5,
    title: "Building with AI",
    description: "Taking ideas into production — building custom bots, agents, automated workflows, and functional web applications.",
    details: [
      "Building custom GPTs and fine-tuned workspace assistants",
      "Designing automated workflows using simple low-code services",
      "Rapid web app prototyping (React, single-page sites)",
      "Deploying a functional capstone project onto the web"
    ]
  }
];

export const CAPSTONE_ITEMS = [
  {
    title: "Certificate of Completion",
    description: "A formal credential signed by Mirakle Gaase, verifying their completion of the full curriculum and hours."
  },
  {
    title: "Live Capstone Project",
    description: "A fully functional AI-powered web app, chatbot, or creative portfolio presented live to parents and peers on the final day."
  },
  {
    title: "Personal AI Toolkit",
    description: "An organized suite of free tools, templates, custom prompt frameworks, and cheat sheets to keep growing after the program."
  },
  {
    title: "Post-Bootcamp Mentorship",
    description: "Exclusive access to a private monthly alumni follow-up community for guidance, troubleshooting, and continuous learning."
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Is this program run by an official school or institution?",
    answer: "No. Onboard 1.0 is an independently organized, community-centric program designed and led personally by Mirakle Gaase. It relies on his professional credibility as an AI Solutions Designer, philosophy degree, media leadership at RCN Global, and board position at Special Star Schools, alongside trusted adult supervision."
  },
  {
    question: "Does my child need to bring a laptop?",
    answer: "A laptop is highly preferred and recommended so they can actively write code and build applications. If a laptop is absolutely unavailable, families are strongly encouraged to borrow one for the duration. A smartphone is accepted as a fallback, but a laptop offers the best hands-on experience."
  },
  {
    question: "Where exactly is the venue in Makurdi?",
    answer: "The bootcamp will take place at a secure, accessible central venue in the Makurdi area. To maintain strict participant security and administrative order, the exact street address and venue name are sent directly to registered and confirmed families 5 days before the program starts."
  },
  {
    question: "How is student safety and supervision managed?",
    answer: "We maintain strict supervision guidelines. Teens are never left alone with a single adult. Multiple responsible, pre-screened adult supervisors will be present at the venue during all hours (9:00 AM – 1:00 PM, Monday to Friday) to guarantee a secure learning environment."
  },
  {
    question: "What is the policy on refunds?",
    answer: "All registration payments are final and non-refundable. Since seats are limited and materials are prepared in advance, we do not offer refunds under any circumstances, including absence, partial attendance, scheduling conflicts, or withdrawal. Please confirm availability before transferring fees."
  },
  {
    question: "How do I make payment and confirm my spot?",
    answer: "Payment is processed via direct bank transfer to Ivande Miracle Gaase (Sterling Bank, Account 0131497215). Once you submit the registration form, you will get a pre-filled WhatsApp message. Send that message along with your payment receipt to complete verification. Upon verification, you will receive a registration confirmation packet."
  },
  {
    question: "Are there weekend classes or weekend options?",
    answer: "No regular weekend classes are scheduled. Any weekend options or customized arrangements are strictly subject to prior discussion and agreement with the administrator."
  },
  {
    question: "What age group is this bootcamp suitable for?",
    answer: "Onboard 1.0 is specifically tailored for teenagers and young adults aged 12 to 20. The curriculum is paced to be engaging, hands-on, and accessible for this cohort without feeling like ordinary secondary school work."
  }
];
