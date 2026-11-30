export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const PROFILE = {
  name: 'Amrin J',
  initials: 'AJ',
  identity: 'UI/UX Designer, Product Designer',
  heroEyebrow: "HELLO, I'M AMRIN.",
  heroTagline: 'Designing little details that make a big difference.',
  heroSupporting:
    'UI/UX Designer crafting intuitive, accessible, and visually engaging digital experiences.',
  availabilityText: 'Final-Year CSD Student · Class of 2027',
  aboutHeading: "Good design is not just how it looks. It's how it makes people feel.",
  aboutIntro:
    "I'm a final-year Computer Science and Design student passionate about creating meaningful digital experiences. I combine user-centered thinking, visual design, and frontend development to transform ideas into intuitive and engaging interfaces.",
  aboutProcessNote:
    'From understanding user needs to designing wireframes, building interactive prototypes, and developing responsive websites, I enjoy every stage of the design process.',
  education: {
    degree: 'B.E. Computer Science and Design',
    institution: 'Kongu Engineering College',
    expectedGraduation: '2027',
    cgpa: '7.99',
    campusImage: '/images/kongu-college.webp',
  },
  contact: {
    headline: "Have an interesting idea? Let's make it happen.",
    supporting:
      "I'm always interested in connecting with people who value thoughtful design and meaningful digital experiences.",
    email: 'amrinjameer@gmail.com',
    github: 'https://github.com/AmrinJ/',
    portfolio: 'https://bit.ly/4dQPozn',
  },
  footer: {
    quote: 'Designed with curiosity. Built with intention.',
    roleLine: 'Amrin J | UI/UX Designer',
  },
};

export const DESIGN_PRINCIPLES = [
  {
    number: '01',
    title: 'Understand',
    surface: 'bg-[#F6E4E2]',
    badgeBg: 'bg-[#E5B8B3]',
    description:
      'Understanding users, their needs, challenges, and expectations.',
  },
  {
    number: '02',
    title: 'Design',
    surface: 'bg-[#F7ECC8]',
    badgeBg: 'bg-[#E8CE7B]',
    description:
      'Translating research and ideas into intuitive interfaces and meaningful interactions.',
  },
  {
    number: '03',
    title: 'Refine',
    surface: 'bg-[#E2EDE0]',
    badgeBg: 'bg-[#B1CCA9]',
    description:
      'Testing, collecting feedback, and improving experiences through iteration.',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'ux',
    title: 'UX Design',
    swatch: '#E5B8B3',
    cardBg: 'bg-[#F9EDEB]',
    pillBg: 'bg-pearl hover:bg-obsidian hover:text-pearl',
    skills: [
      'User-Centered Design',
      'User Research',
      'User Interviews',
      'Survey Analysis',
      'User Flows',
      'Wireframing',
      'Prototyping',
      'Usability Testing',
      'Usability Evaluation',
      'Design Validation',
      'User Feedback Analysis',
      'Competitor Analysis',
      'Information Architecture',
    ],
  },
  {
    id: 'ui',
    title: 'UI Design',
    swatch: '#E8CE7B',
    cardBg: 'bg-[#FAF2D8]',
    pillBg: 'bg-pearl hover:bg-obsidian hover:text-pearl',
    skills: [
      'UI Mockups',
      'Visual Hierarchy',
      'Typography',
      'Color Theory',
      'Interaction Design',
      'Responsive Design',
      'Design Systems',
      'Accessibility Fundamentals',
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    swatch: '#C2B4DF',
    cardBg: 'bg-[#EFEBF9]',
    pillBg: 'bg-pearl hover:bg-obsidian hover:text-pearl',
    skills: ['Figma', 'Adobe Illustrator', 'Canva', 'Framer'],
  },
  {
    id: 'tech',
    title: 'Technical Skills',
    swatch: '#B1CCA9',
    cardBg: 'bg-[#E9F2E7]',
    pillBg: 'bg-pearl hover:bg-obsidian hover:text-pearl',
    skills: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'Python',
      'MySQL',
      'MongoDB',
    ],
  },
];

