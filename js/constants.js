window.Portfolio = window.Portfolio || {};

window.Portfolio.PROFILE = {
    fullName: "Ifrad Istiaque Hossain",
    shortName: "Ifrad Hossain",
    monogram: "IH",
    role: "Full-Stack Developer & AI Engineer",
    location: "Toronto, ON, Canada",
    coordinates: "43.6532° N, 79.3832° W",
    availability: "Available for Full-Time & Contract Roles",
    email: "ifrad.hossain04@gmail.com",
    phone: "+1 (639) 470-6050",
    github: "https://github.com/ifradhos55",
    linkedin: "https://www.linkedin.com/in/ihos25/",
    handshake: "https://app.joinhandshake.com/profiles/sd27f8",
    resumePdf: "assets/resume/IfradIstiaque.pdf",
    kicker: "Ifrad Istiaque Hossain · Toronto",
    headline: "Software engineered for clarity and scale.",
    subheadline: "Full-stack developer and AI evaluation specialist crafting resilient web platforms, cloud APIs, computer-vision interfaces, and production LLM workflows."
};

window.Portfolio.SECTIONS = [
    { id: "home", label: "Overview" },
    { id: "highlights", label: "Highlights" },
    { id: "projects", label: "Work" },
    { id: "resume", label: "Experience" },
    { id: "gallery", label: "Photography" },
    { id: "education", label: "Credentials" }
];

window.Portfolio.HERO_FRAMES = [
    {
        src: "assets/img/gallery/jellyfish-violet.jpg",
        eyebrow: "Applied AI & Vision",
        title: "Complex networks, distilled into clean software.",
        meta: "Shot by Ifrad · Bioluminescent Study"
    },
    {
        src: "assets/img/gallery/toronto-roundhouse-night.jpg",
        eyebrow: "Toronto, Ontario",
        title: "Built in the heart of Canada's tech corridor.",
        meta: "Roundhouse Park · Night Architecture"
    },
    {
        src: "assets/img/gallery/aurora-branches.jpg",
        eyebrow: "Performance First",
        title: "Fast, resilient architectures engineered to endure.",
        meta: "Subarctic Sky · Aurora Borealis"
    },
    {
        src: "assets/img/gallery/lunar-orbit.jpg",
        eyebrow: "Interactive 3D & WebGL",
        title: "100,000-particle simulations running directly in browser.",
        meta: "Waxing Gibbous · Optical Capture"
    },
    {
        src: "assets/img/gallery/oak-acorns-noir.jpg",
        eyebrow: "Precision Craft",
        title: "Attention to detail down to every single pixel.",
        meta: "Noir Botanical · Studio Contrast"
    }
];

window.Portfolio.HIGHLIGHTS = [
    {
        id: "ai",
        eyebrow: "Generative AI & RLHF",
        title: "Evaluating and refining production LLMs.",
        body: "AI Training Specialist at Handshake reviewing model responses and building ground-truth datasets for ML teams.",
        image: "assets/img/gallery/jellyfish-cobalt.jpg",
        stat: "AWS Certified AI Practitioner"
    },
    {
        id: "fullstack",
        eyebrow: "Full-Stack Engineering",
        title: "End-to-end web platforms built to ship.",
        body: "Production B2B/B2C platforms and enterprise dashboards engineered with React, TypeScript, C#, ASP.NET Core MVC, and PostgreSQL.",
        image: "assets/img/gallery/toronto-roundhouse-night.jpg",
        stat: "ASP.NET Core · React · TypeScript"
    },
    {
        id: "vision",
        eyebrow: "Computer Vision & 3D",
        title: "Touchless interaction and real-time WebGL.",
        body: "Low-latency hand-gesture tracking via OpenCV, MediaPipe & Web Workers alongside procedural Three.js solar system rendering.",
        image: "assets/img/gallery/jellyfish-emerald.jpg",
        stat: "Runs Locally in Your Browser"
    },
    {
        id: "cloud",
        eyebrow: "Cloud & Data Systems",
        title: "Reliable deployments on Azure and AWS.",
        body: "Normalized relational schemas, query optimization, Dockerized workloads, and CI/CD pipelines engineered for dependable uptime.",
        image: "assets/img/gallery/glacial-ice.jpg",
        stat: "Azure · AWS · PostgreSQL · Docker"
    },
    {
        id: "craft",
        eyebrow: "Honours & Credentials",
        title: "Backed by academic rigor and verified certifications.",
        body: "George Brown Polytechnic Computer Programming graduate with Dean's List honours and 5 verified AWS, IBM & Google certifications.",
        image: "assets/img/gallery/aurora-branches.jpg",
        stat: "Dean's List · 5 Certifications"
    }
];

