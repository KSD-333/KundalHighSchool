// Site-wide data and mock content for Academic High & Jr. College, Kundal

export const siteConfig = {
  name: "Academic High & Jr. College, Kundal",
  shortName: "Academic Kundal",
  description: "Shaping Futures in Kundal",
  tagline: "Excellence in Education Since 1985",
  address: "Survey No. 123, Main Road, Kundal, Sangli District, Maharashtra 416303",
  phone: "+91 98765 43210",
  altPhone: "+91 02342 234567",
  email: "info@academickundal.edu.in",
  admissionsEmail: "admissions@academickundal.edu.in",
  officeHours: "Mon - Sat: 9:00 AM - 5:00 PM",
  emergencyContact: "+91 98765 00000",
  socialLinks: {
    facebook: "https://facebook.com/academickundal",
    instagram: "https://instagram.com/academickundal",
    twitter: "https://twitter.com/academickundal",
    youtube: "https://youtube.com/academickundal",
    linkedin: "https://linkedin.com/school/academickundal",
  },
}

export const navigation = [
  { name: "Home", href: "/" },
  {
    name: "About",
    href: "/about",
    children: [
      { name: "Vision & Mission", href: "/about#vision-mission" },
      { name: "Principal's Message", href: "/about#principals-message" },
      { name: "Management", href: "/about#management" },
    ],
  },
  {
    name: "Academics",
    href: "/academics",
    children: [
      { name: "High School (6-10)", href: "/academics/high-school" },
      { name: "Junior College (XI-XII)", href: "/academics/junior-college" },
      { name: "Faculty Directory", href: "/academics/faculty" },
      { name: "Timetable & Downloads", href: "/academics/downloads" },
    ],
  },
  {
    name: "Admissions",
    href: "/admissions",
    children: [
      { name: "Eligibility & Fees", href: "/admissions#eligibility" },
      { name: "Scholarships", href: "/admissions#scholarships" },
      { name: "Apply Now", href: "/admissions/apply" },
    ],
  },
  { name: "Campus Life", href: "/campus-life" },
  { name: "Achievements", href: "/achievements" },
  { name: "Gallery", href: "/gallery" },
  { name: "Notices", href: "/notices" },
  { name: "Contact", href: "/contact" },
]

export const quickStats = [
  { label: "Years of Excellence", value: "39+", suffix: "" },
  { label: "Students Enrolled", value: "2,500", suffix: "+" },
  { label: "Expert Faculty", value: "85", suffix: "+" },
  { label: "Board Results", value: "98", suffix: "%" },
]

export const notices = [
  {
    id: "1",
    title: "Annual Day Celebration 2025-26",
    excerpt: "All students are invited to participate in the Annual Day celebrations scheduled for 15th March.",
    date: "2026-01-25",
    category: "Event",
    slug: "annual-day-celebration-2025-26",
    content: "All students are invited to participate in the Annual Day celebrations scheduled for 15th March 2026. Cultural programs, prize distribution, and special performances will be held. Parents are cordially invited to attend.",
  },
  {
    id: "2",
    title: "Board Examination Schedule Released",
    excerpt: "The Class X and XII board examination timetable has been released. Students can download from the portal.",
    date: "2026-01-20",
    category: "Exam",
    slug: "board-examination-schedule-2026",
    content: "The Maharashtra State Board of Secondary and Higher Secondary Education has released the examination schedule for Class X and XII. All students are advised to download the timetable and prepare accordingly.",
  },
  {
    id: "3",
    title: "Republic Day Holiday Notice",
    excerpt: "The institution will remain closed on 26th January 2026 on account of Republic Day.",
    date: "2026-01-18",
    category: "Holiday",
    slug: "republic-day-holiday-2026",
    content: "The institution will remain closed on 26th January 2026 on account of Republic Day. Regular classes will resume from 27th January.",
  },
  {
    id: "4",
    title: "Science Exhibition - Call for Entries",
    excerpt: "Inter-school Science Exhibition entries are now open. Last date for submission: 10th February.",
    date: "2026-01-15",
    category: "Event",
    slug: "science-exhibition-2026",
    content: "We are organizing the annual Inter-school Science Exhibition. Students from classes 6-12 can participate. Theme: 'Sustainable Technology'. Submit your project proposals by 10th February 2026.",
  },
  {
    id: "5",
    title: "Parent-Teacher Meeting Schedule",
    excerpt: "PTM for all classes will be held on Saturday, 8th February 2026 from 10 AM to 1 PM.",
    date: "2026-01-12",
    category: "Event",
    slug: "ptm-february-2026",
    content: "Parent-Teacher Meeting for all classes will be held on Saturday, 8th February 2026. Timing: 10:00 AM to 1:00 PM. Parents are requested to collect progress cards and discuss academic performance with respective class teachers.",
  },
]