export const PROJECTS = [
  {
    id: '01',
    slug: 'plant-world',
    title: 'Plant World',
    category: 'Plant Shopping App',
    role: 'UI/UX Designer',
    tools: ['Figma'],
    accent: '#B4C6B0',
    externalUrl: 'https://bit.ly/4k6N2A4',
    externalLabel: 'View Figma Prototype',
    shortOverview:
      'A mobile shopping experience designed to make plant discovery, product exploration, and shopping navigation simple and intuitive.',
    designChallenge:
      'When shopping for plants on a phone, buyers often have to dig through long paragraphs just to check light levels, watering needs, and pot sizes.',
    designApproach:
      'I organized the discovery feed around simple room and care filters, then surfaced light, water, and size details right on the product screen.',
    uxDecisions: [
      'Added quick category filters for indoor and low-light plants.',
      'Placed sunlight, watering, and pot-size tags directly on product pages.',
      'Kept a four-tab bottom bar for browsing, saved plants, and cart.',
    ],
    finalOutcome:
      'Completed an interactive Figma prototype covering plant discovery, product detail screens, and shopping navigation.',
    showcaseHighlights: [
      'Mobile application mockups',
      'Plant discovery screens',
      'Product detail screens',
      'Shopping navigation',
      'Interactive prototype previews',
    ],
    mockupType: 'plant-world',
    image: '/images/plant-world.jpg',
    caseStudy: {
      overview:
        'Plant World is a mobile app concept I designed in Figma to make browsing and buying indoor plants straightforward on smaller screens.',
      problemStatement:
        'First-time plant buyers often hesitate online because care details like sunlight and watering frequency are buried inside product descriptions.',
      designChallenge:
        'Fit plant photography, key care details, and pot-size selection onto a mobile screen without making the layout feel crowded.',
      targetUsers: [
        'People buying indoor plants for apartments or desks',
        'Beginners looking for easy-to-care-for plants',
        'Shoppers comparing pot sizes and light requirements on mobile',
      ],
      designGoals: [
        'Make browsing plants feel simple with clear categories.',
        'Show essential care info at a glance on product screens.',
        'Keep shopping navigation consistent from home feed to cart.',
      ],
      userFlow: [
        { step: '01', title: 'Discover', detail: 'Browse home feed and category filters' },
        { step: '02', title: 'Compare', detail: 'Scan plant cards and quick tags' },
        { step: '03', title: 'Inspect', detail: 'Check light, water, and pot size' },
        { step: '04', title: 'Select', detail: 'Save plant or add to shopping bag' },
        { step: '05', title: 'Review', detail: 'Open cart from the bottom navigation' },
      ],
      wireframeNotes: [
        {
          screen: 'Discovery Feed',
          focus: 'Search bar at top, scrollable category pills, and a clean two-column plant grid.',
        },
        {
          screen: 'Product Detail',
          focus: 'Large plant photo, icon-based care badges, pot size options, and Add to Bag button.',
        },
        {
          screen: 'Bottom Navigation',
          focus: 'Four clear tabs separating Home, Categories, Saved, and Cart.',
        },
      ],
      visualExploration: {
        palette: ['#FAF9F7', '#B4C6B0', '#141416', '#DFB7B5'],
        typography: 'Clean headings paired with readable sans-serif care labels',
        rationale:
          'Soft sage and light backgrounds let the plant photography stand out while keeping text easy to read.',
      },
      finalScreens: [
        {
          title: 'Plant Discovery & Filtering',
          caption: 'Category pills and clean cards help users narrow down plants quickly.',
          variant: 'discovery',
        },
        {
          title: 'Product Detail & Care Specs',
          caption: 'Light level, watering frequency, and pot sizes arranged cleanly.',
          variant: 'detail',
        },
        {
          title: 'Shopping Navigation',
          caption: 'Consistent bottom bar connecting discovery, saved items, and bag.',
          variant: 'cart',
        },
      ],
      interactionDetails: [
        'Active state indicator on the bottom navigation bar.',
        'Interactive pot size selector and save-to-favorites toggle on product cards.',
        'Clear visual feedback when adding a plant to the bag.',
      ],
      learningsAndImprovements:
        'Working on Plant World showed me how much easier mobile shopping becomes when key product specs are turned into short visual tags instead of paragraphs. Next, I would like to test the checkout flow with a few first-time plant buyers and expand the search filter options.',
    },
  },
  {
    id: '02',
    slug: 'bay-grill-house',
    title: 'Bay Grill House',
    category: 'Restaurant Website',
    role: 'UI/UX Designer & Frontend Developer',
    tools: ['Figma', 'HTML', 'CSS', 'JavaScript'],
    accent: '#DEC48E',
    externalUrl: 'https://baygrillhouse-website.vercel.app',
    externalLabel: 'Visit Live Website',
    shortOverview:
      'A restaurant website focused on presenting Indian, Chinese, and Arabic cuisine through structured layouts, clear navigation, and responsive interfaces.',
    designChallenge:
      'Organizing three different cuisines—Indian, Chinese, and Arabic—on one website without making the menu confusing to scan.',
    designApproach:
      'I mapped out the menu architecture first in Figma, separated each cuisine cleanly, and coded the responsive layout in HTML, CSS, and JavaScript.',
    uxDecisions: [
      'Split dishes clearly by cuisine so diners can jump straight to what they want.',
      'Adjusted spacing and card grids so the menu stays readable on mobile screens.',
      'Kept top navigation links short and predictable across desktop and phone views.',
    ],
    finalOutcome:
      'Designed in Figma and built into a live responsive website deployed on Vercel.',
    showcaseHighlights: [
      'Desktop website mockups',
      'Responsive mobile layouts',
      'Menu presentation',
      'Restaurant information architecture',
      'Interactive website previews',
    ],
    mockupType: 'bay-grill-house',
    image: '/images/bay-grill-house.jpg',
    caseStudy: {
      overview:
        'Bay Grill House is a responsive multi-cuisine restaurant website that I designed in Figma and built with HTML, CSS, and JavaScript.',
      problemStatement:
        'Multi-cuisine restaurant sites often pack every dish into long cluttered lists, making it frustrating for visitors to browse specific cuisines.',
      designChallenge:
        'Keep Indian, Chinese, and Arabic offerings distinct and easy to browse while maintaining one consistent website style.',
      targetUsers: [
        'Diners checking the menu before visiting the restaurant',
        'Groups and families comparing Indian, Chinese, and Arabic dishes',
        'Mobile visitors looking up dishes and restaurant details quickly',
      ],
      designGoals: [
        'Organize the menu clearly by cuisine and category.',
        'Make sure the layout adapts cleanly from desktop monitors to mobile phones.',
        'Translate the Figma design accurately into HTML, CSS, and JavaScript.',
      ],
      userFlow: [
        { step: '01', title: 'Land', detail: 'See restaurant introduction and specialties' },
        { step: '02', title: 'Choose Cuisine', detail: 'Select Indian, Chinese, or Arabic' },
        { step: '03', title: 'Browse Menu', detail: 'Read dish highlights and sections' },
        { step: '04', title: 'Connect', detail: 'Find restaurant details and location' },
      ],
      wireframeNotes: [
        {
          screen: 'Desktop Header & Intro',
          focus: 'Simple navigation bar paired with a clear cuisine introduction.',
        },
        {
          screen: 'Menu Structure',
          focus: 'Consistent spacing between cuisine sections and individual dish items.',
        },
        {
          screen: 'Mobile Stack',
          focus: 'Single-column menu layout with comfortable tap targets.',
        },
      ],
      visualExploration: {
        palette: ['#0E0E10', '#DEC48E', '#FAF9F7', '#DFB7B5'],
        typography: 'Strong display headings with clean, readable menu copy',
        rationale:
          'Dark warm tones suit a grill dining atmosphere while light surfaces keep dish descriptions legible.',
      },
      finalScreens: [
        {
          title: 'Desktop Landing View',
          caption: 'Clear opening framing the three culinary specialties.',
          variant: 'desktop-hero',
        },
        {
          title: 'Multi-Cuisine Menu Sections',
          caption: 'Structured separation across Indian, Chinese, and Arabic selections.',
          variant: 'menu-arch',
        },
        {
          title: 'Responsive Mobile View',
          caption: 'Clean mobile navigation and readable single-column menu layout.',
          variant: 'mobile-view',
        },
      ],
      interactionDetails: [
        'Cuisine section switching and smooth scrolling between menu areas.',
        'Responsive navigation menu built with JavaScript.',
        'Hover highlights on menu cards for clearer visual feedback.',
      ],
      learningsAndImprovements:
        'Building the site myself after designing it in Figma taught me how font sizes and grid gaps behave across different screen widths. Next, I would add a dietary filter (veg/non-veg) and quick search across the menu.',
    },
  },
  {
    id: '03',
    slug: 'maison-crumbs',
    title: 'Maison Crumbs',
    category: 'Bakery Website',
    role: 'UI/UX Designer & Frontend Developer',
    tools: ['Figma', 'HTML', 'CSS', 'JavaScript'],
    accent: '#DFB7B5',
    externalUrl: 'https://bakery-website-henna.vercel.app',
    externalLabel: 'Visit Live Website',
    shortOverview:
      'A bakery website designed to improve product discovery, showcase bakery promotions, and make custom cake service exploration easier.',
    designChallenge:
      'Highlighting daily baked goods, seasonal promotions, and custom cake services together without crowding the page.',
    designApproach:
      'I separated the layout into clear visual sections—signature products, featured promotions, and a dedicated custom cake section—then coded it responsively.',
    uxDecisions: [
      'Featured promotions inline with the layout rather than using distracting popups.',
      'Gave custom cake services their own section so celebration customers can explore options easily.',
      'Tested breakpoints so pastry cards stay balanced across desktop and mobile.',
    ],
    finalOutcome:
      'Designed in Figma and launched as a responsive bakery website on Vercel.',
    showcaseHighlights: [
      'Elegant bakery website mockups',
      'Product presentation',
      'Promotional sections',
      'Custom cake exploration',
      'Responsive layouts',
    ],
    mockupType: 'maison-crumbs',
    image: '/images/maison-crumbs.jpg',
    caseStudy: {
      overview:
        'Maison Crumbs is a bakery website designed in Figma and developed with HTML, CSS, and JavaScript to showcase daily bakes, promotions, and custom cakes.',
      problemStatement:
        'Visitors coming for everyday pastries have different needs from people planning a custom birthday or wedding cake, so both journeys need clear entry points.',
      designChallenge:
        'Give daily products, seasonal offers, and custom cakes equal clarity in one responsive page.',
      targetUsers: [
        'Customers browsing daily breads, croissants, and pastries',
        'People looking for custom cakes for birthdays or events',
        'Mobile visitors checking bakery specials on the go',
      ],
      designGoals: [
        'Present bakery items with clean spacing and readable pricing/details.',
        'Highlight bakery promotions cleanly without visual noise.',
        'Make custom cake exploration easy to find and understand.',
      ],
      userFlow: [
        { step: '01', title: 'Explore', detail: 'View hero showcase and bakery intro' },
        { step: '02', title: 'Browse', detail: 'Scan signature pastries and breads' },
        { step: '03', title: 'Promotions', detail: 'Check featured seasonal specials' },
        { step: '04', title: 'Custom Cakes', detail: 'Explore custom cake services' },
      ],
      wireframeNotes: [
        {
          screen: 'Product Showcase',
          focus: 'Generous spacing around pastry cards so items are easy to scan.',
        },
        {
          screen: 'Promotions Band',
          focus: 'Split layout spotlighting current bakery offers cleanly.',
        },
        {
          screen: 'Custom Cake Section',
          focus: 'Clear overview of custom cake options and how to inquire.',
        },
      ],
      visualExploration: {
        palette: ['#FAF9F7', '#DFB7B5', '#DEC48E', '#141416'],
        typography: 'Warm editorial headings paired with clean sans-serif descriptions',
        rationale:
          'Soft blush and cream accents match a patisserie feel while dark ink keeps every label legible.',
      },
      finalScreens: [
        {
          title: 'Bakery Hero & Product Grid',
          caption: 'Clean presentation of daily baked goods.',
          variant: 'bakery-hero',
        },
        {
          title: 'Promotional Highlights',
          caption: 'Featured offers integrated naturally into the page flow.',
          variant: 'bakery-promos',
        },
        {
          title: 'Custom Cake & Mobile Layout',
          caption: 'Dedicated custom cake section adapted cleanly for mobile.',
          variant: 'bakery-custom',
        },
      ],
      interactionDetails: [
        'Smooth section navigation and responsive card hover feedback.',
        'Clean mobile menu behavior built with JavaScript.',
        'Clear call-to-action hierarchy guiding visitors toward custom cake details.',
      ],
      learningsAndImprovements:
        'This project taught me how whitespace affects brand tone—giving product cards room to breathe immediately made the bakery feel warmer. In a future version, I would add a simple interactive custom-cake inquiry form with flavor and size selectors.',
    },
  },
  {
    id: '04',
    slug: 'headsets',
    title: 'Headsets',
    category: 'Product Interface Concept',
    role: 'UI/UX Designer',
    tools: ['Figma'],
    accent: '#C8BFE0',
    externalUrl: 'https://bit.ly/4BmSpBI',
    externalLabel: 'View Figma Concept',
    shortOverview:
      'A product-shopping interface concept focused on clear product presentation, headset features, product details, and multiple color options.',
    designChallenge:
      'Many electronics product pages clutter the screen with specs, making it hard to compare color finishes and key features at a glance.',
    designApproach:
      'I designed a focused split-screen product interface in Figma that puts the headset silhouette, colorway swatches, and core specs side by side.',
    uxDecisions: [
      'Placed interactive color swatches directly beside the product preview.',
      'Summarized key headset features into short scannable callouts.',
      'Used clean negative space to keep attention on the product finish and CTA.',
    ],
    finalOutcome:
      'Created a clean product detail interface concept in Figma demonstrating colorway switching and feature hierarchy.',
    showcaseHighlights: [
      'Premium product mockups',
      'Product detail interface',
      'Color selection interactions',
      'Feature presentation',
    ],
    mockupType: 'headsets',
    image: '/images/headsets.jpg',
    caseStudy: {
      overview:
        'Headsets is a product detail UI concept designed in Figma to explore clean hardware presentation, colorway switching, and readable feature layout.',
      problemStatement:
        'Online shoppers comparing headphones often have to scroll past long marketing banners just to check available colors and essential features.',
      designChallenge:
        'Keep the product stage uncluttered while showing colorway options, product details, and key features in one clear view.',
      targetUsers: [
        'Shoppers comparing audio product finishes and aesthetics',
        'Everyday listeners checking comfort and core specs before buying',
        'Mobile and desktop e-commerce users expecting quick variant previews',
      ],
      designGoals: [
        'Give the headset product visual center stage.',
        'Make switching between color options obvious and immediate.',
        'Present key headset features concisely.',
      ],
      userFlow: [
        { step: '01', title: 'View Product', detail: 'Inspect the main headset visual' },
        { step: '02', title: 'Pick Color', detail: 'Switch between available finishes' },
        { step: '03', title: 'Check Specs', detail: 'Review key audio and comfort details' },
        { step: '04', title: 'Select', detail: 'Proceed with the primary action button' },
      ],
      wireframeNotes: [
        {
          screen: 'Split Product Stage',
          focus: 'Large visual area on the left paired with product details on the right.',
        },
        {
          screen: 'Color Swatch Row',
          focus: 'Clear active ring state showing which finish is currently selected.',
        },
        {
          screen: 'Feature Summary',
          focus: 'Short icon-and-text specs kept scannable below the title.',
        },
      ],
      visualExploration: {
        palette: ['#FAF9F7', '#C8BFE0', '#141416', '#DFB7B5'],
        typography: 'Clean geometric labels paired with refined product titles',
        rationale:
          'Soft muted lavender and light neutral backgrounds highlight subtle metallic and matte finishes without visual distraction.',
      },
      finalScreens: [
        {
          title: 'Product Detail Hero Stage',
          caption: 'Clean split layout balancing product image and details.',
          variant: 'headset-stage',
        },
        {
          title: 'Color Option Selector',
          caption: 'Clear swatch states updating the selected finish.',
          variant: 'headset-colors',
        },
        {
          title: 'Feature Presentation',
          caption: 'Short, readable headset feature highlights.',
          variant: 'headset-specs',
        },
      ],
      interactionDetails: [
        'Active swatch ring and smooth preview state changes when switching colors.',
        'Consistent button hierarchy separating color exploration from purchase action.',
        'Hover feedback on feature and variant controls.',
      ],
      learningsAndImprovements:
        'Designing a single focused product screen helped me practice visual hierarchy and restraint. As a next step, I would add multi-angle product thumbnails and a quick comparison view between models.',
    },
  },
  {
    id: '05',
    slug: 'personal-ui-ux-portfolio',
    title: 'Personal UI/UX Portfolio',
    category: 'Personal Branding and Portfolio Design',
    role: 'UI/UX Designer',
    tools: ['Figma', 'UI/UX Design', 'Responsive Layout'],
    accent: '#DFB7B5',
    externalUrl: 'https://bit.ly/4dQPozn',
    externalLabel: 'View Existing Portfolio',
    shortOverview:
      'A personal portfolio experience structured to present design projects, skills, and professional achievements through intuitive navigation and consistent visual elements.',
    designChallenge:
      'Organizing projects, skills, education, and achievements so recruiters can scan the highlights quickly and explore full work without getting lost.',
    designApproach:
      'I planned a predictable section structure with consistent card layouts, clear navigation links, and direct paths to live sites and Figma prototypes.',
    uxDecisions: [
      'Grouped sections logically (About, Skills, Projects, Achievements, Contact) for quick recruiter scanning.',
      'Reused consistent spacing and typography patterns across project summaries.',
      'Included direct links to live websites and prototypes on every project.',
    ],
    finalOutcome:
      'Built a cohesive personal portfolio foundation connecting my design projects, skills, and contact details in one place.',
    showcaseHighlights: [
      'Portfolio design',
      'Navigation structure',
      'Project presentation',
      'Responsive layout',
    ],
    mockupType: 'portfolio-concept',
    image: '/images/portfolio-showcase.jpg',
    caseStudy: {
      overview:
        'My personal portfolio project focused on organizing my UI/UX work, skills, achievements, and academic background into a clear, navigable experience.',
      problemStatement:
        'Hiring managers often review dozens of student portfolios quickly; if projects and contact info are hard to find, strong work gets overlooked.',
      designChallenge:
        'Present both design projects and technical background clearly while keeping navigation simple across desktop and mobile.',
      targetUsers: [
        'Recruiters scanning education, skills, and availability',
        'Design leads reviewing UI/UX case studies and Figma links',
        'Startup founders looking for designers who also understand frontend code',
      ],
      designGoals: [
        'Keep navigation simple so every section is one click away.',
        'Give each project consistent metadata: role, tools, overview, and links.',
        'Ensure clean layout responsiveness across screen sizes.',
      ],
      userFlow: [
        { step: '01', title: 'Intro', detail: 'See role, tagline, and quick summary' },
        { step: '02', title: 'Background', detail: 'Check approach, skills, and education' },
        { step: '03', title: 'Work', detail: 'Browse selected projects and live links' },
        { step: '04', title: 'Contact', detail: 'Reach out directly via email or links' },
      ],
      wireframeNotes: [
        {
          screen: 'Top Navigation',
          focus: 'Six clear links keeping section navigation predictable.',
        },
        {
          screen: 'Project Cards',
          focus: 'Uniform placement for title, tools, description, and action buttons.',
        },
        {
          screen: 'Responsive Grid',
          focus: 'Columns stacking cleanly from widescreen to mobile.',
        },
      ],
      visualExploration: {
        palette: ['#FAF9F7', '#141416', '#DEC48E', '#DFB7B5'],
        typography: 'Editorial serif headings paired with clean sans-serif text',
        rationale:
          'Balanced typography and calm spacing keep focus on the project previews rather than decorative clutter.',
      },
      finalScreens: [
        {
          title: 'Personal Branding & Hero',
          caption: 'Clear introduction and immediate links to work and contact.',
          variant: 'port-hero',
        },
        {
          title: 'Navigation Structure',
          caption: 'Straightforward section rhythm for easy scanning.',
          variant: 'port-nav',
        },
        {
          title: 'Project Presentation',
          caption: 'Consistent layout across all five featured works.',
          variant: 'port-grid',
        },
      ],
      interactionDetails: [
        'Smooth section scrolling with active navigation indicators.',
        'Clear hover states on project cards and external links.',
        'Accessible mobile menu drawer for smaller viewports.',
      ],
      learningsAndImprovements:
        'Iterating on my own portfolio taught me to cut unnecessary clutter and put projects and contact details front and center. I continue refining case studies as I build new projects and gather feedback.',
    },
  },
];

