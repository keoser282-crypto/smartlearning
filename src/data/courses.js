export const categories = [
  "Web Development",
  "Programming",
  "Graphic Design",
  "Digital Marketing",
  "Cybersecurity",
  "Mobile App Development",
  "Database Management",
  "Artificial Intelligence",
  "Business Management",
  "English Language",
];

export const categoryDetails = [
  { name: "Web Development", description: "Design and build modern websites and web applications." },
  { name: "Programming", description: "Learn the logic and languages behind great software." },
  { name: "Graphic Design", description: "Turn ideas into clear, memorable visual experiences." },
  { name: "Digital Marketing", description: "Reach the right audience and grow brands online." },
  { name: "Cybersecurity", description: "Understand digital safety and protect valuable information." },
  { name: "Mobile App Development", description: "Create thoughtful experiences for phones and tablets." },
  { name: "Database Management", description: "Organize, query, and care for important data." },
  { name: "Artificial Intelligence", description: "Explore practical AI concepts and responsible tools." },
  { name: "Business Management", description: "Build the skills to lead projects and teams." },
  { name: "English Language", description: "Grow your confidence in everyday and professional English." },
];

export const instructors = [
  { name: "John Smith", title: "Senior Web Developer", subject: "Web Development", image: "https://i.pravatar.cc/400?img=12", bio: "John has spent over a decade building accessible, user-friendly websites and mentoring new developers.", expertise: ["HTML & CSS", "JavaScript", "React"], rating: 4.9 },
  { name: "Sarah Johnson", title: "Brand Designer", subject: "Graphic Design", image: "https://i.pravatar.cc/400?img=47", bio: "Sarah helps learners develop a strong visual voice through thoughtful design principles and hands-on projects.", expertise: ["Visual design", "Typography", "Branding"], rating: 4.9 },
  { name: "David Brown", title: "Digital Growth Strategist", subject: "Digital Marketing", image: "https://i.pravatar.cc/400?img=13", bio: "David has helped small teams build effective content and search strategies for more than eight years.", expertise: ["SEO", "Content strategy", "Analytics"], rating: 4.8 },
  { name: "Michael Lee", title: "Security Analyst", subject: "Cybersecurity", image: "https://i.pravatar.cc/400?img=11", bio: "Michael makes security fundamentals approachable, with a focus on safe, responsible everyday practices.", expertise: ["Security basics", "Risk awareness", "Privacy"], rating: 4.9 },
  { name: "Emily Davis", title: "Mobile Product Engineer", subject: "Mobile App Development", image: "https://i.pravatar.cc/400?img=44", bio: "Emily enjoys teaching the building blocks of useful mobile apps and creating polished user experiences.", expertise: ["Mobile UX", "App planning", "Prototyping"], rating: 4.8 },
  { name: "Robert Wilson", title: "Data Systems Consultant", subject: "Database Management", image: "https://i.pravatar.cc/400?img=14", bio: "Robert has designed data systems for growing teams and teaches database concepts with practical examples.", expertise: ["SQL", "Data modeling", "Reporting"], rating: 4.7 },
  { name: "Ava Chen", title: "Software Engineer", subject: "Programming", image: "https://i.pravatar.cc/400?img=49", bio: "Ava makes programming approachable by connecting core concepts to small, satisfying projects.", expertise: ["Python", "Problem solving", "Algorithms"], rating: 4.9 },
  { name: "Noah Patel", title: "AI Product Researcher", subject: "Artificial Intelligence", image: "https://i.pravatar.cc/400?img=60", bio: "Noah explores how AI tools work and how to use them thoughtfully in real-world workflows.", expertise: ["AI foundations", "Prompting", "Responsible AI"], rating: 4.8 },
  { name: "Olivia Martin", title: "Business Coach", subject: "Business Management", image: "https://i.pravatar.cc/400?img=45", bio: "Olivia supports new managers with practical tools for planning, communication, and team leadership.", expertise: ["Leadership", "Planning", "Communication"], rating: 4.9 },
  { name: "Daniel Kim", title: "English Language Educator", subject: "English Language", image: "https://i.pravatar.cc/400?img=8", bio: "Daniel creates encouraging lessons that help learners communicate more confidently at work and in daily life.", expertise: ["Conversation", "Writing", "Vocabulary"], rating: 4.8 },
];

const sampleReviews = [
  { name: "Mia T.", rating: 5, comment: "Clear explanations and a great pace. I could put the ideas into practice straight away." },
  { name: "Alex R.", rating: 5, comment: "A friendly, well-organized introduction. The examples made everything click." },
];

const createCourse = (course) => ({
  ...course,
  overview: course.overview || course.description,
  outcomes: course.outcomes || [
    `Understand the essential concepts of ${course.category.toLowerCase()}.`,
    "Apply what you learn through guided, practical exercises.",
    "Plan a next step to keep building your skills with confidence.",
  ],
  curriculum: course.curriculum || [
    { title: "Getting started", lessons: ["Course welcome and goals", "Tools and key ideas"] },
    { title: "Core concepts", lessons: ["The fundamentals", "Common patterns and examples"] },
    { title: "Put it into practice", lessons: ["A guided hands-on exercise", "Review and next steps"] },
  ],
  requirements: course.requirements || ["No prior experience required.", "A computer or mobile device and an internet connection."],
  reviews: sampleReviews,
});

