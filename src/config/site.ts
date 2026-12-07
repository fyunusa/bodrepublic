export const site = {
  name: 'B.O.D Republic',
  tagline: 'Fear is an illusion.',
  citizens: '64k+',
  email: 'Bodrepuplic@gmail.com',
  phone: '09072048279' as string,
  partnershipsEmail: 'Bodrepuplic@gmail.com',
  /** Base URL for canonical and Open Graph. Set to your production URL. */
  siteUrl: 'https://bod-republic.netlify.app',
  defaultOgImage: '/bod1.jpeg',
  owner: {
    name: 'Ayo Abdulrazak Yunusa Makinde',
    alias: 'B.O.D',
    birthDate: '1998-04-03',
    birthPlace: 'Ogun State, Nigeria',
    nationality: 'Nigerian',
    university: 'Aliko Dangote University of Science and Technology, Wudil',
    qualification: 'Bachelor of Science in Education (B.Sc.Ed)',
    fieldOfStudy: 'Physics',
    profession: 'Digital content creator and social media personality',
    netWorthEstimate: '$200,000 USD',
  },
  social: {
    facebook: 'https://www.facebook.com/RazakMakinde',
    facebookHandle: 'RazakMakinde',
    whatsapp: 'https://wa.me/2349072048279',
    whatsappHandle: '09072048279',
    instagram: 'https://instagram.com/razakdeyforyou',
    instagramHandle: 'razakdeyforyou',
    youtube: 'https://youtube.com/@razakdeyforyou',
    youtubeHandle: 'razakdeyforyou',
    tiktok: 'https://www.tiktok.com/@bod_repuplic',
    tiktokHandle: '@bod_repuplic',
    x: 'https://x.com/bestofdem_szn',
    xHandle: '@bestofdem_szn',
    xBackup: 'https://x.com/bod_repuplic',
    xBackupHandle: '@bod_repuplic',
    linkedin: '',
    linkedinHandle: '',
  },
} as const

export function mailto(options: { to: string; subject?: string; body?: string }) {
  const params = new URLSearchParams()
  if (options.subject) params.set('subject', options.subject)
  if (options.body) params.set('body', options.body)
  const qs = params.toString()
  return `mailto:${options.to}${qs ? `?${qs}` : ''}`
}
