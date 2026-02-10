import { motion, AnimatePresence } from 'framer-motion';

const content = {
  default: {
    title: <>Intelligence <br /><span className="text-gradient">Automated.</span></>,
    desc: "The first CRM that thinks for you. Automate cold outreach, data extraction, and WhatsApp workflows with a unified neural engine."
  },
  whatsapp: {
    title: <>WhatsApp <br /><span className="text-gradient">Bot.</span></>,
    desc: "24/7 intelligent conversations. Our AI agent handles inquiries, schedules meetings, and qualifies leads directly on WhatsApp."
  },
  email: {
    title: <>Cold Email <br /><span className="text-gradient">AI.</span></>,
    desc: "Scale your outreach without losing the personal touch. AI analyzes prospects and crafts hyper-personalized emails that get replies."
  },
  data: {
    title: <>Data <br /><span className="text-gradient">Extraction.</span></>,
    desc: "Turn chaos into clarity. Automatically scrpae and organize data from any source—websites, PDFs, or messy spreadsheets—into your CRM."
  }
};

export default function UI({ activeFeature }) {
  const current = activeFeature ? content[activeFeature] : content.default;
  const key = activeFeature || 'default';

  return (
    <main style={{
      position: 'absolute',
      top: 0, left: 0,
      width: '100%', height: '100%',
      zIndex: 10, pointerEvents: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-end',
      paddingRight: '6%',
    }}>
      <div style={{
        position: 'absolute',
        top: 0, right: 0,
        width: '50%', height: '100%',
        background: 'linear-gradient(270deg, #000 0%, rgba(0,0,0,0) 100%)',
        zIndex: -1
      }} />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        style={{ position: 'absolute', top: 40, left: 40, pointerEvents: 'auto' }}
      >
        <h3 style={{ fontWeight: 800, letterSpacing: '-0.05em', fontSize: '1.5rem', color: 'white' }}>RAIN CRM</h3>
      </motion.div>

      <section style={{ maxWidth: '450px', pointerEvents: 'auto' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <h1 style={{
              fontSize: '4.5rem',
              fontWeight: 800,
              lineHeight: '1',
              marginBottom: '1.5rem',
              letterSpacing: '-0.03em',
              color: 'white'
            }}
            >
              {current.title}
            </h1>

            <p style={{ color: '#9ca3af', fontSize: '1.125rem', lineHeight: '1.6', marginBottom: '2.5rem' }}>
              {current.desc}
            </p>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button style={{
                background: '#fff', color: '#000', padding: '14px 36px',
                borderRadius: '50px', border: 'none', fontWeight: 600,
                cursor: 'pointer', fontSize: '1rem'
              }}>
                Get Early Access
              </button>

              <button style={{
                background: 'rgba(255,255,255,0.05)', color: '#fff',
                padding: '14px 36px', borderRadius: '50px',
                border: '1px solid rgba(255,255,255,0.1)',
                cursor: 'pointer', fontSize: '1rem', backdropFilter: 'blur(10px)'
              }}>
                View Demo
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>
    </main>
  );
}