export const events = [
  {
    id: "1",
    title: "Annual Sports Day",
    date: "2026-02-20",
    time: "8:00 AM - 5:00 PM",
    location: "School Sports Ground",
    description: "Inter-house athletic competitions and prize distribution ceremony.",
  },
  {
    id: "2",
    title: "Science Fair 2026",
    date: "2026-02-28",
    time: "10:00 AM - 4:00 PM",
    location: "Main Auditorium",
    description: "Showcase of innovative student projects and experiments.",
  },
  {
    id: "3",
    title: "Career Guidance Workshop",
    date: "2026-03-05",
    time: "11:00 AM - 2:00 PM",
    location: "Seminar Hall",
    description: "Expert session on career options after Class X and XII.",
  },
]

export const facilities = [
  {
    title: "Modern Science Labs",
    description: "State-of-the-art Physics, Chemistry, and Biology laboratories with latest equipment.",
    icon: "flask",
  },
  {
    title: "Digital Library",
    description: "Extensive collection of books, journals, and digital resources for research and learning.",
    icon: "book",
  },
  {
    title: "Sports Complex",
    description: "Multi-sport facility with cricket, football, basketball courts, and indoor games.",
    icon: "trophy",
  },
  {
    title: "Smart Classrooms",
    description: "Interactive whiteboards, projectors, and digital learning tools in every classroom.",
    icon: "monitor",
  },
  {
    title: "Transport Service",
    description: "Safe and comfortable bus service covering all major areas of Kundal and surroundings.",
    icon: "bus",
  },
  {
    title: "Computer Centre",
    description: "Well-equipped computer labs with high-speed internet and latest software.",
    icon: "computer",
  },
]

export const testimonials = [
  {
    id: "1",
    name: "Priya Deshmukh",
    role: "Parent of Class X Student",
    content: "The dedicated faculty and supportive environment have helped my daughter excel in academics. The school's focus on holistic development is commendable.",
    avatar: "/avatars/parent-1.jpg",
  },
  {
    id: "2",
    name: "Rahul Patil",
    role: "Alumni, Batch of 2020",
    content: "Academic Kundal gave me the foundation I needed to pursue engineering at a top institute. The teachers here go above and beyond for students.",
    avatar: "/avatars/alumni-1.jpg",
  },
  {
    id: "3",
    name: "Dr. Suresh Jadhav",
    role: "Parent of Junior College Student",
    content: "Excellent infrastructure and quality education at affordable fees. The science stream faculty is exceptional.",
    avatar: "/avatars/parent-2.jpg",
  },
]

