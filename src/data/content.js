// Central content store — keeps components clean and copy easy to update.

export const profile = {
  name: "Divya Vishalini S T",
  roles: [
    "Full Stack Developer",
    "Data Analyst",
    "Problem Solver",
    "Tech Enthusiast",
  ],
  email: "divyavishalini0906@gmail.com",
  phone: "+91 6369083661",
  location: "Virudhunagar, Tamil Nadu, India",
  college: "AAA College of Engineering",
  cgpa: "7.71",
  graduation: "2027",
  summary:
    "I am a Computer Science and Engineering undergraduate passionate about Full Stack Development, Data Analytics, Machine Learning and building impactful real-world solutions. I enjoy transforming data into meaningful insights and creating modern web applications.",
  social: {
    github: "https://github.com/",
    linkedin: "https://linkedin.com/",
    email: "mailto:divyavishalini0906@gmail.com",
  },
};

export const skills = [
  {
    group: "Frontend",
    accent: "blue",
    items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
  },
  {
    group: "Backend",
    accent: "violet",
    items: ["Node.js", "Express.js", "PHP"],
  },
  {
    group: "Database",
    accent: "cyan",
    items: ["SQL", "MongoDB", "MySQL"],
  },
  {
    group: "Programming",
    accent: "blue",
    items: ["Python", "Java"],
  },
  {
    group: "Data Analytics",
    accent: "violet",
    items: ["Power BI", "Pandas", "Matplotlib", "Machine Learning"],
  },
];

export const internship = {
  title: "Data Analyst Intern",
  company: "GB Tech Corp",
  period: "Internship",
  responsibilities: [
    "Data Cleaning",
    "Automation using Python",
    "Dashboard Development",
    "Data Visualization",
    "Feature Engineering",
    "Machine Learning Workflows",
  ],
};

export const projects = [
  {
    id: "eye-blink-iot",
    title: "Eye Blinking Sensor Using IoT",
    description:
      "Real-time drowsiness detection system using IoT and computer vision. Detects abnormal blinking patterns and triggers alerts for safety monitoring.",
    tech: ["IoT", "Arduino", "Python", "Computer Vision"],
    accent: "cyan",
  },
  {
    id: "traffic-volume",
    title: "Traffic Volume Prediction System",
    description:
      "Traffic prediction model using Linear Regression with data preprocessing, feature engineering, visualization and predictive analytics.",
    tech: ["Python", "Pandas", "Machine Learning", "Matplotlib"],
    accent: "blue",
  },
  {
    id: "sports-management",
    title: "Sports Management System",
    description:
      "Comprehensive sports administration platform including player registration, attendance management, scheduling, analytics and reporting.",
    tech: ["PHP", "SQL", "HTML", "CSS", "JavaScript"],
    accent: "violet",
  },
  {
    id: "spam-sms",
    title: "Spam SMS Detection System",
    description:
      "Machine Learning model that classifies SMS messages as spam or ham using Natural Language Processing techniques and TF-IDF vectorization.",
    tech: ["Python", "Machine Learning", "NLP", "Scikit-Learn"],
    accent: "cyan",
  },
];

export const dashboard = {
  title: "Route Level Performance Dashboard",
  subtitle: "Featured Analytics Dashboard",
  description:
    "Developed a Route Level Performance Dashboard in Power BI to monitor route efficiency, delay severity, traffic volume and operational performance using advanced data visualization techniques.",
  image: "/dashboard.png",
  metrics: [
    { label: "Routes Tracked", value: "238", note: "Count of PublishedLineName" },
    { label: "Avg. Delay", value: "61.55M", note: "Average of Delay_minutes" },
    { label: "Max Delay", value: "61.60M", note: "Max of Delay_minutes" },
  ],
  highlights: [
    "Trip volume breakdown per route across 238 active lines",
    "Delay severity visualized with a route-level treemap",
    "Delay frequency ranked across every published route",
    "Route-wise average delay table with sortable totals",
  ],
  tech: ["Power BI", "DAX", "Data Modeling", "ETL"],
};

export const certifications = [
  {
    title: "Oracle Cloud Infrastructure Foundation Associate",
    year: "2025",
  },
  {
    title: "Introduction to Cyber Security",
  },
  {
    title: "MongoDB Basics for Students",
  },
  {
    title: "AI for Beginners",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Dashboard", href: "#dashboard" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];
