import { motion } from 'framer-motion'
import {
  BadgeCheck,
  Banknote,
  CircleDollarSign,
  CreditCard,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
  WalletCards,
} from 'lucide-react'

const metrics = [
  { value: '4.9', label: 'App Store Rating', suffix: '/5' },
  { value: '25M+', label: 'Happy Members' },
  { value: '₹3.2L', label: 'Monthly Rewards Paid' },
]

const features = [
  {
    icon: CreditCard,
    title: 'Bill Payments',
    description: 'Pay every credit card bill in one tap with smart reminders, auto-pay, and curated rewards.',
    accent: 'from-cyan-500/30 via-slate-950 to-emerald-500/10',
  },
  {
    icon: Trophy,
    title: 'Rewards',
    description: 'Unlock premium perks, cashback, and members-only experiences with every spend.',
    accent: 'from-violet-500/30 via-slate-950 to-cyan-500/10',
  },
  {
    icon: Sparkles,
    title: 'Credit Score',
    description: 'Track your score, understand changes, and improve your financial health with clarity.',
    accent: 'from-emerald-500/30 via-slate-950 to-violet-500/10',
  },
  {
    icon: WalletCards,
    title: 'UPI Payments',
    description: 'Fast, secure, and rewarding UPI checks that feel premium from the very first tap.',
    accent: 'from-cyan-500/30 via-slate-950 to-fuchsia-500/10',
  },
  {
    icon: CircleDollarSign,
    title: 'CRED Coins',
    description: 'Earn and redeem coins across lifestyle and financial experiences within the ecosystem.',
    accent: 'from-amber-500/30 via-slate-950 to-emerald-500/10',
  },
  {
    icon: Banknote,
    title: 'Cashback',
    description: 'Real cashbacks, curated offers, and exceptional rewards engineered for elite members.',
    accent: 'from-rose-500/30 via-slate-950 to-cyan-500/10',
  },
]

const securityCards = [
  {
    icon: ShieldCheck,
    title: 'Bank-grade encryption',
    copy: 'Every payment and personal detail stays protected with end-to-end defense and tokenized flows.',
  },
  {
    icon: BadgeCheck,
    title: 'Trusted partner network',
    copy: 'Payments, rewards, and score insights are delivered through verified secure infrastructure.',
  },
  {
    icon: Sparkles,
    title: 'Always-on protection',
    copy: 'Continuous verification and privacy-first controls keep your financial data protected.',
  },
]