export const faculty = [
  {
    id: "1",
    name: "Dr. Anand Kulkarni",
    designation: "Principal",
    department: "Administration",
    qualification: "M.Sc., Ph.D., B.Ed.",
    experience: "25 years",
    image: "/faculty/principal.jpg",
  },
  {
    id: "2",
    name: "Mrs. Sunita Sharma",
    designation: "Vice Principal",
    department: "Administration",
    qualification: "M.A., B.Ed.",
    experience: "20 years",
    image: "/faculty/vice-principal.jpg",
  },
  {
    id: "3",
    name: "Mr. Rajesh Pawar",
    designation: "HOD - Science",
    department: "Science",
    qualification: "M.Sc. Physics, B.Ed.",
    experience: "18 years",
    image: "/faculty/hod-science.jpg",
  },
  {
    id: "4",
    name: "Mrs. Kavita Joshi",
    designation: "HOD - Commerce",
    department: "Commerce",
    qualification: "M.Com., M.Phil., B.Ed.",
    experience: "15 years",
    image: "/faculty/hod-commerce.jpg",
  },
  {
    id: "5",
    name: "Mr. Vikram Singh",
    designation: "HOD - Arts",
    department: "Arts",
    qualification: "M.A. English, B.Ed.",
    experience: "16 years",
    image: "/faculty/hod-arts.jpg",
  },
  {
    id: "6",
    name: "Mrs. Prachi Desai",
    designation: "Senior Teacher",
    department: "Mathematics",
    qualification: "M.Sc. Mathematics, B.Ed.",
    experience: "12 years",
    image: "/faculty/math-teacher.jpg",
  },
]

export const achievements = [
  {
    year: "2025",
    title: "100% Board Results",
    description: "All students passed Class X and XII board examinations with distinction.",
    category: "Results",
  },
  {
    year: "2025",
    title: "State Science Olympiad Winners",
    description: "3 students secured top 10 positions in Maharashtra State Science Olympiad.",
    category: "Awards",
  },
  {
    year: "2024",
    title: "Best School Award - Sangli District",
    description: "Recognized for excellence in education and infrastructure by District Administration.",
    category: "Awards",
  },
  {
    year: "2024",
    title: "Inter-School Sports Champions",
    description: "Won overall championship in District-level Inter-school Sports Competition.",
    category: "Sports",
  },
]

export const toppers = [
  {
    name: "Sneha Kulkarni",
    class: "XII Science",
    percentage: "98.6%",
    year: "2025",
    image: "/toppers/topper-1.jpg",
  },
  {
    name: "Aditya Patil",
    class: "XII Commerce",
    percentage: "97.2%",
    year: "2025",
    image: "/toppers/topper-2.jpg",
  },
  {
    name: "Priya Jadhav",
    class: "X",
    percentage: "99.2%",
    year: "2025",
    image: "/toppers/topper-3.jpg",
  },
]

export const galleryCategories = [
  { id: "all", name: "All" },
  { id: "campus", name: "Campus" },
  { id: "events", name: "Events" },
  { id: "sports", name: "Sports" },
  { id: "labs", name: "Laboratories" },
  { id: "celebrations", name: "Celebrations" },
]

export const galleryImages = [
  { id: "1", src: "/gallery/campus-1.jpg", alt: "Main Building", category: "campus" },
  { id: "2", src: "/gallery/campus-2.jpg", alt: "Library", category: "campus" },
  { id: "3", src: "/gallery/event-1.jpg", alt: "Annual Day 2025", category: "events" },
  { id: "4", src: "/gallery/event-2.jpg", alt: "Science Exhibition", category: "events" },
  { id: "5", src: "/gallery/sports-1.jpg", alt: "Sports Day", category: "sports" },
  { id: "6", src: "/gallery/sports-2.jpg", alt: "Cricket Match", category: "sports" },
  { id: "7", src: "/gallery/lab-1.jpg", alt: "Physics Lab", category: "labs" },
  { id: "8", src: "/gallery/lab-2.jpg", alt: "Computer Lab", category: "labs" },
  { id: "9", src: "/gallery/celebration-1.jpg", alt: "Independence Day", category: "celebrations" },
  { id: "10", src: "/gallery/celebration-2.jpg", alt: "Diwali Celebration", category: "celebrations" },
]