export const courses = [
  createCourse({
    id: "1", title: "Complete Web Development", category: "Web Development", instructor: "John Smith", price: 29, rating: 4.9, students: 1200, image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900", description: "Learn HTML, CSS, JavaScript and React concepts while exploring how modern websites are planned and built.", level: "Beginner", duration: "8 weeks", overview: "Build a strong foundation in front-end development and learn how the pieces of a modern website fit together.", outcomes: ["Structure pages with semantic HTML.", "Style responsive layouts with CSS.", "Use JavaScript to add useful interactions.", "Understand the basics of building with React."], curriculum: [{ title: "The web and your tools", lessons: ["How websites work", "Setting up your workspace"] }, { title: "HTML and CSS foundations", lessons: ["Semantic page structure", "Layouts, color, and type"] }, { title: "JavaScript essentials", lessons: ["Variables and functions", "Events and interactivity"] }, { title: "Responsive project", lessons: ["Plan your page", "Build and review your portfolio site"] }],
  }),
  createCourse({
    id: "2", title: "Graphic Design Masterclass", category: "Graphic Design", instructor: "Sarah Johnson", price: 25, rating: 4.8, students: 950, image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=900", description: "Explore design principles, color, typography and visual communication through practical projects.", level: "Beginner", duration: "6 weeks", outcomes: ["Use visual hierarchy to guide attention.", "Choose color and type with purpose.", "Create a consistent visual identity."],
  }),
  createCourse({
    id: "3", title: "Digital Marketing Basics", category: "Digital Marketing", instructor: "David Brown", price: 19, rating: 4.7, students: 800, image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900", description: "Understand online audiences, content strategy, search engine basics and social media marketing.", level: "Beginner", duration: "5 weeks", outcomes: ["Describe the digital marketing landscape.", "Plan content for a defined audience.", "Use simple metrics to evaluate a campaign."],
  }),
  createCourse({
    id: "4", title: "Cybersecurity Fundamentals", category: "Cybersecurity", instructor: "Michael Lee", price: 35, rating: 4.9, students: 1500, image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=900", description: "Learn core cybersecurity concepts, common digital risks and responsible ways to protect information.", level: "Beginner", duration: "7 weeks", outcomes: ["Recognize common online risks.", "Build safer account and device habits.", "Understand basic privacy and security principles."],
  }),
  createCourse({
    id: "5", title: "Mobile App Development", category: "Mobile App Development", instructor: "Emily Davis", price: 30, rating: 4.8, students: 700, image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9?w=900", description: "Discover mobile app development concepts and the process of designing useful applications.", level: "Intermediate", duration: "9 weeks", outcomes: ["Plan a simple app experience.", "Understand mobile-first design patterns.", "Create a prototype and improve it with feedback."],
  }),
  createCourse({
    id: "6", title: "Database Management Essentials", category: "Database Management", instructor: "Robert Wilson", price: 22, rating: 4.6, students: 600, image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=900", description: "Understand tables, relationships, SQL queries and the foundations of database management.", level: "Beginner", duration: "4 weeks", outcomes: ["Model simple data relationships.", "Read and write foundational SQL queries.", "Recognize practices that keep data organized."],
  }),
  createCourse({
    id: "7", title: "Python Programming for Beginners", category: "Programming", instructor: "Ava Chen", price: 24, rating: 4.9, students: 1800, image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=900", description: "Start writing Python and learn programming fundamentals through small, practical challenges.", level: "Beginner", duration: "7 weeks", outcomes: ["Write clear Python statements and functions.", "Work with common data types and collections.", "Break a simple problem into manageable steps."],
  }),
  createCourse({
    id: "8", title: "AI Tools and Everyday Workflows", category: "Artificial Intelligence", instructor: "Noah Patel", price: 32, rating: 4.8, students: 1100, image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900", description: "Explore the basics of modern AI tools and learn how to use them thoughtfully for everyday tasks.", level: "Beginner", duration: "5 weeks", outcomes: ["Describe common AI concepts in plain language.", "Write clear prompts for everyday tasks.", "Recognize limitations and use AI responsibly."],
  }),
  createCourse({
    id: "9", title: "People-First Business Management", category: "Business Management", instructor: "Olivia Martin", price: 28, rating: 4.9, students: 760, image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900", description: "Build practical skills for planning projects, communicating clearly and supporting a team.", level: "Intermediate", duration: "6 weeks", outcomes: ["Set clear goals and priorities.", "Run more focused team conversations.", "Build a practical plan for a small project."],
  }),
  createCourse({
    id: "10", title: "Confident Everyday English", category: "English Language", instructor: "Daniel Kim", price: 18, rating: 4.8, students: 1300, image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=900", description: "Grow your everyday English vocabulary and feel more confident in conversations and writing.", level: "Beginner", duration: "6 weeks", outcomes: ["Use useful vocabulary in everyday conversations.", "Practice clear, polite written messages.", "Build a steady personal learning routine."],
  }),
];