export const ACHIEVEMENTS = [
  {
    index: '01',
    award: 'Third Place',
    title: 'DesignX',
    category: 'Design Competition',
    surface: 'bg-[#F7ECC8]',
    accent: '#E8CE7B',
    photo: null,
  },
  {
    index: '02',
    award: 'Third Prize',
    title: 'Ideathon',
    category: 'Product & Idea Pitch',
    surface: 'bg-[#F6E4E2]',
    accent: '#E5B8B3',
    photo: null,
  },
  {
    index: '03',
    award: 'Participant',
    title: '24-Hour Hackathon at Sathyabama University',
    category: '24-Hour Hackathon',
    surface: 'bg-[#EFEBF9]',
    accent: '#C2B4DF',
  },
  {
    index: '04',
    award: 'Treasurer',
    title: 'Computer Science and Design Association, Kongu Engineering College',
    category: 'Leadership Role',
    surface: 'bg-[#E2EDE0]',
    accent: '#B1CCA9',
    photo: null,
  },
];

export const TIMELINE_ITEMS = [
  {
    stage: '01',
    period: '2023',
    label: 'Start · Class XII',
    title: 'Completed Class XII with 86%',
    subtitle: 'Higher Secondary Education',
    description:
      'Completed higher secondary schooling with 86% before entering Computer Science and Design.',
    metric: '86%',
    metricLabel: 'Score',
    accent: '#DFA8A4',
    images: [],
  },
  {
    stage: '02',
    period: '2024',
    label: 'Campus & Lab',
    title: 'Started B.E. Computer Science & Design — Lab Demos & Foundations',
    subtitle: 'Kongu Engineering College · Erode',
    description:
      'Built early engineering and design foundations, presenting lab projects and collaborating with teammates.',
    metric: 'Lab Demo',
    metricLabel: 'Milestone',
    accent: '#95B89C',
    images: [
      {
        src: '/images/lab-project-demo.jpg',
        caption: 'Lab Project Review & Team Demo — Kongu Engineering College',
      },
      {
        src: '/images/kongu-college.webp',
        caption: 'Kongu Engineering College Campus',
      },
    ],
  },
  {
    stage: '03',
    period: '2025–2026',
    label: 'Seminars & Hackathon',
    title: 'Department Seminars, Classroom Pitches & 24-Hour Hackathon',
    subtitle: 'Kongu Engineering College & Sathyabama University',
    description:
      'Presented technical topics in class, pitched ideas with peers, and competed in a 24-hour hackathon at Sathyabama University.',
    metric: '24-Hr',
    metricLabel: 'Hackathon',
    accent: '#B5A8DF',
    images: [
      {
        src: '/images/hackathon-sathyabama-1.jpg',
        caption: '24-Hour Hackathon Team Collaboration — Sathyabama University',
      },
      {
        src: '/images/classroom-pitch.jpg',
        caption: 'Classroom Presentation & Pitch — Kongu Engineering College',
      },
      {
        src: '/images/csd-presentation-2.jpg',
        caption: 'Department Seminar Presentation — Dept. of CSD',
      },
      {
        src: '/images/csd-presentation-1.jpg',
        caption: 'Interactive Classroom Activity — Dept. of CSD',
      },
    ],
  },
  {
    stage: '04',
    period: 'Current',
    label: 'Final Year',
    title: 'Final-Year Student Developing UI/UX Design & Frontend Skills',
    subtitle: 'Figma · Wireframing · Prototyping · HTML/CSS/JS · React',
    description:
      'Designing mobile and web interfaces in Figma and building responsive websites while serving as Treasurer of the CSD Association.',
    metric: 'UI/UX',
    metricLabel: 'Focus',
    accent: '#E2B75B',
    images: [
      {
        src: '/images/hackathon-sathyabama-2.jpg',
        caption: 'Hands-on Prototyping & Frontend Coding Session',
      },
    ],
  },
  {
    stage: '05',
    period: '2027',
    label: 'Finish · Goal',
    title: 'Expected Completion of B.E. Computer Science and Design',
    subtitle: 'Kongu Engineering College',
    description:
      'Completing my undergraduate degree in Computer Science and Design with a current CGPA of 7.99.',
    metric: '7.99',
    metricLabel: 'CGPA',
    accent: '#E2B75B',
    images: [
      {
        src: '/images/kongu-college.webp',
        caption: 'Kongu Engineering College · Class of 2027',
      },
    ],
  },
];