export const feeStructure = [
  {
    class: "VI - VIII",
    tuitionFee: "24,000",
    admissionFee: "5,000",
    annualCharges: "8,000",
    total: "37,000",
  },
  {
    class: "IX - X",
    tuitionFee: "28,000",
    admissionFee: "5,000",
    annualCharges: "10,000",
    total: "43,000",
  },
  {
    class: "XI - XII (Science)",
    tuitionFee: "35,000",
    admissionFee: "8,000",
    annualCharges: "12,000",
    total: "55,000",
  },
  {
    class: "XI - XII (Commerce)",
    tuitionFee: "30,000",
    admissionFee: "8,000",
    annualCharges: "10,000",
    total: "48,000",
  },
  {
    class: "XI - XII (Arts)",
    tuitionFee: "28,000",
    admissionFee: "8,000",
    annualCharges: "10,000",
    total: "46,000",
  },
]

export const admissionSteps = [
  {
    step: 1,
    title: "Enquiry",
    description: "Visit our campus or submit online enquiry form",
  },
  {
    step: 2,
    title: "Application",
    description: "Fill the admission form with required documents",
  },
  {
    step: 3,
    title: "Document Verification",
    description: "Submit original documents for verification",
  },
  {
    step: 4,
    title: "Interaction",
    description: "Brief interaction with the Principal",
  },
  {
    step: 5,
    title: "Confirmation",
    description: "Fee payment and admission confirmation",
  },
]

export const faqs = [
  {
    question: "What is the admission process for new students?",
    answer: "The admission process involves submitting an enquiry, filling the application form, document verification, a brief interaction with the Principal, and fee payment. The entire process typically takes 5-7 working days.",
  },
  {
    question: "What streams are available in Junior College?",
    answer: "We offer three streams in Junior College (Class XI-XII): Science (Physics, Chemistry, Mathematics/Biology), Commerce (with Computer Science/IT option), and Arts (with various language and humanities subjects).",
  },
  {
    question: "Is hostel facility available?",
    answer: "Currently, we do not have hostel facilities. However, we can assist outstation students in finding suitable paying guest accommodations near the campus.",
  },
  {
    question: "What are the school timings?",
    answer: "School operates from 8:00 AM to 3:30 PM for High School (Mon-Sat) and 7:30 AM to 1:30 PM for Junior College (Mon-Sat). Extra classes and activities may extend beyond these hours.",
  },
  {
    question: "Are scholarships available?",
    answer: "Yes, we offer merit-based scholarships for students scoring above 90% in previous examinations. We also have special scholarships for economically weaker sections and sports achievers.",
  },
  {
    question: "What is the student-teacher ratio?",
    answer: "We maintain a healthy student-teacher ratio of approximately 25:1, ensuring personalized attention for every student.",
  },
]

export const importantDates = [
  { date: "Jan 15, 2026", event: "Online Applications Open" },
  { date: "Mar 15, 2026", event: "Application Deadline" },
  { date: "Apr 1-10, 2026", event: "Document Verification" },
  { date: "Apr 15-20, 2026", event: "Principal Interaction" },
  { date: "May 1, 2026", event: "Results Announcement" },
  { date: "May 15, 2026", event: "Fee Payment Deadline" },
  { date: "Jun 15, 2026", event: "Session Begins" },
]

export const upcomingEvents = [
  {
    title: "Annual Sports Day",
    date: "Feb 20, 2026",
    time: "8:00 AM - 5:00 PM",
    location: "School Sports Ground",
    description: "Inter-house athletic competitions and prize distribution ceremony.",
  },
  {
    title: "Science Fair 2026",
    date: "Feb 28, 2026",
    time: "10:00 AM - 4:00 PM",
    location: "Main Auditorium",
    description: "Showcase of innovative student projects and experiments.",
  },
  {
    title: "Career Guidance Workshop",
    date: "Mar 5, 2026",
    time: "11:00 AM - 2:00 PM",
    location: "Seminar Hall",
    description: "Expert session on career options after Class X and XII.",
  },
  {
    title: "Parent-Teacher Meeting",
    date: "Mar 12, 2026",
    time: "10:00 AM - 1:00 PM",
    location: "Respective Classrooms",
    description: "Discuss student progress and address academic concerns.",
  },
]

