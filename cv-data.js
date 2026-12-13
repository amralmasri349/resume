// ========================================
// CV Data — Centralized, Flavor-Aware
// ========================================

const CV_DATA = {
    name: 'Amr Almasri',
    contact: {
        email: 'ammspagpersonal@gmail.com',
        location: 'Damascus, Syria',
    },

    // Per-flavor overrides
    flavors: {
        default: {
            title: 'Flutter & AI Engineer',
            summary: 'Flutter & AI Engineer with 8+ years of experience building high-performance cross-platform applications, intelligent systems, and leading innovative tech teams. Expert in Dart, Python, and clean architecture with proven track record delivering 50+ projects.',
            filename: 'Amr_Almasri_Flutter_AI_Engineer',
            skillOrder: ['mobile', 'ai', 'languages', 'gamedev', 'geospatial', 'leadership'],
        },
        m1: {
            title: 'Senior Flutter Developer',
            summary: 'Senior Flutter Developer with 8+ years building high-performance, cross-platform mobile applications with complex architectures and premium UI/UX. Expert in Dart, isolate-based rendering, Clean Architecture, and offline-first design patterns.',
            filename: 'Amr_Almasri_Flutter_Developer',
            skillOrder: ['mobile', 'languages', 'ai', 'geospatial', 'gamedev', 'leadership'],
        },
        a2: {
            title: 'AI Team Leader & Technical Director',
            summary: 'AI Team Leader & Technical Director with 8+ years building intelligent systems, RAG architectures, and leading innovative tech teams. Expert in Python, LLM integration, prompt engineering, and production-grade AI deployments.',
            filename: 'Amr_Almasri_AI_Engineer',
            skillOrder: ['ai', 'languages', 'mobile', 'geospatial', 'gamedev', 'leadership'],
        },
        f3: {
            title: 'Fullstack Developer',
            summary: 'Fullstack Developer with 8+ years building end-to-end applications with Flutter, Go, React, and cloud-native architectures. Expert in cross-platform mobile, backend microservices, RESTful APIs, and modern frontend frameworks.',
            filename: 'Amr_Almasri_Fullstack_Developer',
            skillOrder: ['mobile', 'languages', 'ai', 'geospatial', 'leadership', 'gamedev'],
        },
        u4: {
            title: 'Unity Developer & Technical Director',
            summary: 'Unity Developer & Technical Director with 8+ years creating immersive game experiences, 3D environments, and interactive applications. Expert in C#, Unity Engine, 3D animation, rigging, and full game development lifecycle management.',
            filename: 'Amr_Almasri_Unity_Developer',
            skillOrder: ['gamedev', 'languages', 'mobile', 'ai', 'geospatial', 'leadership'],
        },
        n5: {
            title: '.NET Developer',
            summary: 'Senior .NET Developer with 8+ years building enterprise desktop applications, WPF solutions, and robust backend systems. Expert in C#, .NET ecosystem, XAML, Entity Framework, and clean architecture for Windows desktop and server-side applications.',
            filename: 'Amr_Almasri_DotNET_Developer',
            skillOrder: ['languages', 'mobile', 'ai', 'gamedev', 'geospatial', 'leadership'],
        },
    },

    skills: {
        mobile: {
            name: 'Mobile Development',
            items: ['Flutter', 'Dart', 'Isolates & Compute', 'Custom Rendering', 'Clean Architecture', 'Provider / BLoC', 'RTL & Localization', 'Offline-First'],
        },
        ai: {
            name: 'AI & Machine Learning',
            items: ['RAG Architecture', 'LLM Integration', 'Prompt Engineering', 'Supervised Learning', 'Classification', 'Regression', 'EDA'],
        },
        languages: {
            name: 'Programming Languages',
            items: ['Python', 'Dart', 'C#', 'JavaScript', 'Go', 'Node.js'],
        },
        gamedev: {
            name: 'Game Development',
            items: ['Unity Engine', 'C#', 'Maya', '3D Rigging', 'Animation', 'Modeling'],
        },
        geospatial: {
            name: 'Geospatial & Data',
            items: ['GPS Systems', 'Geospatial Data', 'Data Visualization', 'LBS'],
        },
        leadership: {
            name: 'Leadership & Process',
            items: ['Agile', 'Team Leadership', 'Git', 'Project Management'],
        },
    },

    experience: [
        {
            title: 'AI Department Team Leader & Technical Director',
            company: 'JoyBox',
            location: 'Damascus, Syria',
            period: '2017 – Present',
            duration: '8+ years',
            bullets: [
                'Spearheaded the architecture and development of the "AI ISLAND" MVP, personally engineering 70% of the core features',
                'Built the official SVU lecture app, with official approval from the university\'s technical team, as a high-performance Flutter application with isolate-based rendering and zero-copy data transfer',
                'Designed a dual-controller architecture supporting both live WebSocket streaming and offline playback of recorded lectures',
                'Kept evolving the app after launch: adaptive AI noise reduction, 0.5×–2.5× playback with instant seeking, live chat, a lecture schedule and an iOS release',
                'Built a bilingual (Arabic/English) app with full RTL support, in-app language switching, and content-aware text direction detection',
                'Implemented a premium student dashboard with glassmorphism, animated backgrounds, session management, and streak tracking',
                'Architected real-time GPS-based management system for asset tracking across multiple port locations',
                'Directed cross-functional team using Agile methodologies',
                'Managed full game development lifecycle with Unity Engine',
            ],
            tags: ['Flutter', 'Dart', 'Isolates', 'Python', 'AI/ML', 'Clean Architecture', 'Unity', 'GPS Systems'],
        },
    ],

    projects: [
        {
            name: 'SVU Virtual Classroom — Flutter Application',
            description: 'The official lecture app for Syrian Virtual University students, built as a modern cross-platform Flutter app with official approval from the university\'s technical team. Published on Google Play and App Store with 20,000+ downloads and 340+ Play Store reviews. Since launch it gained adaptive AI noise reduction, 0.5×–2.5× playback with instant seeking, live chat and a lecture schedule.',
            tags: ['Flutter', 'Dart', 'Isolates', 'FFI', 'SoLoud Audio', 'Dio', 'SOAP/XML', 'Provider', 'Clean Architecture', 'go_router'],
            highlights: ['Isolate Rendering', 'Dual-Controller Architecture', 'Full Bilingual Support', 'Premium Dashboard', 'Offline Optimization', 'Enterprise Auth', 'Adaptive AI Noise Reduction', 'Student-Controlled Playback', 'Live Chat & Attendance', 'Device-Aware Performance'],
            links: {
                playstore: 'https://play.google.com/store/apps/details?id=org.amralmasri.svu.official',
                appstore: 'https://apps.apple.com/us/app/svu/id6761172011',
            },
        },
        {
            name: 'AI ISLAND MVP',
            description: 'AI platform MVP. Personally engineered 70% of core features including RAG-based search, conversational AI, and knowledge base management.',
            tags: ['Python', 'RAG', 'LLM', 'NLP', 'REST API'],
        },
        {
            name: 'Shefaa (Lamsat Shifa) — Medical App',
            description: 'Medical platform that helps doctors organize their appointments and gives patients consultations and charitable care services. Won project funding from UNDP (2024). Published on Google Play.',
            tags: ['Flutter', 'Healthcare', 'Appointments', 'UNDP'],
        },
        {
            name: 'NASAQ — SAIF 2026 (co-created with Mahnour Taher)',
            description: 'Safety-verified AI orchestration of drone swarms by Arabic natural-language command for Civil Defense. Qualified for SAIF 2026 in Riyadh among 1,200 teams from 55 nationalities. In simulation, blocked 1,042 of 1,042 unsafe plans.',
            tags: ['LLM', 'Multi-Agent', 'AI Safety', 'Arabic NLP', 'Simulation'],
        },
        {
            name: 'GPS Asset Management System',
            description: 'Real-time GPS-based management system for tracking assets across multiple port locations with live mapping and data visualization.',
            tags: ['GPS', 'Geospatial', 'Real-time', 'Data Visualization'],
        },
    ],

    education: [
        {
            degree: 'Master of Informatics Engineering — AI Specialization',
            school: 'Syrian Virtual University, Damascus',
            period: '2023 – Present',
        },
        {
            degree: 'Diploma in Informatics Engineering — AI Specialization',
            school: 'Syrian Virtual University, Damascus',
            period: '2020 – 2023',
        },
        {
            degree: 'Bachelor\'s Degree in Education — Class Teacher Specialization',
            school: 'Damascus University, Damascus',
            period: '2012 – 2016',
        },
    ],

    certifications: [
        'IBM AI Engineering Professional Certificate',
        'IBM Machine Learning Professional Certificate',
        'DeepLearning.AI TensorFlow Developer',
        'Google IT Automation with Python',
        'Meta AR Developer',
    ],

    languages: [
        { name: 'Arabic', level: 'Native' },
        { name: 'English', level: 'Professional' },
    ],
};
