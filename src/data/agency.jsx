export const navItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/production', label: 'Production' },
  { href: '/contact', label: 'Contact' }
]

export const whatsappNumber = '+201515099945'

export function getWhatsAppUrl(message = '') {
  const number = whatsappNumber.replace(/\D/g, '')
  const recipient = number ? `/${number}` : ''
  return `https://wa.me${recipient}?text=${encodeURIComponent(message)}`
}

export const clients = [
  { name: 'Nova Labs', href: '#' },
  { name: 'Horizon', href: '#' },
  { name: 'Vanta', href: '#' },
  { name: 'Luma', href: '#' },
  { name: 'Astra', href: '#' }
]

export const servicesData = [
  {
    title: 'Brand strategy & identity',
    category: 'Brand',
    description:
      'A holistic brand approach that includes positioning, voice, and premium visual systems.'
  },
  {
    title: 'Web design & development',
    category: 'Digital',
    description:
      'Custom websites with bold layouts, motion, and conversion-focused structure.'
  },
  {
    title: 'Motion design & production',
    category: 'Motion',
    description:
      'Campaign visuals, film assets, and interactive content for digital storytelling.'
  }
]

export const serviceCards = [
  {
    title: 'Brand strategy',
    category: 'Brand',
    description: 'We define your position, voice, and brand identity with premium clarity.'
  },
  {
    title: 'Digital product design',
    category: 'Product',
    description: 'Design systems and interfaces that feel modern, confident, and delightful.'
  },
  {
    title: 'Visual production',
    category: 'Motion',
    description: 'Motion and marketing assets crafted for launch campaigns and storytelling.'
  },
  {
    title: 'Mobile development',
    category: 'Digital',
    description:
      'Custom mobile apps with intuitive UX, smooth performance, and scalable architecture for iOS and Android.'
  },
  {
    title: 'Launch-ready content',
    category: 'Content',
    description: 'Assets for websites, presentations, social, and experience marketing.'
  },
  {
    title: 'Web design & development',
    category: 'Digital',
    description:
      'Custom websites with bold layouts, motion, and conversion-focused structure.'
  },
]

/**
 * PROJECTS
 * Single project: Educross
 */
export const projectList = [
  {
    title: 'Educross',
    slug: 'educross',
    category: 'Design Showcase',
    description:
      'A premium UI/UX design exploration for a modern education brand, focusing on visual hierarchy, clarity, and immersive presentation.',
    images: [
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782343142/Post8_1_sqtngs.png',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782080230/post2_ckxkdg.png',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782080241/post6_cz2ga6.png',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782080250/post4_zlqvjs.png',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782080252/post5_tsotuf.png',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782080254/post3_hteox1.png',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782343148/Post8_ygeybu.png',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782343151/Post3_1_dtak1s.png',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782343150/post10_ssgkje.png',
    ]
  },
  {
    title: 'U care',
    slug: 'u-care',
    category: 'Design Showcase',
    description:
      'A premium UI/UX design exploration for a modern education brand, focusing on visual hierarchy, clarity, and immersive presentation.',
    images: [
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782342302/1_1_jt5blm.png',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782342304/6_2_l7ukwb.png',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782342305/4_1_sh4qxt.png',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782342305/2_2_jmktox.png',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782342305/1_2_tzkj7e.png',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782342306/6_1_lnstyb.png',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782342330/12_gqe9fw.png',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782342331/18_bj0r2w.png',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782342333/17_qw7iuo.png',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782342333/16_segkeg.png',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782342333/14_zjuuyo.png',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782342341/11_guazrx.png',

    ]
  },
  {
    title: 'Damas',
    slug: 'damas',
    category: 'Design Showcase',
    description:
      'A premium UI/UX design exploration for a modern education brand, focusing on visual hierarchy, clarity, and immersive presentation.',
    images: [
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782675952/WhatsApp_Image_2026-06-28_at_10.02.19_PM_ggz4xk.jpg',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782676197/WhatsApp_Image_2026-06-28_at_10.02.21_PM_1_czphou.jpg',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782676200/WhatsApp_Image_2026-06-28_at_10.02.25_PM_a2kine.jpg',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782676201/WhatsApp_Image_2026-06-28_at_10.02.21_PM_uz61f3.jpg',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782676202/WhatsApp_Image_2026-06-28_at_10.02.22_PM_kqh94o.jpg',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782676202/WhatsApp_Image_2026-06-28_at_10.02.26_PM_1_is5egj.jpg',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782676204/WhatsApp_Image_2026-06-28_at_10.02.24_PM_r7ixka.jpg',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782676204/WhatsApp_Image_2026-06-28_at_10.02.27_PM_vd1lls.jpg',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782676205/WhatsApp_Image_2026-06-28_at_10.02.23_PM_xjuiyb.jpg',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782676205/WhatsApp_Image_2026-06-28_at_10.02.26_PM_n9y0i8.jpg',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782676205/WhatsApp_Image_2026-06-28_at_10.02.23_PM_1_o7gcoe.jpg',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782677099/WhatsApp_Image_2026-06-28_at_10.02.18_PM_gpbypg.jpg',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782677100/WhatsApp_Image_2026-06-28_at_10.02.19_PM_2_r882t8.jpg',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782677100/WhatsApp_Image_2026-06-28_at_10.02.19_PM_1_simtln.jpg',
      'https://res.cloudinary.com/dillnn4li/image/upload/v1782677101/WhatsApp_Image_2026-06-28_at_10.02.20_PM_1_x3z9hc.jpg',

    ]
  }
]

export function getProjectBySlug(slug) {
  return projectList.find((project) => project.slug === slug)
}

export function getProjectSlugs() {
  return projectList.map((project) => ({ slug: project.slug }))
}

export const productionSteps = [
  {
    label: '01',
    title: 'Concept & direction',
    description:
      'From idea to structure, we map visuals and messaging to ensure every project feels intentional.'
  },
  {
    label: '02',
    title: 'Production & execution',
    description:
      'We execute motion, web, and campaign assets with polished craft and attention to detail.'
  },
  {
    label: '03',
    title: 'Launch & refinement',
    description:
      'A smooth launch experience and measured handoff with clear guidance and support.'
  }
]

export const testimonials = [
  {
    quote:
      'Skripta delivered a standout website that feels elevated, thoughtful, and distinctly premium.',
    author: 'Celine Hart, Founder of Luma'
  },
  {
    quote:
      'The team turned our brand into a cohesive story with intelligent motion and refined visual systems.',
    author: 'Mason King, CEO of Nova Labs'
  }
]

export const stats = [
  { label: 'Premium brands launched', value: '24+' },
  { label: 'Average conversion uplift', value: '38%' },
  { label: 'Creative production cycles', value: '5 days' }
]