export const academicCalendar = [
  {
    month: "January 2026",
    events: [
      { date: "1", title: "New Year Holiday", type: "holiday" },
      { date: "15", title: "Unit Test 3 Begins", type: "exam" },
      { date: "26", title: "Republic Day", type: "holiday" },
    ],
  },
  {
    month: "February 2026",
    events: [
      { date: "5", title: "Unit Test 3 Results", type: "academic" },
      { date: "15", title: "Pre-Board Examinations Begin", type: "exam" },
      { date: "20", title: "Annual Sports Day", type: "event" },
    ],
  },
  {
    month: "March 2026",
    events: [
      { date: "1", title: "Board Exam Preparation Leave", type: "academic" },
      { date: "5", title: "Career Guidance Workshop", type: "event" },
      { date: "15", title: "Board Examinations Begin", type: "exam" },
    ],
  },
  {
    month: "April 2026",
    events: [
      { date: "1-10", title: "Admission Document Verification", type: "academic" },
      { date: "14", title: "Ambedkar Jayanti", type: "holiday" },
      { date: "15-20", title: "Principal Interaction for New Admissions", type: "academic" },
    ],
  },
]

export const policies = [
  {
    title: "Privacy Policy",
    slug: "privacy-policy",
    lastUpdated: "2025-01-01",
    content: `
      <h2>Information We Collect</h2>
      <p>We collect information you provide directly to us, such as when you fill out admission forms, contact us, or subscribe to our newsletter.</p>
      
      <h2>How We Use Your Information</h2>
      <p>We use the information we collect to process admissions, communicate important updates, and improve our services.</p>
      
      <h2>Information Sharing</h2>
      <p>We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as required by law or educational authorities.</p>
      
      <h2>Data Security</h2>
      <p>We implement appropriate security measures to protect your personal information against unauthorized access or disclosure.</p>
    `,
  },
  {
    title: "Terms of Service",
    slug: "terms-of-service",
    lastUpdated: "2025-01-01",
    content: `
      <h2>Acceptance of Terms</h2>
      <p>By accessing and using this website, you accept and agree to be bound by these terms and conditions.</p>
      
      <h2>Use of Website</h2>
      <p>This website is for informational purposes only. Content may be updated without notice.</p>
      
      <h2>Intellectual Property</h2>
      <p>All content on this website, including text, images, and logos, is the property of Academic High & Jr. College, Kundal.</p>
    `,
  },
  {
    title: "Refund & Cancellation Policy",
    slug: "refund-policy",
    lastUpdated: "2025-01-01",
    content: `
      <h2>Fee Refund Policy</h2>
      <p>Admission fees are non-refundable. Tuition fees may be refunded as follows:</p>
      <ul>
        <li>Before session starts: 90% refund</li>
        <li>Within 15 days of session: 75% refund</li>
        <li>Within 30 days of session: 50% refund</li>
        <li>After 30 days: No refund</li>
      </ul>
      
      <h2>Cancellation Process</h2>
      <p>To cancel admission, submit a written application to the Principal's office with a valid reason.</p>
    `,
  },
  {
    title: "Child Safety Policy",
    slug: "child-safety-policy",
    lastUpdated: "2025-01-01",
    content: `
      <h2>Our Commitment</h2>
      <p>Academic High & Jr. College, Kundal is committed to providing a safe and secure environment for all students.</p>
      
      <h2>Safety Measures</h2>
      <ul>
        <li>CCTV surveillance across campus</li>
        <li>Verified staff background checks</li>
        <li>Trained security personnel at all entry points</li>
        <li>Anti-bullying policies and counseling support</li>
        <li>Regular safety drills and awareness programs</li>
      </ul>
      
      <h2>Reporting Concerns</h2>
      <p>Any concerns regarding child safety can be reported to our dedicated Child Safety Officer or through the confidential helpline.</p>
    `,
  },
]
