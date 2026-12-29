import kaaryaImg from '../assets/projects/kaarya.png';
import kaarya1Img from '../assets/projects/kaarya1.png';
import kaarya2Img from '../assets/projects/kaarya2.png';
import kaarya3Img from '../assets/projects/kaarya3.png';
import pravahchatImg from '../assets/projects/pravahchat.png';
import pravahchat1Img from '../assets/projects/pravahchat1.png';
import pravahchat2Img from '../assets/projects/pravahchat2.png';

export const productsData = [
  {
    id: 1,
    slug: 'kaarya',
    title: 'Kaarya',
    tagline: 'Organize work. Accelerate execution.',
    category: 'Productivity & Workspace SaaS',
    year: '2026',
    type: 'Real-Time MERN Workspace',
    description:
      'Kaarya consolidates notes, checklists, Kanban boards, timelines, calendars, team chat, meetings, and productivity analytics into one real-time MERN workspace designed for developers and fast-moving teams.',
    longDescription: `Modern engineering and product teams often split work across separate apps for tasks, notes, Gantt timelines, team chat, and sprint analytics—creating friction and stale status updates. Kaarya (Kaarya Workspace 2.0) unifies these workflows in a single, low-latency MERN workspace with synchronous client-side reactivity.

From the interactive workspace dashboard, teams track Completion Velocity, In-Flight Directives, Critical Attention blockers, and a Productivity Index health score alongside a Daily Sprint Target Alignment widget and an Instant Quick Capture Command Bar for rapid task dispatch.

For project planning, Kaarya supports Realtime Checklists, Agile Kanban Views, List Views, and Timeline Projections (horizontal 7-day Gantt calendar maps) with custom category tags and priority badges. It also integrates Notes, Schedule, Team Chat, multi-peer Video Meetings, and an Alerts Hub—paired with Email/Password, Google & GitHub OAuth, and a Demo Sandbox mode.`,
    features: [
      'Real-time checklists with zero-latency pipeline updates',
      'Agile Kanban boards, List views, and 7-day Gantt Timeline projections',
      'Built-in Analytics: Completion Velocity, Productivity Index, and Daily Sprint Alignment',
      'Instant Quick Capture Command Bar for rapid task dispatch',
      'Integrated Notes, Schedule, Team Chat, Video Meetings, and Alerts Hub',
      'Custom category tags, priority badges, and workspace themes',
      'Email/Password, Google OAuth, GitHub OAuth, and Demo Sandbox login',
    ],
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'OAuth', 'Render'],
    demo: 'https://kaarya-workspace.onrender.com/',
    img: kaaryaImg,
    gallery: [kaaryaImg, kaarya1Img, kaarya2Img, kaarya3Img],
    gradient: 'from-indigo-600/30 to-orange-500/30',
    accentColor: 'indigo',
  },
  {
    id: 2,
    slug: 'pravahchat',
    title: 'PravahChat',
    tagline: 'Ultra-fast, encrypted real-time messaging in a frosted glass workspace.',
    category: 'Real-Time Communication',
    year: '2026',
    type: 'Encrypted Messaging Workspace',
    description:
      'PravahChat is a real-time messaging web application featuring live sync conversations, direct and group channels, message reactions, media sharing, and a frosted-glass dark UI.',
    longDescription: `Teams and communities need a fast, distraction-free messaging interface that handles both 1-on-1 direct messages and group channels without heavy enterprise bloat. PravahChat pairs real-time socket synchronization with a clean frosted-glass dark workspace.

Users sign in to an isolated workspace and can immediately search conversations or users and filter threads across All, Direct, Groups, Unread, and Archived tabs. A multi-section navigation rail provides quick access to Chats, Calls, Contacts, and Settings alongside a Live Sync connection indicator.

Inside each conversation thread, PravahChat delivers real-time messaging with timestamps, delivery checkmarks, and presence status ("last seen recently"). Hovering on messages reveals contextual actions—emoji reactions, reply, forward, pin, and delete—paired with a rich composer supporting file attachments, emoji selection, voice notes, and audio/video call triggers.`,
    features: [
      'Live Sync real-time messaging with delivery checkmarks and presence status',
      'Conversation search and filtering (All, Direct, Groups, Unread, Archived)',
      'Interactive message actions: emoji reactions, reply, forward, pin, and delete',
      'Rich composer with file attachments, emoji picker, and voice input',
      'Dedicated sidebar views for Chats, Calls, Contacts, and Settings',
      'Frosted-glass dark authentication and workspace UI',
    ],
    tech: ['React', 'Node.js', 'WebSockets', 'Tailwind CSS', 'Encrypted Messaging', 'Render'],
    demo: 'https://chat-app-pche.onrender.com/',
    img: pravahchatImg,
    gallery: [pravahchatImg, pravahchat1Img, pravahchat2Img],
    gradient: 'from-cyan-600/30 to-indigo-600/30',
    accentColor: 'cyan',
  },
];