window.Portfolio.PROJECTS = [
    {
        title: "Ozark LMS",
        year: "2026",
        category: "Full-Stack",
        tagline: "Enterprise Learning Management System on Microsoft Azure.",
        highlight: "Role-based academic workspace engineered with ASP.NET Core MVC, C#, Entity Framework Core, PostgreSQL, and Tailwind CSS with full student, instructor, and assessment workflows.",
        details: "Ozark is a comprehensive Learning Management System built for reliability and scale. Powered by ASP.NET Core MVC, C#, Entity Framework Core, and PostgreSQL hosted on Microsoft Azure, it delivers role-based authentication, a student & instructor hub, assignment submission workflows, and grade tracking styled with Tailwind CSS.\n\nNote: When idle for 20+ minutes on Azure's tier, the live server cold-starts within 30–60 seconds upon first request.",
        tags: ["ASP.NET Core", "C#", "PostgreSQL", "Azure", "Tailwind CSS"],
        cover: "assets/img/ozark/SC 2026-03-18 at 11.56.02\u202fPM.jpg",
        featured: true,
        images: [
            "assets/img/ozark/SC 2026-03-18 at 11.56.02\u202fPM.jpg",
            "assets/img/ozark/SC 2026-03-18 at 11.56.16\u202fPM.jpg",
            "assets/img/ozark/SC 2026-03-18 at 11.56.40\u202fPM.jpg",
            "assets/img/ozark/SC 2026-03-19 at 12.09.21\u202fAM.jpg",
            "assets/img/ozark/SC 2026-03-19 at 12.17.40\u202fAM.jpg"
        ],
        presentationImages: [
            "assets/img/ozark/presentation/page_0.jpg",
            "assets/img/ozark/presentation/page_1.jpg",
            "assets/img/ozark/presentation/page_2.jpg",
            "assets/img/ozark/presentation/page_3.jpg",
            "assets/img/ozark/presentation/page_4.jpg",
            "assets/img/ozark/presentation/page_5.jpg",
            "assets/img/ozark/presentation/page_6.jpg",
            "assets/img/ozark/presentation/page_7.jpg",
            "assets/img/ozark/presentation/page_8.jpg",
            "assets/img/ozark/presentation/page_9.jpg"
        ],
        links: [
            { label: "Visit Live", type: "link", href: "https://ozarklms-crakb2dqdqb4crfn.canadacentral-01.azurewebsites.net" },
            { label: "Source", type: "link", href: "https://github.com/Luistello87/OzarkLMS/tree/master/OzarkLMS" },
            { label: "Report", type: "link", href: "assets/Documentations/OzarkLMS_Final_Report (1).pdf" },
            { label: "Testing", type: "link", href: "assets/Documentations/OzarkLMS_Testing_Documentation (1).pdf" },
            { label: "Case Study", type: "modal" }
        ]
    },
    {
        title: "Cosmic Fusion",
        year: "2026",
        category: "WebGL / 3D",
        tagline: "Interactive 3D Solar System & 100K-particle galaxy.",
        highlight: "Real-time orbital mechanics and procedural Canvas API textures powered by Three.js and WebGL directly in the browser.",
        details: "A high-performance WebGL simulation featuring real-time orbital mechanics, procedural planetary texture synthesis via the HTML5 Canvas API, responsive viewport handling, and a 100,000-particle spiral galaxy view engineered with Three.js.",
        tags: ["Three.js", "WebGL", "JavaScript", "Canvas API"],
        cover: "assets/img/gallery/lunar-orbit.jpg",
        preview: "https://cosmicfusionsimulator-six.vercel.app",
        links: [
            { label: "Launch 3D Sim", type: "link", href: "https://cosmicfusionsimulator-six.vercel.app" },
            { label: "Source", type: "link", href: "https://github.com/ifradhos55/Cosmic-Fusion" },
            { label: "Preview", type: "modal" }
        ]
    },
    {
        title: "Air Cursor & Air-Scroll",
        year: "2026",
        category: "AI & Vision",
        tagline: "Touchless hand-gesture control running locally.",
        highlight: "Low-latency hand landmark tracking with Python, OpenCV, MediaPipe, and an isolated Web Worker powering Air-Scroll right on this site.",
        details: "A low-latency computer vision suite built with Python, OpenCV, and MediaPipe Hands. Air Cursor tracks real-time hand landmarks to guide the system cursor and trigger pinch interactions locally on-device. Its web sibling, Air-Scroll, runs right inside this portfolio via an isolated Web Worker.",
        tags: ["Python", "OpenCV", "MediaPipe", "Computer Vision"],
        cover: "assets/img/gallery/jellyfish-emerald.jpg",
        hasAirScrollDemo: true,
        links: [
            { label: "Source", type: "link", href: "https://github.com/ifradhos55/AirCursor" },
            { label: "Details", type: "modal" }
        ]
    },
    {
        title: "Wild Rice Canada",
        year: "2026",
        category: "Full-Stack",
        tagline: "B2B and B2C website for a Canadian wild rice exporter.",
        highlight: "Responsive site for retail, wholesale, and international export customers, built with clean, accessible UI components.",
        details: "Partnered directly with Canadian business stakeholders to design, architect, and launch a clean, accessible B2B/B2C web presence for Wild Rice Canada. Retail, wholesale, and export customers can browse the product range and send an inquiry for pricing.",
        tags: ["Next.js", "React", "Vercel"],
        cover: "assets/img/gallery/autumn-bench.jpg",
        preview: "https://worldricecanada.vercel.app/",
        links: [
            { label: "Visit Live", type: "link", href: "https://worldricecanada.vercel.app/" },
            { label: "Preview", type: "modal" }
        ]
    },
    {
        title: "Awash Variety",
        year: "2026",
        category: "Full-Stack",
        tagline: "Scalable specialty e-commerce storefront.",
        highlight: "Digital catalog organizing hundreds of specialty products with intuitive categorization, fast discovery, and clean merchandising.",
        details: "Engineered and deployed a modern digital storefront for Awash Variety in Toronto, structuring hundreds of specialty grocery and household items into an intuitive, cleanly categorized catalog.",
        tags: ["React", "Firebase", "E-Commerce", "Vercel"],
        cover: "assets/img/gallery/vintage-gramophone.jpg",
        preview: "https://awashvariety.vercel.app/",
        links: [
            { label: "Visit Live", type: "link", href: "https://awashvariety.vercel.app/" },
            { label: "Preview", type: "modal" }
        ]
    },
    {
        title: "Mac Scraper",
        year: "2026",
        category: "macOS Utility",
        tagline: "Instant system-wide Spotlight search & diagnostics.",
        highlight: "Native macOS Spotlight API utility written in Python with size/age filtering and transparent memory and battery health telemetry.",
        details: "Mac Scraper is a high-speed macOS utility engineered in Python that taps directly into native Spotlight APIs to locate files across the entire filesystem in milliseconds while surfacing memory and battery health diagnostics.",
        tags: ["Python", "macOS", "Spotlight API", "Tkinter"],
        cover: "assets/img/MacScraper/pic1.jpg",
        coverFit: "contain",
        images: [
            "assets/img/MacScraper/pic1.jpg",
            "assets/img/MacScraper/pic2.jpg",
            "assets/img/MacScraper/pic3.jpg"
        ],
        links: [
            { label: "Source", type: "link", href: "https://github.com/ifradhos55/Mac-Scraper" },
            { label: "Overview", type: "link", href: "assets/Documentations/MacScraper_Overview.pdf" },
            { label: "Details", type: "modal" }
        ]
    }
];

