import impalalogst1 from '../assets/impalalogst1.png';
import impalalogst2 from '../assets/impalalogst2.png';
import impalalogst3 from '../assets/impalalogst3.png';
import impalalogst4 from '../assets/impalalogst4.png';
import impalalogst5 from '../assets/impalalogst5.png';
import impalalogst6 from '../assets/impalalogst6.png';
import impalalogst7 from '../assets/impalalogst7.png';

export const projectsData = [
  {
    id: 1,
    slug: 'impala-logistics',
    title: 'Impala Logistics',
    tagline: 'A unified web platform for managing shipments, fleet operations, maintenance, finances, and logistics performance.',
    category: 'Web Ecosystems',
    year: '2026',
    type: 'Enterprise Fleet & Shipment Platform',
    description:
      'Impala Logistics is an enterprise logistics management system designed to streamline complete fleet operations through a single web-based platform—covering consignments, shipments, vehicles, drivers, fuel expenses, maintenance, invoices, payments, compliance documents, and business reports.',
    longDescription: `Impala Logistics is a full-scale web application developed to automate and simplify transportation and logistics operations. The platform brings every essential logistics process into one centralized system, reducing manual paperwork and improving visibility across the organization.

The system supports an end-to-end logistics workflow—from creating consignments and assigning vehicles and drivers to shipment dispatch, transit monitoring, delivery confirmation, invoicing, and financial settlement. Users can generate Lorry Receipts, track shipment milestones, upload digital proof of delivery, calculate trip distances, and monitor all vehicle activities.

The fleet management modules provide a complete vehicle and driver registry, odometer and fuel records, diesel expenses, tyre lifecycle history, maintenance schedules, workshop records, regulatory document tracking, and automated expiry alerts. It also includes a financial ledger for driver advances, shipment expenses, payments, bank transactions, invoices, and GST-related reporting.

With a role-based access control system, administrators can assign permissions to different departments such as super administrators, administrators, accounts teams, maintenance staff, dispatchers, drivers, consignors, consignees, and transporters. Each role receives a dedicated dashboard and access to only the features relevant to their responsibilities.

The application also includes more than 25 operational, financial, utilization, compliance, and profit-and-loss reports. Authorized users can export reports to Excel or PDF and run authorized SQL-based reporting queries.`,
    features: [
      'Complete consignment and shipment management',
      'End-to-end shipment milestone tracking',
      'Lorry Receipt and GST invoice generation',
      'Electronic Proof of Delivery workflow',
      'Vehicle, trailer, and driver management',
      'Driver advances and ledger management',
      'Diesel and shipment expense tracking',
      'Tyre inventory and tyre lifecycle management',
      'Preventive and scheduled vehicle maintenance',
      'Automated vehicle document expiry alerts',
      'Payment, invoice, banking, and transaction management',
      'Role-based dashboards and access permissions',
      '25+ operational and financial reports',
      'Excel and PDF report exports',
      'Audit logs and security event monitoring',
      'Master data and organizational configuration',
      'Multi-role approval workflows',
    ],
    tech: [
      'React 19',
      'Vite',
      'Ant Design',
      'MUI',
      'Tailwind CSS',
      'TanStack React Query',
      'Axios',
      'React Router',
      'Django',
      'Django REST Framework',
      'PostgreSQL',
      'JWT',
      'Gunicorn',
      'Nginx',
      'Python 3.12',
      'Excel & PDF Reports',
      'VPS Deployment',
    ],
    mobileStatus:
      'Mobile application — Coming Soon. The current portfolio project focuses on the complete web platform. Mobile application support is planned for a future release.',
    demo: null,
    img: impalalogst1,
    gallery: [
      impalalogst1,
      impalalogst2,
      impalalogst3,
      impalalogst4,
      impalalogst5,
      impalalogst6,
      impalalogst7,
    ],
    gradient: 'from-blue-600/30 to-cyan-600/30',
    accentColor: 'blue',
  },
  {
    id: 2,
    slug: 'sysodeama-studio-web',
    title: 'SYSODEAMA Studio Platform',
    category: 'Web Ecosystems',
    year: '2025',
    type: 'Agency Platform',
    description:
      'A modern studio web platform built for clarity and conversion. It brings together animated storytelling, structured service pages, transparent pricing, and a secure contact flow for client acquisition.',
    longDescription:
      'SYSODEAMA Studio Platform is a full-featured digital agency platform designed to convert visitors into clients. Built with a performance-first mindset, the platform delivers smooth animations powered by Framer Motion, a structured services overview, transparent pricing tiers, and a robust contact system backed by a Node.js/Express API that routes enquiries directly to Google Sheets.',
    features: [
      'Animated hero section with GPU-accelerated motion layers',
      'Structured services overview with capability filtering',
      'Transparent pricing matrix with plan comparison',
      'Secure contact form with backend Google Sheets routing',
      'Fully responsive across all device breakpoints',
      'SEO-optimised structure with semantic HTML5',
    ],
    tech: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'Express.js'],
    demo: null,
    img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format',
    gradient: 'from-blue-600/30 to-indigo-600/30',
    accentColor: 'blue',
  },
  {
    id: 3,
    slug: 'elrn-elearning-hub',
    title: 'ELRN E-Learning Hub',
    category: 'Web Ecosystems',
    year: '2025',
    type: 'Learning Platform',
    description:
      'An online learning experience designed for engagement and growth. The platform combines rich course delivery, media handling, admin controls, and payment flows into one smooth experience for learners and educators.',
    longDescription:
      'ELRN is a comprehensive e-learning platform built for both educators and students. The system supports full course creation with video, documents, and quizzes. Cloudinary handles all media uploads and transformations, while Razorpay powers secure course purchases with webhook-based enrolment confirmation. The admin panel gives educators granular control over course content, student progress tracking, and revenue analytics. The student-facing interface is designed to minimise friction and maximise learning continuity through a clean, distraction-free layout.',
    features: [
      'Full course creation with video, document, and quiz support',
      'Cloudinary-powered media management and streaming',
      'Razorpay payment gateway with webhook enrolment',
      'Admin dashboard with analytics and content controls',
      'Student progress tracking and completion certificates',
      'Responsive and accessible interface for all devices',
    ],
    tech: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Cloudinary', 'Razorpay'],
    demo: 'https://e-learing-web.onrender.com',
    img: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=1200&auto=format',
    gradient: 'from-indigo-600/30 to-purple-600/30',
    accentColor: 'indigo',
  },
  {
    id: 4,
    slug: 'medai-health-assistant',
    title: 'MedAI Health Assistant',
    category: 'Backend Architecture',
    year: '2025',
    type: 'AI Healthcare Tool',
    description:
      'A healthcare-focused AI workflow that supports report analysis, clinical routing, and task automation with a clean interface built for operational clarity and faster decision-making.',
    longDescription:
      'MedAI is an AI-powered clinical assistant designed to reduce administrative burden in healthcare settings. The system uses a multi-agent Python/Flask backend to process medical reports, extract key findings, and route tasks to the appropriate clinical staff. Three specialised AI pipelines handle document analysis, diagnosis summarisation, and follow-up scheduling. The React/Vite frontend provides a clean, information-dense interface for clinicians with real-time status updates and a searchable patient record view.',
    features: [
      'Three specialised AI agent pipelines for clinical workflows',
      'Medical report analysis and structured data extraction',
      'Automated clinical routing and task assignment',
      'Real-time status updates via WebSocket connections',
      'Searchable patient record interface',
      'HIPAA-aware data handling and access controls',
    ],
    tech: ['React.js', 'Vite', 'Python', 'Flask', 'AI Agents', 'Tailwind CSS'],
    demo: 'https://medai-0ssn.onrender.com',
    img: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1200&auto=format',
    gradient: 'from-cyan-600/30 to-emerald-600/30',
    accentColor: 'cyan',
  },
];
