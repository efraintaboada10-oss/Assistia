import { useState, useEffect } from 'react';
import { 
  PhoneCall, 
  MessageSquare, 
  Calendar, 
  Clock, 
  BarChart3, 
  CheckCircle2, 
  Menu, 
  X, 
  ChevronRight, 
  Globe, 
  Users, 
  Zap, 
  HeartPulse, 
  Scissors, 
  UtensilsCrossed, 
  Building2,
  Stethoscope
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [lang, setLang] = useState<'es' | 'en'>('es');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const content = {
    es: {
      nav: ['Características', 'Servicios', 'Industrias', 'Contáctanos'],
      hero: {
        title: "Atiende a cada cliente, incluso cuando duermes",
        subtitle: "Assistia es la recepcionista con IA que responde llamadas, agenda citas y gestiona tu WhatsApp las 24 horas del día. Nunca vuelvas a perder un cliente por falta de atención.",
        cta: "Contáctanos directamente",
        secondary: "Mira cómo funciona"
      },
      problem: {
        title: "El costo de no contestar",
        description: "En la economía de la gratitud, la velocidad lo es todo. Si no respondes en 5 minutos, tu cliente ya está llamando a la competencia.",
        points: [
          { title: "Llamadas Perdidas", desc: "El 60% de los clientes no dejan mensajes de voz." },
          { title: "Personal Saturado", desc: "Tu equipo pierde tiempo en preguntas repetitivas." },
          { title: "Cierre de Ventas", desc: "Sin atención nocturna, pierdes el 30% de tus leads." }
        ]
      },
      features: {
        title: "Potencia tu negocio con IA y Web",
        items: [
          { icon: <Globe />, title: "Desarrollo de Webs", desc: "Creamos sitios web de alto impacto, rápidos y optimizados para convertir visitantes en clientes." },
          { icon: <PhoneCall />, title: "Recepcionista de Voz", desc: "IA que responde llamadas con voz humana natural, resuelve dudas y transfiere si es necesario." },
          { icon: <MessageSquare />, title: "WhatsApp Automático", desc: "Atención inmediata por chat para responder preguntas y capturar datos de contacto." },
          { icon: <Calendar />, title: "Agendamiento Inteligente", desc: "Se sincroniza con tu calendario para reservar citas sin intervención humana." },
          { icon: <Clock />, title: "Disponibilidad 24/7", desc: "Tu negocio nunca cierra. Atendemos festivos, noches y fines de semana." },
          { icon: <BarChart3 />, title: "Panel de Analíticas", desc: "Visualiza todas las interacciones, leads capturados y citas agendadas en un solo lugar." }
        ]
      },
      industries: {
        title: "Diseñado para sectores clave",
        items: [
          { icon: <Stethoscope />, title: "Clínicas y Odontología", desc: "Gestión de turnos médicos y recordatorios automáticos." },
          { icon: <Scissors />, title: "Centros de Estética", desc: "Reservas de servicios y consultas de precios al instante." },
          { icon: <UtensilsCrossed />, title: "Restaurantes", desc: "Gestión de reservas de mesa y pedidos para llevar." },
          { icon: <Building2 />, title: "Inmobiliarias", desc: "Calificación de prospectos y agendamiento de visitas." }
        ]
      },
      testimonials: [
        { name: "Dra. Elena Ruiz", role: "Directora Dental Center", text: "Desde que implementamos Assistia, nuestras citas aumentaron un 25%. Los pacientes aman que alguien les responda a las 10 PM." },
        { name: "Carlos Mendoza", role: "Dueño de Restaurante", text: "Ya no perdemos reservas los fines de semana cuando el personal está a tope. La IA se encarga de todo." }
      ],
      pricing: {
        title: "Precio flexible y negociable",
        description: "En Assistia no creemos en planes rígidos. Cada negocio es un mundo, por eso mi precio es totalmente regateable y adaptable a tu bolsillo. ¡Hablemos y lleguemos a un acuerdo!",
        cta: "Negociar mi precio"
      },
      footer: {
        cta: "¿Listo para transformar tu atención?",
        button: "Contáctanos directamente"
      }
    },
    en: {
      nav: ['Features', 'Services', 'Industries', 'Contact us'],
      hero: {
        title: "Attend every customer, even while you sleep",
        subtitle: "Assistia is the AI receptionist that answers calls, schedules appointments, and manages your WhatsApp 24/7. Never lose a customer due to lack of attention again.",
        cta: "Contact us directly",
        secondary: "See how it works"
      },
      problem: {
        title: "The cost of not answering",
        description: "In the gratitude economy, speed is everything. If you don't respond in 5 minutes, your customer is already calling the competition.",
        points: [
          { title: "Missed Calls", desc: "60% of customers don't leave voicemails." },
          { title: "Overwhelmed Staff", desc: "Your team wastes time on repetitive questions." },
          { title: "Sales Closures", desc: "Without overnight attention, you lose 30% of your leads." }
        ]
      },
      features: {
        title: "Power your business with AI & Web",
        items: [
          { icon: <Globe />, title: "Web Development", desc: "We create high-impact, fast websites optimized to convert visitors into loyal customers." },
          { icon: <PhoneCall />, title: "Voice Receptionist", desc: "AI that answers calls with natural human voice, resolves doubts, and transfers if necessary." },
          { icon: <MessageSquare />, title: "Automatic WhatsApp", desc: "Immediate chat attention to answer questions and capture contact data." },
          { icon: <Calendar />, title: "Smart Scheduling", desc: "Syncs with your calendar to book appointments without human intervention." },
          { icon: <Clock />, title: "24/7 Availability", desc: "Your business never closes. We attend holidays, nights, and weekends." },
          { icon: <BarChart3 />, title: "Analytics Panel", desc: "Visualize all interactions, captured leads, and scheduled appointments in one place." }
        ]
      },
      industries: {
        title: "Designed for key sectors",
        items: [
          { icon: <Stethoscope />, title: "Clinics & Dentistry", desc: "Management of medical shifts and automatic reminders." },
          { icon: <Scissors />, title: "Beauty Centers", desc: "Service bookings and instant price inquiries." },
          { icon: <UtensilsCrossed />, title: "Restaurants", desc: "Table reservation management and takeout orders." },
          { icon: <Building2 />, title: "Real Estate", desc: "Prospect qualification and visit scheduling." }
        ]
      },
      testimonials: [
        { name: "Dr. Elena Ruiz", role: "Dental Center Director", text: "Since implementing Assistia, our appointments increased by 25%. Patients love that someone answers them at 10 PM." },
        { name: "Carlos Mendoza", role: "Restaurant Owner", text: "We no longer lose reservations on weekends when staff is busy. AI takes care of everything." }
      ],
      pricing: {
        title: "Flexible and Negotiable Pricing",
        description: "At Assistia we don't believe in rigid plans. Every business is unique, which is why my price is fully negotiable and adaptable to your budget. Let's talk and reach an agreement!",
        cta: "Negotiate my price"
      },
      footer: {
        cta: "Ready to transform your service?",
        button: "Contact us directly"
      }
    }
  };

  const whatsappLink = "https://wa.me/18297620675?text=" + encodeURIComponent(lang === 'es' ? "Hola, me interesa saber más sobre Assistia (IA y Desarrollo Web) y conocer el precio negociable." : "Hi, I'm interested in learning more about Assistia (AI & Web Development) and negotiable pricing.");

  const t = content[lang];

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white border-b border-slate-200 py-4 shadow-sm' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg">
                <Zap className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-display font-extrabold tracking-tight text-slate-900 flex items-center gap-2">
                Assistia <div className="w-2.5 h-2.5 bg-accent rounded-full" />
              </span>
            </div>

            <div className="hidden md:flex items-center space-x-10">
              {t.nav.map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">
                  {item}
                </a>
              ))}
              <div className="flex items-center gap-6 pl-6 border-l border-slate-200">
                <button 
                  onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
                  className="text-slate-600 hover:text-primary transition-colors flex items-center gap-2 uppercase text-xs font-bold"
                >
                  <Globe className="w-4 h-4" />
                  {lang}
                </button>
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-btn"
                >
                  {t.hero.cta}
                </a>
              </div>
            </div>

            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-900">
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col space-y-6">
              {t.nav.map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMenuOpen(false)} className="text-xl font-bold border-b border-slate-100 pb-2">
                  {item}
                </a>
              ))}
              <div className="flex flex-col gap-4 pt-6 border-t border-slate-100">
                <button 
                  onClick={() => {
                    setLang(lang === 'es' ? 'en' : 'es');
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center gap-2 text-slate-600 font-bold uppercase text-sm"
                >
                  <Globe className="w-5 h-5" />
                  Idioma: {lang}
                </button>
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-btn"
                >
                  {t.hero.cta}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-[1.2fr,0.8fr] gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col justify-center"
            >
              <div className="tagline-badge">
                {lang === 'es' ? 'Nueva Era de Automatización' : 'New Era of Automation'}
              </div>
              <h1 className="text-5xl md:text-[64px] font-display font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.05]">
                {t.hero.title}
              </h1>
              <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-[500px]">
                {t.hero.subtitle}
              </p>
              <div className="flex flex-wrap gap-6 items-center">
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-btn px-10 py-4 text-lg"
                >
                  {t.hero.cta}
                </a>
                <button className="text-slate-800 font-bold text-lg hover:text-primary transition-colors flex items-center gap-2 group">
                  {t.hero.secondary}
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>

            {/* Visual Pane Illustration */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="visual-pane min-h-[460px] relative"
            >
              <div className="chat-bubble ai-bubble">
                {lang === 'es' ? 'Hola, bienvenido a Clínica Dental Sol. ¿Deseas agendar una limpieza para esta semana?' : 'Hello, welcome to Dental Sol Clinic. Would you like to schedule a cleaning for this week?'}
              </div>
              <div className="chat-bubble user-bubble">
                {lang === 'es' ? 'Sí, por favor. ¿Tienen cupo el jueves a las 4pm?' : 'Yes, please. Do you have a spot on Thursday at 4pm?'}
              </div>
              <div className="chat-bubble ai-bubble">
                {lang === 'es' ? '¡Perfecto! El jueves a las 4pm está disponible con la Dra. García. ¿Deseas confirmar?' : 'Perfect! Thursday at 4pm is available with Dr. García. Would you like to confirm?'}
              </div>
              
              <div className="mt-auto bg-slate-50 border border-slate-200 border-dashed rounded-xl p-4 flex items-center gap-4">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-xl">
                  📅
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">{lang === 'es' ? 'Cita Confirmada' : 'Appointment Confirmed'}</div>
                  <div className="text-[11px] text-slate-500">Jueves, 14 de Sep • 4:00 PM</div>
                </div>
              </div>

              {/* Float Testimonial Card */}
              <div className="absolute -bottom-6 -right-6 bg-white border border-slate-200 p-4 rounded-xl shadow-2xl w-56 transform rotate-1 hidden sm:block">
                <p className="text-[11px] italic text-slate-600 mb-1">
                  "Desde que usamos Assistia, nuestras citas aumentaron un 40%."
                </p>
                <div className="text-[10px] font-bold text-slate-900">— Dr. Martínez, Clinica Sol</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Feature Section Grid */}
      <section id="características" className="py-24 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.features.items.map((feature, i) => (
              <div 
                key={i}
                className="feature-card"
              >
                <div className="w-12 h-12 bg-slate-50 text-primary rounded-xl flex items-center justify-center mb-6 border border-slate-100">
                  {feature.icon}
                </div>
                <h3 className="text-[16px] font-bold text-slate-900 mb-3 uppercase tracking-wide">{feature.title}</h3>
                <p className="text-[13px] text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section id="industrias" className="py-24 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <div className="max-w-xl">
              <h2 className="text-4xl font-display font-extrabold text-slate-900 mb-4">{t.industries.title}</h2>
              <p className="text-slate-600">Assistia se adapta a las necesidades específicas de cada vertical en Latinoamérica.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.industries.items.map((industry, i) => (
              <div key={i} className="group relative rounded-2xl overflow-hidden aspect-[3/4] border border-slate-200 shadow-sm bg-white">
                <img 
                  src={`https://picsum.photos/seed/${industry.title}/800/1000`} 
                  alt={industry.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-80" />
                <div className="absolute bottom-0 p-6">
                  <h3 className="text-lg font-bold text-white mb-2">{industry.title}</h3>
                  <p className="text-xs text-slate-200 line-clamp-3">{industry.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section (Negotiable) */}
      <section id={lang === 'es' ? 'contáctanos' : 'contact us'} className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary/5 rounded-[3rem] p-12 md:p-20 border border-primary/10">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 mb-6 tracking-tight">
                  {t.pricing.title}
                </h2>
                <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                  {t.pricing.description}
                </p>
                <div className="flex items-center gap-4 text-primary font-bold">
                  <MessageSquare className="w-6 h-6" />
                  <span>{lang === 'es' ? 'Atención personalizada por WhatsApp' : 'Personalized attention via WhatsApp'}</span>
                </div>
              </div>
              <div className="flex justify-center md:justify-end">
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary text-white px-12 py-5 rounded-2xl font-bold text-xl hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 active:scale-95 text-center flex items-center gap-3"
                >
                  <PhoneCall className="w-6 h-6" />
                  {t.pricing.cta}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Container */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white border border-slate-200 rounded-[3rem] p-12 md:p-20 text-center shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
            <h2 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 mb-8 relative z-10 text-center mx-auto max-w-2xl px-0">
              {t.footer.cta}
            </h2>
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-btn px-12 py-5 text-xl relative z-10 inline-block"
            >
              {t.footer.button}
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 pt-20 pb-10 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Zap className="text-indigo-600 w-6 h-6" />
              <span className="text-2xl font-display font-bold">Assistia</span>
            </div>
            <p className="text-gray-500 text-sm max-w-xs leading-relaxed">
              La plataforma de automatización de atención líder en Latinoamérica y el Caribe.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Producto</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li>Chat IA</li>
              <li>Voz IA</li>
              <li>Agendamiento</li>
              <li>Integraciones</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Compañía</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li>Blog</li>
              <li>Contacto</li>
              <li>Términos</li>
              <li>Privacidad</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 pt-10 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-gray-400">© 2026 Assistia AI. Todos los derechos reservados.</p>
          <div className="flex gap-6 grayscale opacity-40">
             {/* Social mock placeholders */}
             <div className="w-5 h-5 bg-gray-400 rounded-full" />
             <div className="w-5 h-5 bg-gray-400 rounded-full" />
             <div className="w-5 h-5 bg-gray-400 rounded-full" />
          </div>
        </div>
      </footer>

      {/* Floating CTA for Mobile */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 z-50">
        <button className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold shadow-2xl flex items-center justify-center gap-2">
          {t.hero.cta}
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-delayed { animation: float 7s ease-in-out infinite 1s; }
        .animate-bounce-slow { animation: bounce-slow 4s ease-in-out infinite; }
        .pulse-animation {
          box-shadow: 0 0 0 0 rgba(79, 70, 229, 0.4);
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(79, 70, 229, 0.7); }
          70% { transform: scale(1); box-shadow: 0 0 0 20px rgba(79, 70, 229, 0); }
          100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(79, 70, 229, 0); }
        }
      `}</style>
    </div>
  );
}