// All 20 photographs curated into 9 mathematically void-free 12-column bands
window.Portfolio.GALLERY = [
    {
        id: "01",
        src: "assets/img/gallery/jellyfish-violet.jpg",
        title: "Ultraviolet Drift",
        location: "Deep Tank Study",
        category: "Bioluminescent",
        caption: "Luminous filaments suspended in near-total darkness, glowing in electric violet."
    },
    {
        id: "02",
        src: "assets/img/gallery/toronto-cn-tower.jpg",
        title: "Spire in Mist",
        location: "Downtown Toronto",
        category: "Toronto",
        caption: "The CN Tower disappearing into low overcast clouds behind modern glass geometry."
    },
    {
        id: "03",
        src: "assets/img/gallery/lunar-orbit.jpg",
        title: "Waxing Gibbous",
        location: "Clear Night Optical",
        category: "Night Sky",
        caption: "Craters and lunar maria resolved in razor-sharp monochrome against pure black."
    },
    {
        id: "04",
        src: "assets/img/gallery/oak-acorns-noir.jpg",
        title: "Botanical Noir",
        location: "Late Summer Canopy",
        category: "Nature",
        caption: "Oak leaves and green acorns sculpted by a single beam of light against pure shadow."
    },
    {
        id: "05",
        src: "assets/img/gallery/night-sunflower.jpg",
        title: "Nocturne Gold",
        location: "After Dusk",
        category: "Nature",
        caption: "Chiaroscuro golden petals emerging quietly from midnight darkness."
    },
    {
        id: "06",
        src: "assets/img/gallery/toronto-roundhouse-night.jpg",
        title: "Midnight Rail",
        location: "Roundhouse Park, Toronto",
        category: "Toronto",
        caption: "Heritage locomotives resting beneath the illuminated South Core skyline."
    },
    {
        id: "07",
        src: "assets/img/gallery/toronto-dusk-towers.jpg",
        title: "Blue Hour Glass",
        location: "South Core, Toronto",
        category: "Toronto",
        caption: "Steel and glass high-rises catching soft twilight reflections across downtown."
    },
    {
        id: "08",
        src: "assets/img/gallery/jellyfish-cobalt.jpg",
        title: "Cobalt Pulse",
        location: "Marine Gallery",
        category: "Bioluminescent",
        caption: "Warm amber sea nettles drifting in vivid ultramarine stillness."
    },
    {
        id: "09",
        src: "assets/img/gallery/jellyfish-emerald.jpg",
        title: "Emerald Current",
        location: "Marine Gallery",
        category: "Bioluminescent",
        caption: "Phosphorescent green and electric blue motion captured mid-drift."
    },
    {
        id: "10",
        src: "assets/img/gallery/toronto-gardiner.jpg",
        title: "Concrete Corridor",
        location: "Gardiner Expressway, TO",
        category: "Toronto",
        caption: "High-contrast architectural monochrome tracing highway flow between condo towers."
    },
    {
        id: "11",
        src: "assets/img/gallery/aurora-branches.jpg",
        title: "Northern Ember",
        location: "Subarctic Night",
        category: "Night Sky",
        caption: "Amber-lit winter silhouettes framed against glowing ribbons of aurora borealis."
    },
    {
        id: "12",
        src: "assets/img/gallery/autumn-bench.jpg",
        title: "Amber Stillness",
        location: "Toronto Ravine",
        category: "Nature",
        caption: "A quiet park bench surrounded by a vivid carpet of fallen maple leaves."
    },
    {
        id: "13",
        src: "assets/img/gallery/ravine-arch.jpg",
        title: "Fallen Arch",
        location: "Don Valley Woods",
        category: "Nature",
        caption: "A weathered oak spanning the autumn forest floor in intricate organic lines."
    },
    {
        id: "14",
        src: "assets/img/gallery/todmorden-mills.jpg",
        title: "Red Brick Spire",
        location: "Todmorden Mills, Toronto",
        category: "Toronto",
        caption: "Historic East York masonry rising cleanly against a deep cobalt afternoon sky."
    },
    {
        id: "15",
        src: "assets/img/gallery/mountain-canyon.jpg",
        title: "Stone & Cloud",
        location: "Mountain Pass",
        category: "Landscapes",
        caption: "Weathered ochre canyon walls narrowing beneath heavy mist."
    },
    {
        id: "16",
        src: "assets/img/gallery/umbrella-canopy.jpg",
        title: "Suspended Rhythm",
        location: "Street Installation",
        category: "Moments",
        caption: "Repeating rows of vintage umbrellas receding into muted perspective."
    },
    {
        id: "17",
        src: "assets/img/gallery/storm-valley.jpg",
        title: "Gathering Front",
        location: "Highland Valley",
        category: "Landscapes",
        caption: "Dark violet storm clouds rolling down across terraced sunlit valley ridges."
    },
    {
        id: "18",
        src: "assets/img/gallery/glacial-ice.jpg",
        title: "Fractured Melt",
        location: "Winter Shoreline",
        category: "Landscapes",
        caption: "Crystalline frost textures and crisp hairline ice fractures over dark water."
    },
    {
        id: "19",
        src: "assets/img/gallery/hillside-cablecar.jpg",
        title: "Golden Transit",
        location: "Hillside Overlook",
        category: "Landscapes",
        caption: "A solitary cable car crossing warm sepia hills above a terraced town."
    },
    {
        id: "20",
        src: "assets/img/gallery/vintage-gramophone.jpg",
        title: "Analog Resonance",
        location: "Sunlit Interior",
        category: "Moments",
        caption: "Afternoon window light catching brass, felt, and aged hardwood."
    }
];

