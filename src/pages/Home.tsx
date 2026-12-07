import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, GraduationCap, MapPin, Music2 } from 'lucide-react'
import { useLocation } from 'react-router-dom'

import { site } from '../config/site'
import { useDocumentHead } from '../lib/useDocumentHead'

export function Home() {
  const location = useLocation()

  useDocumentHead({
    title: `${site.owner.name} (B.O.D) — Nigerian Creator`,
    description: `Meet ${site.owner.name}, known as B.O.D: Nigerian digital creator, Physics education graduate, and social personality. Explore his story and official social accounts.`,
    path: location.pathname,
    image: '/bod1.jpeg',
  })

  return (
    <div className="min-h-screen">
      <section className="relative isolate overflow-hidden bg-zinc-950 text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_45%,rgba(249,115,22,0.22),transparent_48%)]" />
        <div className="container grid min-h-[min(760px,calc(100svh-4rem))] max-w-7xl items-center gap-12 py-16 md:grid-cols-[1.05fr_0.95fr] md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative z-10"
          >
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-400/10 px-4 py-2 text-sm font-semibold tracking-wide text-orange-300">
              <span className="size-2 rounded-full bg-orange-400" />
              Nigerian creator · B.O.D Republic
            </p>
            <h1 className="font-display text-5xl font-black leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
              Ayo Abdulrazak
              <span className="mt-2 block text-orange-500">Yunusa Makinde</span>
            </h1>
            <p className="mt-5 font-display text-2xl font-semibold text-zinc-300 sm:text-3xl">
              Known to the world as <span className="text-white">B.O.D.</span>
            </p>
            <p className="mt-6 max-w-xl text-base leading-7 text-zinc-300 sm:text-lg">
              Digital creator and social personality bringing humour, motivation, and everyday stories to his online community.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={site.social.x}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-3 font-semibold text-zinc-950 transition hover:bg-orange-400"
              >
                Follow on X <ArrowUpRight className="size-4" aria-hidden />
              </a>
              <a
                href={site.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 font-semibold text-white transition hover:border-orange-400 hover:text-orange-300"
              >
                <Music2 className="size-4" aria-hidden /> TikTok
              </a>
              <a
                href="/about"
                className="inline-flex items-center gap-2 rounded-full px-4 py-3 font-semibold text-zinc-300 transition hover:text-white"
              >
                Read his story <ArrowDown className="size-4" aria-hidden />
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-zinc-300">
              <span className="inline-flex items-center gap-2"><MapPin className="size-4 text-orange-400" aria-hidden /> Ogun State, Nigeria</span>
              <span className="inline-flex items-center gap-2"><GraduationCap className="size-4 text-orange-400" aria-hidden /> Physics education graduate</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative mx-auto w-full max-w-lg"
          >
            <div className="absolute -inset-4 rounded-[2rem] border border-orange-400/25" />
            <img
              src="/bod1.jpeg"
              alt="Ayo Abdulrazak Yunusa Makinde, known as B.O.D"
              fetchPriority="high"
              className="relative aspect-[4/5] w-full rounded-[1.5rem] object-cover object-[center_30%] shadow-2xl shadow-black/50"
            />
            <div className="absolute -bottom-5 -left-4 rounded-xl border border-white/10 bg-zinc-900/95 px-5 py-3 shadow-xl sm:-left-8">
              <span className="block text-xs font-medium uppercase tracking-[0.2em] text-orange-400">Creator · Personality</span>
              <span className="mt-1 block font-display text-xl font-bold text-white">B.O.D Republic</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="container max-w-6xl py-20 sm:py-28">
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:items-start">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">Meet the creator</p>
            <h2 className="mt-3 font-display text-4xl font-black tracking-tight text-zinc-950 dark:text-white sm:text-5xl">
              More than a username.
            </h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-300">
              Born in Ogun State, Ayo brings a distinct mix of humour, personal expression, and uplifting ideas to social media. His posts range from relatable memes and observations to motivational messages and personal videos.
            </p>
            <p className="mt-5 text-lg leading-8 text-zinc-600 dark:text-zinc-300">
              A graduate of Aliko Dangote University of Science and Technology, Wudil, where he studied Physics Education, B.O.D continues to connect with audiences on X and TikTok.
            </p>
            <a href="/about" className="mt-7 inline-flex items-center gap-2 font-semibold text-orange-700 transition hover:text-orange-500 dark:text-orange-400">
              Discover his biography <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </div>
        </div>
      </section>

      <section className="border-y border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="container grid max-w-6xl gap-5 py-12 sm:grid-cols-3">
          {[
            { label: 'Known as', value: 'B.O.D' },
            { label: 'Based in', value: 'Nigeria' },
            { label: 'On social', value: 'X & TikTok' },
          ].map((fact) => (
            <div key={fact.label} className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{fact.label}</p>
              <p className="mt-2 font-display text-2xl font-bold text-zinc-950 dark:text-white">{fact.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container max-w-6xl py-20 text-center sm:py-24">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">Stay connected</p>
        <h2 className="mt-3 font-display text-3xl font-black text-zinc-950 dark:text-white sm:text-4xl">
          Follow B.O.D’s latest
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-zinc-600 dark:text-zinc-300">
          Find his official accounts, see what he’s sharing, and join the conversation.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a href={site.social.x} target="_blank" rel="noopener noreferrer" className="rounded-full bg-zinc-950 px-5 py-3 font-semibold text-white transition hover:bg-orange-600">
            X · {site.social.xHandle}
          </a>
          <a href={site.social.tiktok} target="_blank" rel="noopener noreferrer" className="rounded-full border border-zinc-300 px-5 py-3 font-semibold text-zinc-900 transition hover:border-orange-500 hover:text-orange-700 dark:border-zinc-700 dark:text-white">
            TikTok · {site.social.tiktokHandle}
          </a>
          <a href="/connect" className="rounded-full border border-zinc-300 px-5 py-3 font-semibold text-zinc-900 transition hover:border-orange-500 hover:text-orange-700 dark:border-zinc-700 dark:text-white">
            All contact details
          </a>
        </div>
      </section>
    </div>
  )
}