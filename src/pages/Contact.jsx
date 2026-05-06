import { useState } from 'react';
import { motion } from 'framer-motion';
import { RiMailLine, RiPhoneLine, RiMapPinLine, RiSendPlaneLine, RiGithubLine, RiTelegramLine } from 'react-icons/ri';
import emailjs from '@emailjs/browser';
import toast, { Toaster } from 'react-hot-toast';
import { useLanguage } from '../context/LanguageContext';
import SectionHeader from '../components/ui/SectionHeader';

export default function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await emailjs.send(
        'YOUR_SERVICE_ID',
        'YOUR_TEMPLATE_ID',
        { from_name: formData.name, from_email: formData.email, message: formData.message },
        'YOUR_PUBLIC_KEY'
      );
      toast.success(t.contact.form.success);
      setFormData({ name: '', email: '', message: '' });
    } catch {
      toast.error(t.contact.form.error);
    } finally {
      setLoading(false);
    }
  };

  const contactCards = [
    { icon: <RiMailLine size={22} />, label: t.contact.info.email, value: 'javohirtojaliyev15@gmail.com', href: 'mailto:javohirtojaliyev15@gmail.com', color: '#EF9F27' },
    { icon: <RiPhoneLine size={22} />, label: t.contact.info.phone, value: '+998 50 100 30 59', href: 'tel:+998501003059', color: '#22c55e' },
    { icon: <RiMapPinLine size={22} />, label: t.contact.info.location, value: "O'zbekiston, Farg'ona", href: null, color: '#3b82f6' },
    { icon: <RiTelegramLine size={22} />, label: 'Telegram', value: '@javohirbekjonnn', href: 'https://t.me/javohirbekjonnn', color: '#0088cc' },
  ];

  return (
    <section className="min-h-screen bg-bg pt-24 pb-20">
      <Toaster position="top-right" toastOptions={{ style: { fontFamily: 'Inter, sans-serif' } }} />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader subtitle={t.contact.subtitle} title={t.contact.title} />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* LEFT — Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-4"
          >
            {contactCards.map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-4 bg-surface border border-border rounded-2xl p-5 hover:border-accent transition-all hover:shadow-card group"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: `${card.color}15`, color: card.color }}
                >
                  {card.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-ink-muted font-medium mb-0.5">{card.label}</p>
                  {card.href ? (
                    <a href={card.href} target={card.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-ink hover:text-accent transition-colors break-all">
                      {card.value}
                    </a>
                  ) : (
                    <p className="text-sm font-semibold text-ink">{card.value}</p>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Social */}
            <div className="bg-surface border border-border rounded-2xl p-5">
              <p className="text-xs font-bold text-ink uppercase tracking-widest mb-4">{t.footer.followMe}</p>
              <div className="flex gap-3">
                {[
                  { icon: <RiGithubLine size={20} />, href: 'https://github.com/Javohirbek-011', label: 'GitHub' },
                  { icon: <RiTelegramLine size={20} />, href: 'https://t.me/javohirbekjonnn', label: 'Telegram' },
                ].map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                    className="w-11 h-11 rounded-xl border-2 border-border flex items-center justify-center
                      text-ink-muted hover:border-accent hover:text-accent hover:bg-accent/5 transition-all">
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="bg-surface border border-border rounded-3xl p-6 sm:p-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-ink mb-2">
                    {t.contact.form.name}
                  </label>
                  <input
                    type="text" id="name" name="name"
                    value={formData.name} onChange={handleChange} required
                    placeholder="Javohirbek"
                    className="w-full px-4 py-3 border-2 border-border rounded-xl text-sm
                      focus:border-accent focus:outline-none transition-colors bg-bg placeholder:text-ink-light"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-ink mb-2">
                    {t.contact.form.email}
                  </label>
                  <input
                    type="email" id="email" name="email"
                    value={formData.email} onChange={handleChange} required
                    placeholder="email@example.com"
                    className="w-full px-4 py-3 border-2 border-border rounded-xl text-sm
                      focus:border-accent focus:outline-none transition-colors bg-bg placeholder:text-ink-light"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-ink mb-2">
                  {t.contact.form.message}
                </label>
                <textarea
                  id="message" name="message"
                  value={formData.message} onChange={handleChange} required
                  rows={6} placeholder="Salom! Men siz bilan bog'lanmoqchiman..."
                  className="w-full px-4 py-3 border-2 border-border rounded-xl text-sm
                    focus:border-accent focus:outline-none transition-colors resize-none bg-bg placeholder:text-ink-light"
                />
              </div>

              <button
                type="submit" disabled={loading}
                className="w-full bg-accent text-white font-semibold py-4 rounded-xl
                  hover:bg-accent-dark transition-all duration-300 flex items-center justify-center gap-2
                  disabled:opacity-50 disabled:cursor-not-allowed shadow-accent hover:shadow-lg hover:-translate-y-0.5"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    {t.contact.form.sending}
                  </span>
                ) : (
                  <>
                    <RiSendPlaneLine size={18} />
                    {t.contact.form.send}
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
