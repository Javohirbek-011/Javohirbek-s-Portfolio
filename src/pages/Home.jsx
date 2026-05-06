import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { RiGithubLine, RiTelegramLine, RiDownload2Line, RiArrowRightLine } from 'react-icons/ri';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import StatsBar from '../components/StatsBar';

export default function Home() {
  const { t, lang } = useLanguage();
  const typeSequence = t.hero.roles.flatMap((role) => [role, 2200]);

  const cvMap = { uz: '/CV_UZ.docx', en: '/CV_EN.docx', ru: '/CV_RU.docx' };

  return (
    <>
      {/* ─── HERO ─── */}
      <section className="relative min-h-screen bg-bg flex items-center pt-16 overflow-hidden">

        {/* Background decorations */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Large amber blob top-right */}
          <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-accent/5 blur-3xl" />
          {/* Small blob bottom-left */}
          <div className="absolute -bottom-20 -left-20 w-[300px] h-[300px] rounded-full bg-accent/8 blur-2xl" />
          {/* Grid dots */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: 'radial-gradient(circle, #2C2C2A 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* ── LEFT ── */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="order-2 lg:order-1"
            >
              {/* Status badge */}
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="inline-flex items-center gap-2 bg-accent-light border border-accent/20 text-accent-text text-xs font-bold px-4 py-2 rounded-full mb-8"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                </span>
                {t.hero.label}
              </motion.div>

              {/* Heading */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
              >
                <p className="text-ink-muted font-medium text-lg mb-1">{t.hero.greeting}</p>
                <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-ink leading-[1.05] mb-4">
                  Javohir<span className="text-gradient">bek</span>
                </h1>
              </motion.div>

              {/* Typewriter */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex items-center gap-3 mb-6"
              >
                <div className="w-8 h-0.5 bg-accent rounded-full" />
                <span className="text-lg font-semibold text-ink-muted">
                  <TypeAnimation
                    key={t.hero.roles.join(',')}
                    sequence={typeSequence}
                    wrapper="span"
                    speed={55}
                    repeat={Infinity}
                    style={{ color: '#EF9F27' }}
                  />
                </span>
              </motion.div>

              {/* Bio */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-ink-muted leading-relaxed mb-10 max-w-md text-base"
              >
                {t.hero.bio}
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap items-center gap-4"
              >
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 bg-accent text-white font-semibold px-6 py-3 rounded-xl
                    hover:bg-accent-dark transition-all duration-300 shadow-accent hover:shadow-lg hover:-translate-y-0.5"
                >
                  {t.nav.projects}
                  <RiArrowRightLine size={18} />
                </Link>

                <a
                  href={cvMap[lang]}
                  download
                  className="inline-flex items-center gap-2 border-2 border-accent text-accent font-semibold px-6 py-3 rounded-xl
                    hover:bg-accent hover:text-white transition-all duration-300 hover:-translate-y-0.5"
                >
                  <RiDownload2Line size={18} />
                  {t.hero.downloadCV}
                </a>
              </motion.div>

              {/* Social links */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.75 }}
                className="flex items-center gap-3 mt-8"
              >
                <span className="text-xs text-ink-light font-medium uppercase tracking-widest">Follow</span>
                <div className="w-8 h-px bg-border" />
                {[
                  { icon: <RiGithubLine size={20} />, href: 'https://github.com/Javohirbek-011', label: 'GitHub' },
                  { icon: <RiTelegramLine size={20} />, href: 'https://t.me/javohirbekjonnn', label: 'Telegram' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-10 h-10 rounded-xl border-2 border-border flex items-center justify-center
                      text-ink-muted hover:border-accent hover:text-accent hover:bg-accent/5 transition-all duration-300"
                  >
                    {s.icon}
                  </a>
                ))}
              </motion.div>
            </motion.div>

            {/* ── RIGHT — Avatar ── */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className="order-1 lg:order-2 flex justify-center"
            >
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">

                {/* Outer rotating dashed ring */}
                <div className="absolute inset-0 animate-spin-slow">
                  <svg viewBox="0 0 384 384" className="w-full h-full">
                    <circle cx="192" cy="192" r="185" fill="none" stroke="#EF9F27"
                      strokeWidth="1.5" strokeDasharray="10 6" strokeLinecap="round" opacity="0.5" />
                  </svg>
                </div>

                {/* Inner counter-rotating ring */}
                <div className="absolute inset-6 animate-spin-reverse">
                  <svg viewBox="0 0 320 320" className="w-full h-full">
                    <circle cx="160" cy="160" r="155" fill="none" stroke="#EF9F27"
                      strokeWidth="1" strokeDasharray="4 12" strokeLinecap="round" opacity="0.3" />
                  </svg>
                </div>

                {/* Amber dots on outer ring */}
                {[0, 72, 144, 216, 288].map((deg, i) => (
                  <motion.div
                    key={deg}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.8 + i * 0.1 }}
                    className="absolute w-3 h-3 rounded-full bg-accent shadow-accent"
                    style={{
                      top: '50%',
                      left: '50%',
                      transform: `rotate(${deg}deg) translateX(185px) translateY(-50%)`,
                    }}
                  />
                ))}

                {/* Avatar circle */}
                <div className="absolute inset-10 rounded-full overflow-hidden border-4 border-white shadow-2xl
                  bg-gradient-to-br from-accent-light via-white to-bg-alt flex items-center justify-center">
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-accent-light to-accent/10">
                    <span className="font-mono text-7xl font-bold text-accent leading-none">JT</span>
                    <span className="text-accent-text text-xs font-semibold mt-2 tracking-widest uppercase">Frontend Dev</span>
                  </div>
                </div>

                {/* Floating card — bottom right */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -bottom-4 -right-4 bg-white border border-border rounded-2xl px-4 py-3 shadow-card"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center text-lg">⚛️</div>
                    <div>
                      <p className="text-xs text-ink-muted">Stack</p>
                      <p className="text-sm font-bold text-ink">React.js</p>
                    </div>
                  </div>
                </motion.div>

                {/* Floating card — top left */}
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                  className="absolute -top-4 -left-4 bg-white border border-border rounded-2xl px-4 py-3 shadow-card"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🚀</span>
                    <div>
                      <p className="text-xs text-ink-muted">Age</p>
                      <p className="text-sm font-bold text-accent">15 years</p>
                    </div>
                  </div>
                </motion.div>

                {/* Floating card — right middle */}
                <motion.div
                  animate={{ x: [0, 6, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="absolute top-1/2 -right-8 -translate-y-1/2 bg-white border border-border rounded-2xl px-3 py-2 shadow-card"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="text-base">🌍</span>
                    <p className="text-xs font-bold text-ink">Uzbekistan</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── STATS BAR ─── */}
      <StatsBar />
    </>
  );
}
