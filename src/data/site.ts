export const siteConfig = {
  name: "Mastermind InnovateSphere",
  shortName: "MMIS",
  tagline: "Building Modern Digital Solutions",
  description:
    "We create scalable websites, software platforms, and impactful digital experiences while supporting students through educational initiatives.",
  email: "mastermindinnovatesphere@gmail.com",
  phone: "+91 7904019458",
  whatsapp: "917904019458",
  whatsappMessage: "Hello, I would like to know more about your services.",
  address: "Tamil Nadu, India",
  founded: "2021",
  teamSize: "10+",
  projectsCompleted: "7+",
  clientsSatisfied: "7+",
  socialLinks: {
    linkedin: "https://www.linkedin.com/in/mastermind-innovatesphere/",
    twitter: "",
    github: "",
    instagram: "",
  },
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/#selected-work" },
  { label: "Scholarship", href: "/scholarship" },
  { label: "Placement", href: "/placement" },
  { label: "Career", href: "/career" },
  { label: "Consultation", href: "/consultation" },
  { label: "Contact", href: "/contact" },
];

export type SelectedWorkItem = {
  name: string;
  category?: string;
  description?: string;
  tech: string[];
  sourceUrl?: string;
  liveUrl?: string;
};

export const featuredWork: SelectedWorkItem[] = [
  {
    name: "GamezToFly Academy",
    category: "Sports and booking",
    description:
      "We built a badminton academy website with a Firebase booking service and a responsive admin dashboard.",
    tech: ["JavaScript", "Firebase"],
  },
  {
    name: "JafiERP",
    category: "Business software",
    description: "We built an ERP system for accounting, sales, and purchasing.",
    tech: ["C#"],
  },
];

export const compactWork: SelectedWorkItem[] = [
  {
    name: "MultiVendor",
    description: "A multi-vendor storefront with vendor and admin interfaces.",
    tech: ["JavaScript"],
    sourceUrl: "https://github.com/SithickSahilAhamed/MultiVendor",
  },
  {
    name: "Ruqaya Portfolio",
    category: "Portfolio website",
    description: "A portfolio site for leadership in circular economy and waste management.",
    tech: ["TypeScript"],
    sourceUrl: "https://github.com/SithickSahilAhamed/Ruqaya_Portfolio",
    liveUrl: "https://www.ruqaya.org/",
  },
];

