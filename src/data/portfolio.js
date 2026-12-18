export const profile = {
  name: 'John Vincent F. Paragas',
  shortName: 'John Vincent',
  role: 'Web Developer',
  location: 'Bicos, Rizal, Nueva Ecija, Philippines',
  school: 'PHINMA Araullo University',
  degree: 'BS Information Technology',
  photo: '/images/profile.jpg',
  tagline:
    'I build practical web applications with Laravel, Vue, Quasar and Node.js — from inventory and booking systems to e-commerce platforms.',
  about: [
    'I am an Information Technology graduate of PHINMA Araullo University with a focus on full-stack web development. I enjoy turning real business processes — sales, inventory, scheduling and evaluation — into clean, reliable software.',
    'On the back end I work mainly with PHP and Laravel; on the front end I use Vue and Quasar to build responsive interfaces. I also hold a TESDA National Certificate II in Computer Systems Servicing, so I am comfortable with hardware, networking and server setup as well.',
  ],
  socials: [
    { label: 'GitHub', url: 'https://github.com/nachtalia', icon: 'github' },
    { label: 'Facebook', url: 'https://www.facebook.com/johnvincent.paragas.28', icon: 'facebook' },
  ],
}

export const stats = [
  { value: '9+', label: 'Projects built' },
  { value: 'NC II', label: 'TESDA certified' },
  { value: '6', label: 'Core technologies' },
]

export const skills = [
  { name: 'PHP', icon: '/icons/php.svg', area: 'Back end' },
  { name: 'Laravel', icon: '/icons/laravel.svg', area: 'Back end' },
  { name: 'Node.js', icon: '/icons/nodedotjs.svg', area: 'Back end' },
  { name: 'JavaScript', icon: '/icons/javascript.svg', area: 'Front end' },
  { name: 'Vue.js', icon: '/icons/vuedotjs.svg', area: 'Front end' },
  { name: 'Quasar', icon: '/icons/quasar.svg', area: 'Front end' },
]

export const otherSkills = [
  'HTML & CSS',
  'MySQL',
  'REST APIs',
  'Git & GitHub',
  'Android (mobile)',
  'Computer networking',
  'Server setup',
  'Hardware servicing',
]

export const projects = [
  {
    title: 'Point of Sale System',
    description:
      'Restaurant POS with a cashier terminal, table management, customer table ordering, inventory, transactions, role-based user management and an audit trail.',
    stack: ['/icons/quasar.svg', '/icons/vuedotjs.svg', '/icons/javascript.svg'],
    tags: ['Quasar', 'Vue 3', 'Firebase'],
    year: '2026',
    recent: true,
    link: 'https://github.com/nachtalia/POS',
    linkLabel: 'View on GitHub',
  },
  {
    title: 'Gapan City College SIS',
    description:
      'Student Information System covering admissions, enrollment, curriculum, classes, academic periods, employees and announcements, with PDF/Excel exports and email notifications.',
    stack: ['/icons/quasar.svg', '/icons/nodedotjs.svg', '/icons/vuedotjs.svg'],
    tags: ['Quasar', 'Node.js', 'Express', 'MongoDB'],
    year: '2025',
    recent: true,
    link: 'https://github.com/nachtalia/SIS',
    linkLabel: 'View on GitHub',
  },
  {
    title: 'Student Grading System',
    description:
      'Grade management system for teachers and students — sections, subjects, per-period grades and computed averages, with a separate student login.',
    stack: ['/icons/laravel.svg', '/icons/vuedotjs.svg', '/icons/php.svg'],
    tags: ['Laravel', 'Vue', 'Inertia'],
    year: '2025',
    recent: true,
    link: 'https://github.com/nachtalia/research',
    linkLabel: 'View on GitHub',
  },
  {
    title: 'Clinic Sales and Inventory System',
    description: 'Integrated system for tracking clinic sales, stock levels and inventory movement.',
    image: '/images/projects/clinic.jpg',
    tags: ['Web app', 'Inventory', 'Team project'],
    link: 'https://github.com/ijagamino/integration-project',
    linkLabel: 'View on GitHub',
  },
  {
    title: 'E-commerce Management System',
    description: 'Admin-side management platform for products, orders and store operations.',
    image: '/images/projects/mng.jpg',
    tags: ['Web app', 'E-commerce', 'Team project'],
    link: 'https://github.com/Astaltin/e-commerce-management',
    linkLabel: 'View on GitHub',
  },
  {
    title: 'Student Evaluator',
    description: 'Web application for recording and managing student evaluations.',
    image: '/images/projects/ite300.jpg',
    tags: ['Web app', 'Academic'],
    link: 'https://drive.google.com/drive/folders/1fK1EgzpFKJUTvPSGSfBE3aBgu2tIVYaJ?usp=drive_link',
    linkLabel: 'View files',
  },
  {
    title: 'Booking System',
    description: 'Reservation platform for scheduling and managing customer bookings.',
    image: '/images/projects/ite399.jpg',
    tags: ['Web app', 'Scheduling'],
    link: 'https://drive.google.com/drive/folders/1l18jjSyul-tiB6G3_032bQNxW4BzbvP8?usp=drive_link',
    linkLabel: 'View files',
  },
  {
    title: 'E-commerce Website',
    description: 'Online store with an admin panel for managing products, orders and payments.',
    image: '/images/projects/ecommerce.jpg',
    tags: ['PHP', 'MySQL', 'E-commerce'],
  },
  {
    title: 'Inventory Management App',
    description: 'Mobile app with user login for tracking inventory on the go.',
    image: '/images/projects/app.jpg',
    tags: ['Android', 'Mobile', 'Inventory'],
  },
]

export const certificates = [
  {
    title: 'National Certificate II — Computer Systems Servicing',
    issuer: 'TESDA',
    date: 'October 2024',
    image: '/images/certificates/nc.png',
    featured: true,
  },
  {
    title: 'Introduction to CSS',
    issuer: 'TESDA Online Program',
    date: 'September 2023',
    image: '/images/certificates/3.png',
  },
  {
    title: 'Setting Up Computer Networks',
    issuer: 'TESDA Online Program',
    date: 'September 2023',
    image: '/images/certificates/1.png',
  },
  {
    title: 'Setting Up Computer Servers',
    issuer: 'TESDA Online Program',
    date: 'September 2023',
    image: '/images/certificates/5.png',
  },
  {
    title: 'Maintaining Computer Systems and Networks',
    issuer: 'TESDA Online Program',
    date: 'September 2023',
    image: '/images/certificates/6.png',
  },
  {
    title: 'Installing and Configuring Computer Systems',
    issuer: 'TESDA Online Program',
    date: 'September 2023',
    image: '/images/certificates/7.png',
  },
]