window.Portfolio.RESUME_DATA = {
    summary: "Full-stack software developer and AI evaluation specialist with hands-on experience building production web applications, cloud-hosted APIs, interactive 3D/CV software, and RLHF evaluation workflows. Proficient across TypeScript, React, C#/.NET Core, Python, Java, PostgreSQL, AWS, and Microsoft Azure.",
    education: [
        {
            school: "George Brown Polytechnic",
            degree: "Diploma in Computer Programming",
            period: "September 2024 – April 2026",
            location: "Toronto, ON",
            honors: "Dean's List Honours (Semesters 1 & 2)",
            details: "Relevant Coursework: Data Structures & Algorithms, Object-Oriented Software Development, Server-Side Web Development, Relational Database Systems & Cube Design, Linux Systems & Bash Scripting."
        }
    ],
    experience: [
        {
            company: "Handshake",
            role: "AI Training Specialist (Freelance)",
            period: "Oct 2026 – Present",
            location: "Remote",
            href: "https://app.joinhandshake.com/profiles/sd27f8",
            details: [
                "Evaluated complex technical datasets and LLM outputs through Reinforcement Learning from Human Feedback (RLHF) to improve reasoning precision.",
                "Executed specialized initiatives (Project Hedgehog and Project Pavo) enforcing strict formatting rubrics and factual verification standards.",
                "Generated high-reliability ground-truth datasets for machine learning engineers while autonomously managing a continuous task queue."
            ]
        },
        {
            company: "Wild Rice Canada",
            role: "Web Developer (Freelance)",
            period: "May 2026 – Oct 2026",
            location: "Toronto, ON",
            href: "https://worldricecanada.vercel.app/",
            details: [
                "Designed and launched a responsive B2B/B2C website that presents the product range and routes retail, wholesale, and international export inquiries.",
                "Built clean, accessible UI components and worked directly with the client to strengthen its brand presence."
            ]
        },
        {
            company: "Awash Variety",
            role: "E-Commerce Developer (Freelance)",
            period: "Mar 2026 – Sep 2026",
            location: "Toronto, ON",
            href: "https://awashvariety.vercel.app/",
            details: [
                "Engineered and deployed a scalable e-commerce catalog organizing hundreds of specialty products into an intuitive digital storefront.",
                "Optimized digital inventory layout, visual hierarchy, and categorization systems to accelerate product discoverability."
            ]
        },
        {
            company: "Sky Group Residence",
            role: "Property & Client Coordinator",
            period: "Jan 2025 – Jan 2026",
            location: "Toronto, ON",
            details: [
                "Served as primary contact for prospective residential clients, coordinating property viewings and shifting multi-stakeholder schedules with same-day responsiveness.",
                "Designed structured tracking workflows for inquiries and showings, reducing scheduling conflicts and improving response times."
            ]
        }
    ],
    skills: {
        "Full-Stack & Backend": ["C#", "ASP.NET Core MVC", "Entity Framework Core", "Java", "Spring Boot", "Python", "RESTful APIs"],
        "Frontend & 3D": ["TypeScript", "JavaScript", "React", "Tailwind CSS", "Three.js", "WebGL", "HTML5 / CSS3"],
        "AI, ML & Vision": ["RAG", "Vector Databases", "RLHF Evaluation", "OpenCV", "MediaPipe", "Prompt Engineering"],
        "Databases": ["PostgreSQL", "MySQL", "SQLite", "SQL", "Schema Design", "Query Optimization", "Cube Design"],
        "Cloud & DevOps": ["AWS", "Microsoft Azure", "Docker", "Vercel", "CI/CD", "Git", "Jira", "Linux / Bash"]
    },
    certifications: [
        {
            name: "AWS Certified AI Practitioner",
            issuer: "Amazon Web Services",
            date: "July 2026",
            code: "AIF-C01",
            verifyUrl: "https://www.credly.com/badges/9cfafafb-5b9d-46e9-9d66-c0d5d18f60ac/linked_in?t=ticgfj"
        },
        {
            name: "IBM AI Engineering",
            issuer: "IBM",
            date: "July 2025",
            image: "assets/certs/IBM_AI_Engineering.jpg",
            verifyUrl: "https://www.coursera.org/account/accomplishments/professional-cert/certificate/GBRFNXIBZ8KG"
        },
        {
            name: "IBM AI Enterprise Workflow",
            issuer: "IBM",
            date: "July 2025",
            image: "assets/certs/IBM_AI_Enterprise.jpg",
            verifyUrl: "https://www.coursera.org/account/accomplishments/specialization/certificate/3IWCRQQCG8X3"
        },
        {
            name: "Google UX Design",
            issuer: "Google",
            date: "July 2025",
            image: "assets/certs/Google_UX.jpg",
            verifyUrl: "https://www.coursera.org/account/accomplishments/specialization/certificate/T4YGQEUTVT80"
        },
        {
            name: "Google IT Support",
            issuer: "Google",
            date: "July 2025",
            image: "assets/certs/Google_IT_Support.jpg",
            verifyUrl: "https://www.coursera.org/account/accomplishments/professional-cert/certificate/EJBEM2OYWJER"
        }
    ]
};
