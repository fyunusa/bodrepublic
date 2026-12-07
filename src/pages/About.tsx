import { motion } from 'framer-motion'
import { ArrowUpRight, GraduationCap, MapPin } from 'lucide-react'
import { useLocation } from 'react-router-dom'

import { site } from '../config/site'
import { useDocumentHead } from '../lib/useDocumentHead'

export function About() {
  const location = useLocation()

  useDocumentHead({
    title: `${site.owner.name} Biography, Education & Career`,
    description: `Learn about ${site.owner.name} (B.O.D): early life in Ogun State, Physics Education at Aliko Dangote University of Science and Technology, creator career, and official social accounts.`,
    path: location.pathname,
    image: '/bod2.jpeg',
  })

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden bg-zinc-950 px-4 py-16 text-white sm:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_50%,rgba(249,115,22,0.18),transparent_55%)]" />
        <div className="container relative max-w-5xl">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
            The person behind B.O.D Republic
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-4 max-w-4xl font-display text-4xl font-black leading-tight tracking-tight sm:text-6xl"
          >
            {site.owner.name}
            <span className="mt-2 block text-orange-500">The story of B.O.D</span>
          </motion.h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
            Nigerian digital content creator and social media personality known for humorous memes, motivational messages, and relatable personal content.
          </p>
        </div>
      </section>

      <section className="container grid max-w-6xl gap-12 py-16 sm:py-24 md:grid-cols-[1fr_0.8fr] md:items-start">
        <article className="space-y-12">
          <section>
            <h2 className="font-display text-3xl font-bold text-zinc-950 dark:text-white">Early life and background</h2>
            <p className="mt-4 leading-8 text-zinc-600 dark:text-zinc-300">
              Ayo Abdulrazak Yunusa Makinde was born on April 3, 1998, in Ogun State, Nigeria, where his family roots are. Online, he is widely recognized by his name B.O.D. His public identity brings together humour, motivation, entertainment, and personal expression.
            </p>
            <p className="mt-4 leading-8 text-zinc-600 dark:text-zinc-300">
              Through videos, memes, and everyday observations, he shares content intended to entertain, encourage, and connect with his audience.
            </p>
          </section>

          <section>
            <h2 className="font-display text-3xl font-bold text-zinc-950 dark:text-white">Education</h2>
            <div className="mt-5 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-start gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300">
                  <GraduationCap className="size-6" aria-hidden />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-white">{site.owner.university}</h3>
                  <p className="mt-1 text-zinc-600 dark:text-zinc-300">{site.owner.qualification} · {site.owner.fieldOfStudy}</p>
                  <p className="mt-2 inline-flex items-center gap-1 text-sm text-zinc-500 dark:text-zinc-400"><MapPin className="size-4" aria-hidden /> Wudil, Kano State, Nigeria</p>
                </div>
              </div>
            </div>
            <p className="mt-4 leading-8 text-zinc-600 dark:text-zinc-300">
              He earned a Bachelor of Science in Education (B.Sc.Ed) in Physics. His studies combined physics with educational training.
            </p>
          </section>

          <section>
            <h2 className="font-display text-3xl font-bold text-zinc-950 dark:text-white">Career and content</h2>
            <p className="mt-4 leading-8 text-zinc-600 dark:text-zinc-300">
              B.O.D has built an online presence as a digital content creator and social media personality, particularly on X and TikTok. His work includes humorous memes and social commentary, motivational quotes, personal videos, and relatable observations about everyday life.
            </p>
            <p className="mt-4 leading-8 text-zinc-600 dark:text-zinc-300">
              Across these platforms, he shares ideas, entertains his audience, and takes part in conversations with online communities.
            </p>
          </section>

          <section>
            <h2 className="font-display text-3xl font-bold text-zinc-950 dark:text-white">Net worth estimate</h2>
            <p className="mt-4 leading-8 text-zinc-600 dark:text-zinc-300">
              Public estimates have placed B.O.D’s net worth at approximately {site.owner.netWorthEstimate}. This figure has not been independently verified, and a detailed public breakdown of assets, investments, or income sources is not available.
            </p>
          </section>
        </article>

        <aside className="space-y-6 md:sticky md:top-24">
          <figure className="overflow-hidden rounded-3xl bg-zinc-100 dark:bg-zinc-900">
            <img src="/bod2.jpeg" alt="B.O.D in a black-and-white varsity jacket" loading="lazy" className="aspect-[4/5] w-full object-cover object-center" />
            <figcaption className="px-5 py-3 text-sm text-zinc-500 dark:text-zinc-400">Ayo Abdulrazak Yunusa Makinde, known as B.O.D</figcaption>
          </figure>

          <div className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">Quick facts</h2>
            <dl className="mt-4 divide-y divide-zinc-200 dark:divide-zinc-800">
              {[
                ['Also known as', site.owner.alias],
                ['Born', 'April 3, 1998'],
                ['From', 'Ogun State, Nigeria'],
                ['Nationality', site.owner.nationality],
                ['Profession', 'Digital content creator'],
                ['Field of study', site.owner.fieldOfStudy],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 py-3 text-sm">
                  <dt className="text-zinc-500 dark:text-zinc-400">{label}</dt>
                  <dd className="text-right font-medium text-zinc-900 dark:text-zinc-100">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-2xl bg-zinc-950 p-6 text-white">
            <h2 className="font-display text-xl font-bold">Follow B.O.D</h2>
            <p className="mt-2 text-sm text-zinc-300">Official social accounts</p>
            <a href={site.social.x} target="_blank" rel="noopener noreferrer" className="mt-5 flex items-center justify-between border-b border-white/15 py-3 text-sm text-white hover:text-orange-300">
              X · {site.social.xHandle}<ArrowUpRight className="size-4" aria-hidden />
            </a>
            <a href={site.social.xBackup} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between border-b border-white/15 py-3 text-sm text-white hover:text-orange-300">
              Backup X · {site.social.xBackupHandle}<ArrowUpRight className="size-4" aria-hidden />
            </a>
            <a href={site.social.tiktok} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between py-3 text-sm text-white hover:text-orange-300">
              TikTok · {site.social.tiktokHandle}<ArrowUpRight className="size-4" aria-hidden />
            </a>
          </div>
        </aside>
      </section>
    </div>
  )
}