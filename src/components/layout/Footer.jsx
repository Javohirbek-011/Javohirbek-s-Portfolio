import { Link, NavLink } from 'react-router-dom';
import { RiGithubLine, RiTelegramLine, RiMailLine, RiPhoneLine, RiMapPinLine, RiArrowUpLine } from 'react-icons/ri';
import { useLanguage } from '../../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  const navLinks = [
    { to: '/', label: t.nav.home },
    { to: '/about', label: t.nav.about },
    { to: '/skills', label: t.nav.skills },
    { to: '/projects', label: t.nav.projects },
    { to: '/contact', label: t.nav.contact },
  ];

  const socials = [
    { icon: <RiGithubLine size={18} />, href: 'https://github.com/Javohirbek-011', label: 'GitHub' },
    { icon: <RiTelegramLine size={18} />, href: 'https://t.me/javohirbekjonnn', label: 'Telegram' },
    { icon: <RiMailLine size={18} />, href: 'mailto:javohirtojaliyev15@gmail.com', label: 'Email' },
  ];

  const contactItems = [
    { icon: <RiMailLine size={14} />, value: 'javohirtojaliyev15@gmail.com', href: 'mailto:javohirtojaliyev15@gmail.com' },
    { icon: <RiPhoneLine size={14} />, value: '+998 50 100 30 59', href: 'tel:+998501003059' },
    { icon: <RiMapPinLine size={14} />, value: "O'zbekiston, Farg'ona", href: null },
  ];

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-bg-alt border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                <span className="font-mono text-white font-bold text-sm">J</span>
              </div>
              <span className="font-display font-bold text-lg text-ink">
                Javohirbek<span className="text-accent">.</span>
              </span>
            </Link>
            <p className="text-ink-muted text-sm leading-relaxed">{t.footer.brand.description}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-ink uppercase tracking-widest mb-4">{t.footer.quickLinks}</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `text-sm transition-colors flex items-center gap-2 group ${
                        isActive ? 'text-accent' : 'text-ink-muted hover:text-accent'
                      }`
                    }
                  >
                    <span className="w-1 h-1 rounded-full bg-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold text-ink uppercase tracking-widest mb-4">{t.footer.contactInfo}</h4>
            <ul className="space-y-3">
              {contactItems.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-ink-muted">
                  <span className="text-accent mt-0.5 flex-shrink-0">{item.icon}</span>
                  {item.href ? (
                    <a href={item.href} className="hover:text-accent transition-colors break-all">{item.value}</a>
                  ) : (
                    <span>{item.value}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Follow */}
          <div>
            <h4 className="text-xs font-bold text-ink uppercase tracking-widest mb-4">{t.footer.followMe}</h4>
            <div className="flex gap-2">
              {socials.map((s) => (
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
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-ink-muted">{t.footer.copyright}</p>
          <button
            onClick={scrollToTop}
            className="w-9 h-9 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center
              text-accent hover:bg-accent hover:text-white transition-all duration-300"
            aria-label="Scroll to top"
          >
            <RiArrowUpLine size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
