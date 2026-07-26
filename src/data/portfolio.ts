import type { ContactLink, Project, SkillGroup, TimelineItem } from '@/types/portfolio';

export const profile = {
  name: 'Bhavin',
  designation: 'Mechanical Engineer | MEP Engineer',
  intro:
    'MEP Engineer at Larsen and Toubro (ECC) with hands-on exposure to HVAC works, fire fighting works, site planning, billing, procurement, testing, commissioning, CAD modeling, and technical project execution.',
  objective:
    'To obtain a position that allows him to utilize technical skills, experience, and willingness to learn in making an organization successful.',
  photo: '/assets/bhavin.jpeg',
  resume: '/Resume-Bhavin.pdf',
  location: 'Lucknow, Uttar Pradesh, India',
};

export const contactLinks: ContactLink[] = [
  {
    label: 'Email',
    value: 'bhavink1235@gmail.com',
    href: 'mailto:bhavink1235@gmail.com',
  },
  {
    label: 'Phone',
    value: '+91 81158 94262',
    href: 'tel:+918115894262',
  },
  {
    label: 'Location',
    value: 'Lucknow, Uttar Pradesh, India',
    href: 'https://maps.google.com/?q=Lucknow%2C%20Uttar%20Pradesh%2C%20India',
  },
];

export const highlights = [
  { label: 'Current Role', value: 'MEP Engineer' },
  { label: 'Core Domain', value: 'HVAC + Fire Fighting' },
  { label: 'CAD Tools', value: 'AutoCAD + SolidWorks' },
  { label: 'Languages', value: 'English, Hindi + regional' },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'Technical Skills',
    skills: ['CAD Modeling', 'Product Designing', '3D Modeling from SolidWorks', 'VAPT', 'Ethical Hacker'],
  },
  {
    title: 'Mechanical Software',
    skills: ['AutoCAD', 'SolidWorks'],
  },
  {
    title: 'MEP & Site Execution',
    skills: ['HVAC Works', 'Fire Fighting Works', 'Electrical Work', 'Testing and Commissioning'],
  },
  {
    title: 'Operations & Manufacturing',
    skills: ['Site Planning', 'Billing', 'Procurement', 'Inventory Sanity', 'Shrinkage Control'],
  },
  {
    title: 'Soft Skills',
    skills: ['Team Work', 'Time Management', 'Leadership Quality', 'Staff Engagement Activities'],
  },
];

export const education: TimelineItem[] = [
  {
    title: 'B. Tech (IT)',
    organization: 'Goel Institute of Technology and Management, Lucknow | AKTU',
    period: 'Pursuing | 2025',
  },
  {
    title: 'Cybersecurity - Red Team',
    organization: 'Simplilearn Solutions | IIT Kanpur',
    period: '2024 | Passed',
  },
  {
    title: 'Diploma in Mechanical Engineering (Production)',
    organization: 'Goel Institute of Technology and Management, Lucknow | BTEUP',
    period: '2022',
    detail: '67.22%',
  },
  {
    title: 'AutoCAD & SolidWorks',
    organization: 'CADDESK, Lucknow',
    period: '2021 | Passed++',
  },
  {
    title: 'SSE (10th)',
    organization: 'Little Flower Sr. Sec. School, Harraiya | CBSE',
    period: '2019',
    detail: '59.00%',
  },
];

export const experience: TimelineItem[] = [
  {
    title: 'MEP Engineer',
    organization: 'Larsen and Toubro (ECC)',
    period: '07 May 2024 - Present',
    detail: 'HVAC works, fire fighting works, site planning, billing, procurement, electrical work, testing, and commissioning.',
    tags: ['HVAC', 'Fire Fighting', 'Planning', 'Commissioning'],
  },
  {
    title: 'Diploma Engineer Trainee',
    organization: 'Larsen and Toubro (ECC)',
    period: '07 Nov 2022 - 06 May 2024',
    detail: 'Supported engineering execution and site coordination activities across MEP responsibilities.',
    tags: ['MEP', 'Site Execution', 'Procurement'],
  },
  {
    title: 'Executive Operations Head (Executive), Mother Hub',
    organization: 'Flipkart India Pvt. Ltd.',
    period: '18 Jul 2022 - 20 Dec 2022',
    detail:
      'Handled target achievements across RTO, PRTO, CSAT, NPS, liquidation, IPP, request closure, inventory sanity, shrinkage control, delivery SOP, and store hygiene.',
    tags: ['Operations', 'Inventory', 'SOP'],
  },
  {
    title: 'Executive Operations Head (Intern), Hyperlocal Dark Store',
    organization: 'Flipkart India Pvt. Ltd.',
    period: '24 Jan 2022 - 24 May 2022',
    detail: 'Worked on store operations, last-mile coordination, inbound and outbound closure, and staff engagement activities.',
    tags: ['Internship', 'Last Mile', 'Store Ops'],
  },
];

export const projects: Project[] = [
  {
    title: 'Semi-Hydraulic Forklift',
    date: '24 Jan 2020',
    description: 'Mini Project I built around a semi-hydraulic forklift concept for science exhibition work.',
    tags: ['Hydraulics', 'Fabrication', 'Mechanical Design'],
  },
  {
    title: 'Drone Workshop (RC Aircraft)',
    date: '24 Nov 2021 - 25 Nov 2021',
    description: 'Hands-on drone workshop project focused on RC aircraft fundamentals and fabrication.',
    tags: ['RC Aircraft', 'Workshop', 'Fabrication'],
  },
  {
    title: 'RC Aircraft',
    date: 'Final Year Project',
    description: 'Final year project based on RC aircraft design and mechanical fabrication learning.',
    tags: ['Aerospace', 'Mechanical Build', 'Design'],
  },
];

export const certifications = [
  'Cyber Security - Red Team',
  'AutoCAD & SolidWorks from CADDESK, Lucknow',
  'Science Exhibition participation certificate',
  'Drone Workshop participation certificate',
];

export const achievements = [
  'Certified as Best Fabrication in Drone Workshop',
  'Took part in Science Exhibition on 24 Jan 2020 at GITM, Lucknow',
  'Took part in Drone Workshop from 24 Nov 2021 to 25 Nov 2021 at GITM, Lucknow',
];

export const responsibilities = [
  'HVAC Works',
  'Fire Fighting Works',
  'Site Planning, Billing and Procurement',
  'Testing and Commissioning',
  'Electrical Work',
  'Target achievements for RTO, PRTO, CSAT, NPS, Liquidation and IPP',
  'Inbound and outbound request closure on time',
  'Shrinkage control and inventory sanity',
  'Door to door delivery as per SOP',
  'Store hygiene and staff engagement activities',
];
