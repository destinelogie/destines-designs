type Project = {
    number: string;
    name: string;
    category: string;
    type: "client" | "revamp" | "concept";
    description: string;
    className: string;
    image?: string;
    status?: string;

    overview?: string;
    creativeDirection?: string;
    colourPalette?: {
        name: string;
        hex: string;
    }[];
    brandElements?: string;
    applications?: string;
    tools?: string[];
    gallery?: string[];
};


export const projects: Project[] = [
    // FEATURED BRAND IDENTITY
    {
        number: "01",
        name: "Citrus",
        category: "Brand Identity · Concept Project",
        type: "concept",
        description: "A fresh, vibrant visual identity built around personality and colour.",
        className: "project-citrus",
        image: "/projects/citrus.jpg",

        overview:
            "A vibrant and playful brand identity capturing the zest and energy of the Citrus concept through bold typography, bright colours and dynamic patterns.",

        creativeDirection:
            "The custom Jasmine Bloom typeface combines soft curves with a fresh, modern aesthetic, reflecting the cheerful and tangy personality of the brand.",

        colourPalette: [
            { name: "Purple Taupe", hex: "#3D3143" },
            { name: "Purpureus", hex: "#7443B3" },
            { name: "Isabelline", hex: "#EFEDE9" },
            { name: "Sun Glow", hex: "#FFD035" },
        ],

        brandElements:
            "Stylized lemon patterns introduce a playful visual element, reinforcing the brand's focus on freshness and vitality.",

        applications:
            "The identity extends across packaging, print materials and digital applications, demonstrating the versatility and consistency of the design system.",

        tools: ["Adobe Illustrator", "Adobe Photoshop"],
    },

    // CLIENT WORK
    {
        number: "02",
        name: "The Honest Hour",
        category: "Client Work",
        type: "client",
        description: "A creative design project developed for a client brand.",
        className: "project-honest-hour",
    },
    {
        number: "03",
        name: "Shawn's Sanctuary",
        category: "Client Work",
        type: "client",
        description: "A visual design project created to establish a distinct brand presence.",
        className: "project-shawns-sanctuary",
    },
    {
        number: "04",
        name: "Keesi's Bakery Delights",
        category: "Client Work",
        type: "client",
        description: "A design project created for a bakery business.",
        className: "project-keesis-bakery",
    },
    {
        number: "05",
        name: "Fine Cutz",
        category: "Client Work",
        type: "client",
        description: "A creative design project for a barbering business.",
        className: "project-fine-cutz",
    },
    {
        number: "06",
        name: "Cindy's Nail Bar",
        category: "Client Work",
        type: "client",
        description: "A design project created for a beauty business.",
        className: "project-cindys-nail-bar",
    },
    {
        number: "07",
        name: "Jay Luxe Aesthetic",
        category: "Client Work",
        type: "client",
        description: "A visual design project for an aesthetics brand.",
        className: "project-jay-luxe",
    },
    {
        number: "08",
        name: "Elite Lashes",
        category: "Client Work",
        type: "client",
        description: "A design project created for a lash and beauty business.",
        className: "project-elite-lashes",
    },
    {
        number: "09",
        name: "Loops of Love",
        category: "Client Work",
        type: "client",
        description: "A creative design project developed for a client brand.",
        className: "project-loops-of-love",
    },
    {
        number: "10",
        name: "Minus Forty Five",
        category: "Client Work",
        type: "client",
        description: "A visual design project created for a client.",
        className: "project-minus-forty-five",
        image: "/projects/minus-forty-five.png",
    },
    {
        number: "11",
        name: "Swift Wings",
        category: "Client Work",
        type: "client",
        description: "A creative design project developed for a client brand.",
        className: "project-swift-wings",
    },
    {
        number: "12",
        name: "Jalisa's Cakes and Pastries",
        category: "Client Work",
        type: "client",
        description: "A design project created for a cakes and pastries business.",
        className: "project-jalisas-cakes",
    },

    {
        number: "13",
        name: "Bachique J'ouvert",
        category: "Web Design · Development",
        type: "client",
        description: "A bold digital experience for a Caribbean carnival brand.",
        className: "project-bachique",
        image: "/projects/bachique.jpg",
        status: "In Development",

        overview:
            "A digital experience developed for Bachique J'ouvert, a Caribbean carnival brand. The website is designed to bring the event's identity online, creating a central destination for event information, audience engagement and upcoming experiences.",

        creativeDirection:
            "A bold, energetic visual direction inspired by the vibrancy of Caribbean carnival culture. A dark foundation is paired with vivid pink, purple and cyan accents, creating contrast and movement throughout the experience.",

        brandElements:
            "The website incorporates dedicated event information, a countdown experience, VIP waitlist, Bachique 5K Warmup promotion, Memory Vault and merchandise section.",

        applications:
            "Custom-developed using Next.js and React, with Tailwind CSS styling. The experience is being built with responsive layouts and interactive elements to create a cohesive experience across devices.",

        tools: ["Next.js", "React", "Tailwind CSS"],

    },

    {
        number: "14",
        name: "Futture Photography",
        category: "Web Design · Development",
        type: "client",
        description: "An immersive portfolio experience for a photography brand.",
        className: "project-futture",
        status: "In Development",
        
        overview: "A custom photography portfolio designed to showcase visual work through an immersive, image-led digital experience. The website places photography at the centre, allowing visitors to explore the gallery in a seamless and uninterrupted way.",
        creativeDirection: "A minimal, editorial-inspired layout that keeps the focus on the imagery. The design uses a distinctive slash-inspired logo treatment and a clean visual structure to complement the photography rather than compete with it.",
        brandElements: "A continuous gallery experience creates a fluid way to browse the photographer's work. The layout adapts to different devices, maintaining the visual impact of the photography across desktop and mobile.",
        applications: "Custom-developed with Next.js, featuring responsive behaviour and a fixed logo. On desktop, the gallery uses horizontal scrolling with the logo in its original orientation. On mobile, the logo rotates 90 degrees to complement the vertical scrolling experience.",
        tools: ["Next.js", "React", "CSS"],
    },

    // LOGO REVAMPS
    {
        number: "15",
        name: "A Taste of Love",
        category: "Logo Revamp",
        type: "revamp",
        description: "A refreshed logo design for an existing brand.",
        className: "project-taste-of-love",
    },
    {
        number: "16",
        name: "MRCJ",
        category: "Logo Revamp",
        type: "revamp",
        description: "A logo refresh created to give an existing identity a new look.",
        className: "project-mrcj",
    },
    {
        number: "17",
        name: "Konfection Konnection",
        category: "Logo Revamp",
        type: "revamp",
        description: "A refreshed logo design for an existing business.",
        className: "project-konfection-konnection",
    },
    {
        number: "18",
        name: "Just Juiced",
        category: "Logo Revamp",
        type: "revamp",
        description: "A logo redesign exploring a refreshed brand identity.",
        className: "project-just-juiced",
    },
    {
        number: "19",
        name: "Ifill Music Academy",
        category: "Logo Design",
        type: "revamp",
        description: "A logo design developed for a music academy.",
        className: "project-ifill-music-academy",
    },

    // CONCEPT & PASSION PROJECTS
    {
        number: "20",
        name: "Fleurs",
        category: "Concept Project",
        type: "concept",
        description: "An independently developed creative branding concept.",
        className: "project-fleurs",
    },
    {
        number: "21",
        name: "Connect",
        category: "Concept Project",
        type: "concept",
        description: "An independently developed creative branding concept.",
        className: "project-connect",
    },
    {
        number: "22",
        name: "Mabu",
        category: "Concept Project",
        type: "concept",
        description: "An independently developed creative branding concept.",
        className: "project-mabu",
    },
    {
        number: "23",
        name: "Serendipity",
        category: "Concept Project",
        type: "concept",
        description: "An independently developed creative branding concept.",
        className: "project-serendipity",
    },
    {
        number: "24",
        name: "Sushi Zen",
        category: "Concept Project",
        type: "concept",
        description: "An independently developed creative branding concept.",
        className: "project-sushi-zen",
    },
    {
        number: "25",
        name: "Tazza",
        category: "Concept Project",
        type: "concept",
        description: "An independently developed creative branding concept.",
        className: "project-tazza",
    },
    {
        number: "26",
        name: "Tiger Cove",
        category: "Concept Project",
        type: "concept",
        description: "An independently developed creative branding concept.",
        className: "project-tiger-cove",
        image: "/projects/tiger-cove.jpg",
    },
    {
        number: "27",
        name: "Scoops",
        category: "Concept Project",
        type: "concept",
        description: "An independently developed creative branding concept.",
        className: "project-scoops",
        image: "/projects/scoops.jpg",
    },
    {
        number: "28",
        name: "Just Juice",
        category: "Concept Project",
        type: "concept",
        description: "An independently developed creative branding concept.",
        className: "project-just-juice",
    },
    {
        number: "29",
        name: "Picante",
        category: "Concept Project",
        type: "concept",
        description: "An independently developed creative branding concept.",
        className: "project-picante",
    },
];


export function getProjectSlug(name: string): string {
    return name
        .toLowerCase()
        .trim()
        .replace(/['’]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}

