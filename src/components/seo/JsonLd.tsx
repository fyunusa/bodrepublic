import { site } from '../../config/site'

const ownerJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${site.siteUrl}/about#ayo-abdulrazak-yunusa-makinde`,
  name: site.owner.name,
  alternateName: site.owner.alias,
  url: `${site.siteUrl}/about`,
  image: `${site.siteUrl}/bod1.jpeg`,
  description: `${site.owner.name}, popularly known as ${site.owner.alias}, is a Nigerian digital content creator and social media personality known for humorous, motivational, and lifestyle content.`,
  birthDate: site.owner.birthDate,
  birthPlace: {
    '@type': 'Place',
    name: site.owner.birthPlace,
  },
  nationality: {
    '@type': 'Country',
    name: site.owner.nationality,
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: site.owner.university,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Wudil',
      addressRegion: 'Kano State',
      addressCountry: 'NG',
    },
  },
  hasOccupation: {
    '@type': 'Occupation',
    name: site.owner.profession,
  },
  knowsAbout: ['Physics', 'Education', 'Digital content creation', 'Entertainment', 'Motivational content'],
  sameAs: [
    site.social.x,
    site.social.xBackup,
    site.social.tiktok,
    site.social.instagram,
    site.social.youtube,
    site.social.facebook,
  ].filter(Boolean),
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${site.siteUrl}#organization`,
  name: site.name,
  description: `B.O.D Republic — ${site.tagline} A movement around positivity, no-fear mindset, humor, and community. Advertising & promoting platform.`,
  url: site.siteUrl,
  email: site.email,
  sameAs: [
    site.social.x,
    site.social.xBackup,
    site.social.instagram,
    site.social.youtube,
    site.social.facebook,
    site.social.tiktok,
  ].filter(Boolean),
}

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: site.name,
  description: `B.O.D Republic — ${site.tagline} Community, advertising & promoting platform.`,
  url: site.siteUrl,
  founder: { '@id': `${site.siteUrl}/about#ayo-abdulrazak-yunusa-makinde` },
  owner: { '@id': `${site.siteUrl}/about#ayo-abdulrazak-yunusa-makinde` },
  publisher: { '@id': `${site.siteUrl}#organization` },
  potentialAction: {
    '@type': 'SearchAction',
    target: { '@type': 'EntryPoint', url: `${site.siteUrl}/connect` },
    'query-input': 'required name=query',
  },
}

export function JsonLd() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ownerJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
    </>
  )
}