export const services = [
  {
    id: "web-development",
    icon: "Globe",
    title: "Website Development",
    description:
      "Custom, responsive websites built with modern technologies. From landing pages to complex web applications, we deliver pixel-perfect results.",
    features: ["Responsive Design", "SEO Optimized", "Fast Loading", "CMS Integration"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "ecommerce",
    icon: "ShoppingCart",
    title: "E-Commerce Solutions",
    description:
      "Full-featured online stores with payment integration, inventory management, and customer analytics to grow your business.",
    features: ["Payment Gateway", "Inventory Management", "Order Tracking", "Analytics Dashboard"],
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "audit-platforms",
    icon: "ClipboardCheck",
    title: "Audit & Enquiry Platforms",
    description:
      "Streamlined digital platforms for auditing processes, enquiry management, and compliance tracking with real-time dashboards.",
    features: ["Real-time Tracking", "Compliance Reports", "Multi-user Access", "Data Export"],
    color: "from-indigo-500 to-purple-500",
  },
  {
    id: "construction",
    icon: "Building2",
    title: "Construction Company Websites",
    description:
      "Professional websites for construction firms with project portfolios, service listings, and lead generation features.",
    features: ["Project Portfolio", "Lead Generation", "Gallery Showcase", "Quote Requests"],
    color: "from-orange-500 to-amber-500",
  },
  {
    id: "custom-software",
    icon: "Code2",
    title: "Custom Software Systems",
    description:
      "Tailored software solutions built to match your specific business workflows, automating processes and boosting efficiency.",
    features: ["Process Automation", "API Integration", "Cloud Deployment", "Scalable Architecture"],
    color: "from-cyan-500 to-teal-500",
  },
  {
    id: "uiux",
    icon: "Palette",
    title: "UI/UX Design",
    description:
      "Beautiful, intuitive interfaces designed with user psychology in mind. From wireframes to polished prototypes.",
    features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
    color: "from-rose-500 to-pink-500",
  },
  {
    id: "placement",
    icon: "Briefcase",
    title: "Placement Guidance",
    description:
      "Career mentorship and placement support for fresh graduates and professionals seeking growth in the tech industry.",
    features: ["Resume Review", "Mock Interviews", "Industry Mentorship", "Job Referrals"],
    color: "from-green-500 to-emerald-500",
  },
  {
    id: "consultation",
    icon: "MessageSquare",
    title: "Consultation Support",
    description:
      "Public guidance for banking, insurance, and educational queries. We help you navigate complex systems with clarity.",
    features: ["Banking Guidance", "Insurance Queries", "Educational Support", "Document Assistance"],
    color: "from-blue-500 to-indigo-500",
  },
];

export const projects = [
  {
    id: "jafi-associates",
    title: "JAFI Associates",
    category: "Auditing Firm Website",
    status: "Completed",
    statusColor: "emerald",
    description:
      "Professional auditing and financial consulting website with modern responsive design and business-focused UI. Built to establish credibility and attract clients.",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
    tech: ["Next.js", "Tailwind CSS", "Responsive UI"],
    features: ["Business-focused UI", "Service showcase", "Client inquiry forms", "Mobile responsive"],
    liveUrl: "https://jafiassociates.netlify.app/",
    altUrl: "https://jafiassociates.com/",
    color: "from-blue-500 to-indigo-500",
  },
  {
    id: "bubblee-institution",
    title: "Bubblee Institution",
    category: "Educational Institution Website",
    status: "Live & Active",
    statusColor: "green",
    description:
      "Modern educational institution website designed for student engagement, admissions, and academic information management with intuitive navigation.",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80",
    tech: ["React", "Tailwind CSS", "Modern UI"],
    features: ["Student engagement", "Admissions portal", "Academic info", "Course listings"],
    liveUrl: "https://golden-malabi-a9ecf5.netlify.app/",
    altUrl: "https://thebubbleeinstitution.in/",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "zilara-clothing",
    title: "Zilara Clothing",
    category: "Fashion E-Commerce Website",
    status: "Ongoing",
    statusColor: "amber",
    description:
      "Modern maternity and postpartum fashion e-commerce platform with clean UI and product showcase system, built for a seamless shopping experience.",
    image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&q=80",
    tech: ["Next.js", "E-Commerce UI", "Tailwind CSS"],
    features: ["Product catalogue", "Shopping cart", "Fashion showcase", "Mobile-first design"],
    liveUrl: "https://zilara.netlify.app/",
    altUrl: "",
    color: "from-rose-500 to-pink-500",
  },
  {
    id: "castlekey-construction",
    title: "CastleKey Construction",
    category: "Construction Company Website",
    status: "Completed",
    statusColor: "emerald",
    description:
      "Professional construction and real estate company website with project showcase and modern business branding. Designed to build trust and generate leads.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
    tech: ["Responsive Web Design", "Tailwind CSS"],
    features: ["Project portfolio", "Lead generation", "Business branding", "Service pages"],
    liveUrl: "https://castlekeys.netlify.app/",
    altUrl: "",
    color: "from-orange-500 to-amber-500",
  },
  {
    id: "yatra360",
    title: "Yatra360",
    category: "Devotional Application",
    status: "Ongoing",
    statusColor: "amber",
    description:
      "Spiritual and devotional digital platform focused on accessibility and modern user experience, connecting devotees with sacred content and guidance.",
    image: "https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=800&q=80",
    tech: ["React.js", "Tailwind CSS"],
    features: ["Devotional content", "Accessible design", "Modern UX", "Spiritual platform"],
    liveUrl: "https://yatra360.netlify.app/",
    altUrl: "",
    color: "from-indigo-500 to-purple-500",
  },
  {
    id: "sunfara",
    title: "Sunfara",
    category: "Soap & Lotion E-Commerce",
    status: "Ongoing",
    statusColor: "amber",
    description:
      "Modern skincare and wellness e-commerce website featuring premium product presentation and responsive shopping UI for soap and lotion products.",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80",
    tech: ["E-Commerce Design", "React", "Tailwind CSS"],
    features: ["Product showcase", "Premium UI", "Shopping experience", "Brand identity"],
    liveUrl: "https://sunfara.netlify.app/",
    altUrl: "",
    color: "from-cyan-500 to-teal-500",
  },
  {
    id: "habit-evolve",
    title: "Habit Evolve Tracker",
    category: "Habit Tracking Application",
    status: "Ongoing",
    statusColor: "amber",
    description:
      "Self-improvement and productivity tracking application with clean dashboard-style interface and motivational UX to help users build better daily habits.",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80",
    tech: ["React.js", "Modern Dashboard UI"],
    features: ["Habit tracking", "Progress dashboard", "Motivational UX", "Daily streaks"],
    liveUrl: "https://habitevolvespark.netlify.app/",
    altUrl: "",
    color: "from-green-500 to-emerald-500",
  },
];

export const stats = [
  { label: "Projects Completed", value: "7+", icon: "CheckCircle" },
  { label: "Happy Clients", value: "7+", icon: "Users" },
  { label: "Students Supported", value: "200+", icon: "GraduationCap" },
  { label: "Industries Served", value: "6+", icon: "Globe" },
];

export const industries = [
  { label: "Auditing & Finance", icon: "ClipboardCheck", color: "from-blue-500 to-indigo-500" },
  { label: "Education", icon: "GraduationCap", color: "from-purple-500 to-pink-500" },
  { label: "Fashion & E-Commerce", icon: "ShoppingCart", color: "from-rose-500 to-pink-500" },
  { label: "Construction & Real Estate", icon: "Building2", color: "from-orange-500 to-amber-500" },
  { label: "Devotional & Spiritual", icon: "Heart", color: "from-indigo-500 to-purple-500" },
  { label: "Wellness & Skincare", icon: "Sparkles", color: "from-cyan-500 to-teal-500" },
  { label: "Productivity Apps", icon: "Zap", color: "from-green-500 to-emerald-500" },
];

export const testimonials = [
  {
    name: "Jafi Associates",
    role: "Auditing & Financial Consulting Firm",
    content:
      "Mastermind InnovateSphere built us a professional website that truly represents our brand. The design is clean, modern, and our clients love it.",
    avatar: "/clients/jafi-associates.jpg",
    rating: 5,
  },
  {
    name: "Bubblee Institution",
    role: "Educational Institution",
    content:
      "Our new website has transformed how students and parents find information about our institution. Excellent work and very professional team.",
    avatar: "/clients/bubblee-institution.png",
    rating: 5,
  },
  {
    name: "CastleKey Construction",
    role: "Construction & Real Estate",
    content:
      "The website they delivered for our construction business is outstanding. It showcases our projects beautifully and has already brought in new clients.",
    avatar: "/clients/castlekey-construction.png",
    rating: 5,
  },
];

export const teamMembers = [
  {
    name: "Sithick Sahil Ahamed",
    role: "Founder & CEO",
    bio: "Full-stack developer with 5+ years of experience building scalable SaaS products and digital solutions.",
    avatar: "/team/sithick-sahil-ahamed.jpg",
    skills: ["Leadership", "Architecture", "Strategy"],
  },
  {
    name: "Parthiban",
    role: "Design Lead",
    bio: "UI/UX designer passionate about creating human-centered digital experiences that convert.",
    avatar: "/team/parthiban.png",
    skills: ["UI/UX", "Branding", "Figma"],
  },
  {
    name: "Prasanna",
    role: "CTO",
    bio: "React and Next.js specialist with a track record of building high-performance web applications.",
    avatar: "/team/prasanna.jpg",
    skills: ["React", "Next.js", "Tailwind"],
  },
];

export const careers = [
  {
    id: "frontend-dev-intern",
    title: "Frontend Development Intern",
    type: "Internship",
    location: "Remote",
    duration: "3 Months",
    description:
      "Build real client-facing interfaces using React, Next.js, and Tailwind CSS alongside our development team.",
    requirements: ["HTML, CSS & JavaScript fundamentals", "Familiarity with React", "Eagerness to learn and ship"],
  },
  {
    id: "backend-dev-intern",
    title: "Backend Development Intern",
    type: "Internship",
    location: "Remote",
    duration: "3 Months",
    description: "Work on APIs, databases, and server-side logic that power our client platforms.",
    requirements: ["Basic Node.js or similar backend experience", "Understanding of REST APIs", "Problem-solving mindset"],
  },
  {
    id: "uiux-design-intern",
    title: "UI/UX Design Intern",
    type: "Internship",
    location: "Remote",
    duration: "2–3 Months",
    description: "Design wireframes, prototypes, and polished interfaces for real client projects.",
    requirements: ["Familiarity with Figma", "Eye for clean, modern design", "Sample work or portfolio (student projects welcome)"],
  },
  {
    id: "digital-marketing-intern",
    title: "Digital Marketing Intern",
    type: "Internship",
    location: "Remote",
    duration: "2 Months",
    description: "Support content, social media, and outreach efforts that grow our client and community reach.",
    requirements: ["Interest in digital marketing", "Good communication skills", "Basic content creation experience"],
  },
];

export const faqItems = [
  {
    question: "How long does a typical website project take?",
    answer:
      "Project timelines vary based on complexity. A standard website takes 1–3 weeks, while complex e-commerce or software platforms may take 4–8 weeks. We provide a detailed timeline before starting.",
  },
  {
    question: "Do you offer post-launch support?",
    answer:
      "Yes! We offer comprehensive post-launch support including maintenance, updates, performance monitoring, and technical support for all our projects.",
  },
  {
    question: "How does the scholarship support work?",
    answer:
      "Students are selected manually based on genuine educational need and eligibility. We provide school bags, stationery, and learning materials. Applications are reviewed by our team.",
  },
  {
    question: "Is the placement guidance free?",
    answer:
      "We offer both free and premium placement guidance programs. Basic career counseling is free; structured mentorship programs have nominal fees.",
  },
  {
    question: "What technologies do you use?",
    answer:
      "We use modern tech stacks including Next.js, React, TypeScript, Tailwind CSS, and Node.js depending on project requirements.",
  },
  {
    question: "How can I contact you for a project?",
    answer:
      "You can reach us via email at mastermindinnovatesphere@gmail.com, call us at +91 7904019458, or message us on WhatsApp for a quick response.",
  },
];