const testimonials = [
  {
    name: 'Sanya Raman',
    role: 'Product Lead',
    quote: 'CRED makes financial health feel elegant, rewarding, and deeply premium.',
  },
  {
    name: 'Karthik Menon',
    role: 'Growth Strategist',
    quote: 'The design, rewards, and trust layer make every moment feel curated and exclusive.',
  },
  {
    name: 'Nisha Arora',
    role: 'CX Designer',
    quote: 'Every interaction feels polished, secure, and built for a premium member-first experience.',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' },
  }),
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#020202] text-white">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute left-1/2 top-[-10%] h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute right-[-5%] top-1/3 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />
      </div>

      <section className="relative isolate px-6 pt-6 pb-16 lg:px-10">
        <div className="mx-auto max-w-7xl rounded-[28px] border border-white/10 bg-white/5 px-5 py-4 backdrop-blur md:px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 text-sm font-bold">C</div>
              <div>
                <p className="text-sm font-semibold tracking-[0.24em] text-cyan-200">CRED MEMBERS CLUB</p>
                <p className="text-xs text-white/50">Premium finance, elevated</p>
              </div>
            </div>
            <div className="hidden items-center gap-6 text-sm text-white/60 md:flex">
              <a className="hover:text-white" href="#about">About</a>
              <a className="hover:text-white" href="#features">Features</a>
              <a className="hover:text-white" href="#security">Security</a>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-8 grid max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } }}
            className="space-y-6"
          >
            <motion.p
              variants={fadeUp}
              className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-2 text-xs font-medium tracking-[0.3em] text-cyan-200"
            >
              MEMBERS-ONLY FINANCIAL EXPERIENCE
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="max-w-3xl text-5xl font-black leading-none tracking-[-0.04em] text-white md:text-6xl xl:text-7xl"
            >
              Earn rewards that feel as premium as your lifestyle.
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="max-w-2xl text-base text-white/60 md:text-lg"
            >
              Pay every credit card bill, grow your score, and unlock exclusive experiences with a members-first finance platform built for trust and status.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
              <a
                href="#features"
                className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:-translate-y-0.5"
              >
                Explore rewards
              </a>
              <a
                href="#security"
                className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
              >
                View security
              </a>
            </motion.div>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 pt-2 text-sm text-white/60">
              <span className="rounded-full border border-white/10 px-3 py-2">Trusted by 25M+ members</span>
              <span className="rounded-full border border-white/10 px-3 py-2">4.9/5 app ratings</span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative"
          >
            <div className="rounded-[34px] border border-white/10 bg-[#070707]/80 p-4 shadow-[0_30px_120px_-40px_rgba(56,189,248,0.55)] backdrop-blur">
              <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-[#0f172a] via-[#040404] to-[#06131f] p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-cyan-200">Live member score</p>
                    <p className="mt-2 text-4xl font-bold text-white">9.8/10</p>
                  </div>
                  <div className="rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-semibold text-emerald-200">Elite tier</div>
                </div>

                <div className="mt-5 grid gap-3 md:grid-cols-2">
                  {[
                    ['₹24,560', 'Rewards available'],
                    ['₹1,380', 'Cashback unlocked'],
                    ['3 new offers', 'Today'],
                    ['98% secure', 'Protected'],
                  ].map(([value, label]) => (
                    <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="text-lg font-semibold text-white">{value}</p>
                      <p className="mt-1 text-xs text-white/50">{label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl border border-cyan-400/20 bg-cyan-500/10 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-white">Instant reward unlock</p>
                      <p className="mt-1 text-xs text-white/60">Premium perks available on every secure payment.</p>
                    </div>
                    <Sparkles className="text-cyan-200" size={20} />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="rounded-[30px] border border-white/10 bg-gradient-to-br from-white/8 to-white/3 p-6"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">The members-only club</p>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">Trust, exclusivity, and premium control in every tap.</h2>
            <p className="mt-4 text-white/60">
              CRED brings together payments, rewards, score insights, and elite member experiences in one secure platform—designed for modern lifestyle finance.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {['Curated experiences', 'Instant bill insights', 'Secure by design', 'Reward-rich journeys'].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white/75">{item}</div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="rounded-[30px] border border-white/10 bg-[#040404]/70 p-6"
          >
            <div className="grid gap-4">
              {metrics.map((metric, idx) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="rounded-3xl border border-white/10 bg-white/5 p-5"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-3xl font-bold text-white">{metric.value}{metric.suffix ?? ''}</p>
                      <p className="mt-1 text-sm text-white/50">{metric.label}</p>
                    </div>
                    <Star className="text-amber-300" fill="currentColor" size={18} />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">Feature ecosystem</p>
            <h2 className="mt-2 text-3xl font-bold">Everything premium in one secure interface.</h2>
          </div>
          <p className="hidden max-w-md text-sm text-white/50 md:block">From bill payments to cashback, every interaction is designed to feel luxurious, fast, and reward-driven.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <motion.article
                key={feature.title}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                variants={fadeUp}
                className={`group rounded-[30px] border border-white/10 bg-gradient-to-br ${feature.accent} p-[1px]`}
              >
                <div className="h-full rounded-[29px] bg-[#030303]/90 p-5 backdrop-blur">
                  <div className="flex items-center justify-between">
                    <div className="rounded-2xl bg-white/5 p-3 text-cyan-200">
                      <Icon size={22} />
                    </div>
                    <span className="rounded-full bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.26em] text-white/60">NeoPOP</span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-white">{feature.title}</h3>
                  <p className="mt-3 text-sm text-white/55">{feature.description}</p>
                </div>
              </motion.article>
            )
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">App ratings</p>
            <h2 className="mt-3 text-3xl font-bold">Member feedback that speaks for the brand.</h2>
            <div className="mt-6 grid gap-4">
              {testimonials.map((item) => (
                <div key={item.name} className="rounded-3xl border border-white/10 bg-black/40 p-4">
                  <div className="flex items-center gap-1 text-amber-300">
                    {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <p className="mt-3 text-sm text-white/70">“{item.quote}”</p>
                  <div className="mt-3 flex items-center justify-between text-xs text-white/50">
                    <span className="font-semibold text-white">{item.name}</span>
                    <span>{item.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[{label:'App Store', value:'4.9', badge:'Top Rated'}, {label:'Play Store', value:'4.8', badge:'Editor’s Choice'}, {label:'Elite Members', value:'25M+', badge:'Growing'}, {label:'Rewards Payout', value:'₹3.2L', badge:'Monthly'}].map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5 }}
                className="rounded-[32px] border border-white/10 bg-gradient-to-br from-white/8 to-white/3 p-5"
              >
                <p className="text-xs uppercase tracking-[0.25em] text-cyan-200">{stat.label}</p>
                <p className="mt-5 text-4xl font-bold text-white">{stat.value}</p>
                <p className="mt-2 rounded-full bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/60">{stat.badge}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="security" className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <div className="rounded-[34px] border border-white/10 bg-[#030303] p-6">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">Security first</p>
              <h2 className="mt-2 text-3xl font-bold">Protected payments, premium privacy, and continuous trust.</h2>
            </div>
            <p className="hidden max-w-md text-sm text-white/50 md:block">Every transaction, reward, and insight is safeguarded with the right balance of intelligence and premium discretion.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {securityCards.map((card) => {
              const Icon = card.icon
              return (
                <div key={card.title} className="rounded-[28px] border border-white/10 bg-white/5 p-5">
                  <div className="rounded-2xl bg-cyan-500/10 p-3 text-cyan-200 w-fit">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white">{card.title}</h3>
                  <p className="mt-2 text-sm text-white/55">{card.copy}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-7xl px-6 pb-10 pt-2 lg:px-10">
        <div className="rounded-[28px] border border-white/10 bg-white/5 px-5 py-5 text-sm text-white/60">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-semibold text-white">CRED Premium Finance Club</p>
              <p className="mt-1">Built for members who want style, security, and rewarding experiences.</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a className="hover:text-white" href="#">About</a>
              <a className="hover:text-white" href="#">Careers</a>
              <a className="hover:text-white" href="#">Privacy Policy</a>
              <a className="hover:text-white" href="#">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
