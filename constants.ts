import { GraduationCap, Briefcase, Award, Code, Globe, Layout, Server, Database, Layers, Wrench, Zap } from 'lucide-react';

export const PERSONAL_INFO = {
  name: "Ajay Chavan",
  role: "AEM Developer | Java Specialist",
  email: "lclasicoaj@gmail.com",
  phone: "+91-7743885672",
  location: "Pune, India",
  linkedin: "https://www.linkedin.com/in/ajay-chavan-bb6b8b179/",
  summary: "Dedicated AEM Developer with ~6 years of experience in the IT industry, specializing in Adobe Experience Manager (AEM) solutions. Expertise in designing, developing, and implementing custom AEM components, templates, and workflows. Strong understanding of blueprint-live copy sites approach and experience working with Multiple Site Manager (MSM).",
  // Set this to the public path or URL of your resume file. If you place the file in the project's `public` folder
  // name it `/resume.pdf` and it will be downloadable via the button below.
  resume: '/resume.pdf'
};

export const NAVIGATION_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Education', href: '#education' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
];

export const EXPERIENCE = [
  {
    company: "Dentsu",
    location: "Pune",
    role: "Sr. AEM Developer",
    period: "Dec 2024 – Current",
    description: [
      "Lead the design and development of complex Adobe Experience Manager (AEM) solutions, ensuring scalability and performance.",
      "Architect and implement custom AEM components, templates, Sling Models, and OSGi services using Java and HTL.",
      "Manage and optimize AEM Cloud Service environments, focusing on CI/CD pipelines and dispatcher configurations.",
      "Drive the implementation of Multiple Site Manager (MSM) for global deployments via Blueprints and Live Copies.",
      "Oversee integration of AEM with third-party systems and Adobe Marketing Cloud products."
    ]
  },
  {
    company: "Adobe",
    location: "Remote/Office",
    role: "Technical Product Consultant - AEM",
    period: "May 2023 – Dec 2024", 
    description: [
      "Troubleshoot and resolve complex implementation issues within Adobe Experience Manager.",
      "Develop and maintain Splunk dashboards for monitoring and analyzing customer environments.",
      "Manage escalated customer environments, implementing code fixes to provide swift resolutions.",
      "Collaborate with cross-functional teams to ensure adherence to best practices for User Experience."
    ]
  },
  {
    company: "L&T Infotech",
    location: "Pune",
    role: "AEM Developer",
    period: "Jan 2021 – May 2023",
    description: [
      "Developed and managed content within the AEM platform, creating custom-built components and templates.",
      "Achieved seamless integration of multiple Adobe products with AEM Cloud.",
      "Conducted Java upgrades and implemented dispatcher security changes.",
      "Implemented SEO best practices and optimized web content for better search engine performance."
    ]
  }
];

export const PROJECTS = [
  {
    title: "Global MSM Implementation",
    description: "Architected a Multi Site Manager (MSM) strategy for a global client, enabling efficient content inheritance and localization across 20+ regions using Blueprints and Live Copies.",
    tags: ["AEM Sites", "MSM", "Java", "Blueprint"],
    icon: Globe
  },
  {
    title: "AEM Cloud Migration & CI/CD",
    description: "Managed the migration of on-premise AEM infrastructure to AEM as a Cloud Service. Optimized CI/CD pipelines and configured Dispatcher for enhanced security and caching performance.",
    tags: ["AEM Cloud", "Dispatcher", "CI/CD", "DevOps"],
    icon: Server
  },
  {
    title: "Analytics & Target Integration",
    description: "Seamlessly integrated AEM with Adobe Analytics and Adobe Target to drive data-driven personalization and user experience improvements across high-traffic digital properties.",
    tags: ["Adobe Analytics", "Adobe Target", "Integration", "JS"],
    icon: Database
  },
  {
    title: "Custom Component Suite",
    description: "Developed a library of reusable, responsive AEM components and templates using HTL and Sling Models, significantly reducing time-to-market for new content pages.",
    tags: ["HTL", "Sling Models", "Java", "OSGi"],
    icon: Layout
  }
];

export const SKILLS = [
  { 
    category: "Core AEM", 
    icon: Layers,
    items: ["AEM Sites", "AEM as a Cloud Service", "MSM (Multi Site Manager)", "Sling Models", "OSGi Services", "Dispatcher", "HTL (Sightly)", "Workflow Implementation"] 
  },
  { 
    category: "Development", 
    icon: Code,
    items: ["Java", "JavaScript", "HTML5", "CSS3", "JSON", "XML", "Git/GitHub", "Maven"] 
  },
  { 
    category: "Tools & DevOps", 
    icon: Wrench,
    items: ["Splunk", "Jira", "Confluence", "Jenkins", "VS Code", "IntelliJ IDEA", "Browser DevTools"] 
  },
  { 
    category: "Other", 
    icon: Zap,
    items: ["SEO Optimization", "DAM Asset Management", "Performance Tuning", "Unit Testing (JUnit5, AEM Mocks)"] 
  },
];

export const EDUCATION = [
  {
    degree: "B.E. in Computer Science",
    institution: "Pune University",
    location: "Pune, MH",
    period: "July 2016 – July 2020",
    details: "Graduated with a focus on core computer science fundamentals and software engineering."
  }
];

export const CERTIFICATIONS = [
  {
    title: "Adobe Certified Professional",
    subtitle: "Adobe Experience Manager Developer",
    issuer: "Adobe",
    date: "Active",
    link: "https://www.credly.com/badges/4ca566ee-7ef0-4294-bf0d-8add12215494"
  },
  {
    title: "Adobe Certified Professional",
    subtitle: "Adobe Experience Manager Business Practitioner",
    issuer: "Adobe",
    date: "Active",
    link: "http://credly.com/badges/6b05d690-654c-4fd4-98c9-e5d40838f634/linked_in_profile"
  },
  {
    title: "Adobe Certified Expert",
    subtitle: "Adobe Experience Manager Sites Developer",
    issuer: "Adobe",
    date: "Active",
    link: "https://certification.adobe.com/credential/verify/143837d8-32d0-465d-84f8-dc22a8d10c28"
  }
];
