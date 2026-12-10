import { useState, useEffect, useRef } from 'react';
import './App.css';
import {
  DIAGNOSTICO,
  AREAS_FILTRO,
  PROPUESTAS,
  CRONOGRAMA,
  PILARES_PUG,
  QUICK_BOT_QUESTIONS,
  REDES_SOCIALES,
  responderInforBot,
} from './data/pugData';

const NAV_ITEMS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'quienes-somos', label: 'Quiénes somos' },
  { id: 'que-es-pug', label: 'Qué es PUG' },
  { id: 'propuestas', label: 'Propuestas' },
  { id: 'buzon', label: 'Buzón de sugerencias', isCta: true },
];
const SHEETS_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycby8_eydln-pxUFh4Xtw-mLTUp3T_P-nC3jD3f1MhK6ize4i5-yPu9rBkp8zBjnoJ74x8A/exec';
/* Control central de velocidad (a mayor número en ms, más lenta y suave la escritura) */
const TYPING_SPEED = {
  heroTitle: 65,
  heroSpeech: 42,
  subtitle: 60,
};

const HERO_TITLE_TEXT = 'Bienvenidos a la página oficial de PUG';

const HERO_SPEECH_TEXT =
  'Una carrera que funcione para sus estudiantes: propuestas concretas en las 6 áreas más importantes de la carrera, explicando qué se va a hacer y exactamente cómo se va a hacer.';

const AREA_TONES = {
  institucional: '#f9d6d1',
  academica: '#d8f1f8',
  extension: '#fff2bc',
  tecnologia: '#e7e1d6',
  bienestar: '#e6f2cd',
  deportes: '#f8ddc9',
};

const AREA_ACCENTS = {
  institucional: '#e02b35',
  academica: '#28a5ce',
  extension: '#d99b00',
  tecnologia: '#211e1c',
  bienestar: '#2f9e44',
  deportes: '#c96428',
};

const DIAG_COLORS = ['#e02b35', '#28a5ce', '#d99b00', '#211e1c', '#2f9e44', '#c96428'];

/* Efecto de escritura con teclado (multilínea, pausado, sin saltos y activación al entrar en vista) */
function TypewriterText({
  text,
  speed = TYPING_SPEED.subtitle,
  startDelay = 220,
  immediate = false,
}) {
  const [started, setStarted] = useState(immediate);
  const [count, setCount] = useState(0);
  const wrapRef = useRef(null);

  useEffect(() => {
    setCount(0);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setStarted(true);
      setCount(text.length);
      return;
    }

    if (immediate || typeof IntersectionObserver === 'undefined') {
      setStarted(true);
      return;
    }

    setStarted(false);
    const node = wrapRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [text, immediate]);

  useEffect(() => {
    if (!started) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setCount(text.length);
      return;
    }

    let intervalId;
    const timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        setCount((prev) => {
          if (prev >= text.length) {
            clearInterval(intervalId);
            return prev;
          }
          return prev + 1;
        });
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [started, text, speed, startDelay]);

  const done = count >= text.length;

  return (
    <span ref={wrapRef} className="typewriter-wrap">
      <span className="typewriter-ghost" aria-hidden="true">
        {text}
      </span>
      <span className="typewriter-live" aria-label={text}>
        {text.slice(0, count)}
        {started && (
          <span className={`typewriter-cursor${done ? ' is-done' : ''}`} aria-hidden="true">
            |
          </span>
        )}
      </span>
    </span>
  );
}

/* Logo oficial de PUG (letras celestes con orejas y hocico rojos) */
function PugLogoSvg({ width = 48 }) {
  return (
    <svg
      width={width}
      viewBox="0 0 180 115"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Logo Oficial Frente PUG"
    >
      <path
        d="M12 46C8 24 34 6 62 12C50 25 38 40 24 52C17 57 13 53 12 46Z"
        fill="#E02B35"
      />
      <path
        d="M168 46C172 24 146 6 118 12C130 25 142 40 156 52C163 57 167 53 168 46Z"
        fill="#E02B35"
      />
      <text
        x="90"
        y="76"
        textAnchor="middle"
        fill="#28A5CE"
        fontFamily="Arial Black, Arial, sans-serif"
        fontWeight="900"
        fontSize="58"
        letterSpacing="-2"
      >
        PUG
      </text>
      <path
        d="M72 86C72 78 82 75 90 80C98 75 108 78 108 86C108 96 98 104 90 98C82 104 72 96 72 86Z"
        fill="#E02B35"
      />
      <ellipse cx="90" cy="81" rx="7" ry="4.5" fill="#211E1C" />
    </svg>
  );
}

/* Ilustración de Lic. Pugberto (formal, feliz o curioso) */
function PugbertoSvg({ className = '', size = 280, mood = 'formal', waving = false }) {
  return (
    <svg
      className={className}
      width={size}
      viewBox="0 0 280 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Lic. Pugberto, mascota del Frente PUG"
    >
      {waving && (
        <g className="pug-wave-lines" stroke="#211E1C" strokeWidth="2.8" strokeLinecap="round">
          <path d="M18 134C13 142 13 152 18 160" />
          <path d="M27 122C23 128 22 134 24 140" />
          <path d="M58 118C65 117 71 120 75 125" />
        </g>
      )}

      {/* Cuerpo / Traje */}
      <path
        d="M66 268C70 212 94 186 144 186C194 186 218 212 222 268H66Z"
        fill="#26221F"
        stroke="#211E1C"
        strokeWidth="4"
      />
      {/* Camisa blanca */}
      <polygon
        points="118,188 170,188 144,240"
        fill="#FFFDF6"
        stroke="#211E1C"
        strokeWidth="3"
      />
      {/* Corbata roja oficial */}
      <polygon
        points="136,194 152,194 156,248 144,262 132,248"
        fill="#E02B35"
        stroke="#211E1C"
        strokeWidth="2.5"
      />

      {/* Patita saludando */}
      <g className={waving ? 'pug-arm waving' : 'pug-arm'}>
        <path
          d="M88 218C70 206 54 192 46 172L68 162C74 176 86 188 100 198Z"
          fill="#26221F"
          stroke="#211E1C"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path
          d="M44 172L68 160L64 152L40 164Z"
          fill="#FFFDF6"
          stroke="#211E1C"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M41 163C31 151 30 135 42 130C53 125 63 136 64 152Z"
          fill="#F2D0A4"
          stroke="#211E1C"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <ellipse cx="47" cy="147" rx="7" ry="6" fill="#3B2922" />
        <circle cx="39" cy="138" r="3" fill="#3B2922" />
        <circle cx="46" cy="134" r="3" fill="#3B2922" />
        <circle cx="54" cy="137" r="3" fill="#3B2922" />
      </g>

      {/* Cabeza */}
      <ellipse cx="144" cy="122" rx="72" ry="66" fill="#F2D0A4" stroke="#211E1C" strokeWidth="4" />
      <path
        d="M80 94C60 84 50 106 58 132C64 144 78 138 86 118Z"
        fill="#3B2922"
        stroke="#211E1C"
        strokeWidth="3.5"
      />
      <path
        d="M208 94C228 84 238 106 230 132C224 144 210 138 202 118Z"
        fill="#3B2922"
        stroke="#211E1C"
        strokeWidth="3.5"
      />
      <path d="M122 80Q144 72 166 80" stroke="#A67B52" strokeWidth="3" strokeLinecap="round" />
      <path d="M128 90Q144 84 160 90" stroke="#A67B52" strokeWidth="2.5" strokeLinecap="round" />

      {/* Ceja levantada en modo curioso */}
      {mood === 'curious' && (
        <path
          d="M162 96Q176 87 190 95"
          stroke="#3B2922"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      )}

      {/* Máscara hocico */}
      <ellipse cx="144" cy="140" rx="40" ry="30" fill="#3B2922" />
      <circle cx="112" cy="116" r="12" fill="#211E1C" />
      <circle cx="176" cy="116" r="12" fill="#211E1C" />
      <circle cx="108" cy="112" r="4" fill="#FFFDF6" />
      <circle cx="172" cy="112" r="4" fill="#FFFDF6" />
      <ellipse cx="144" cy="133" rx="12" ry="8" fill="#171412" />

      {/* Boca */}
      {mood === 'happy' ? (
        <path
          d="M128 148Q144 164 160 148"
          stroke="#FFD324"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
      ) : mood === 'curious' ? (
        <circle cx="144" cy="153" r="5" stroke="#F2D0A4" strokeWidth="3" fill="#211E1C" />
      ) : (
        <path
          d="M129 152Q144 144 159 152"
          stroke="#F2D0A4"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
      )}

      {/* Pin PUG en la solapa */}
      <circle cx="184" cy="222" r="10" fill="#28A5CE" stroke="#FFFDF6" strokeWidth="2" />
    </svg>
  );
}

/* Mascota con signo de interrogación animado para "Hechos claros" */
function PugQuestionMascot() {
  return (
    <div className="facts-mascot" aria-label="Lic. Pugberto resolviendo dudas sobre el proceso">
      <div className="facts-question-badge" aria-hidden="true">
        <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect
            x="4"
            y="4"
            width="56"
            height="56"
            rx="16"
            fill="#FFD324"
            stroke="#211E1C"
            strokeWidth="3.5"
          />
          <path
            d="M23 24.5C23 19.2 27.1 15.5 32.6 15.5C38.2 15.5 42 19 42 23.8C42 28 39.4 30.2 35.8 32.2C33.3 33.6 32.2 35 32.2 38.2V39.5"
            stroke="#E02B35"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <circle cx="32.2" cy="48" r="3.6" fill="#211E1C" />
        </svg>
      </div>
      <PugbertoSvg className="facts-pug-svg" size={180} mood="curious" />
    </div>
  );
}

/* Versión compacta de la mascota para globos de texto e íconos de propuestas */
function PugFaceIcon({ size = 60, tone = '#ffd324', accent = '#28a5ce', className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="32" cy="32" r="30" fill={tone} stroke="#211E1C" strokeWidth="2" />
      <path
        d="M13 25C9 15 18 7 27 10C25 15 22 20 18 25Z"
        fill="#3B2922"
        stroke="#211E1C"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M51 25C55 15 46 7 37 10C39 15 42 20 46 25Z"
        fill="#3B2922"
        stroke="#211E1C"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <ellipse cx="32" cy="31" rx="20" ry="18" fill="#F2D0A4" stroke="#211E1C" strokeWidth="2" />
      <path d="M25 22Q32 19 39 22" stroke="#A67B52" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M27 26Q32 24 37 26" stroke="#A67B52" strokeWidth="1.3" strokeLinecap="round" />
      <ellipse cx="32" cy="36" rx="11" ry="8" fill="#3B2922" />
      <circle cx="24" cy="30" r="3.5" fill="#211E1C" />
      <circle cx="40" cy="30" r="3.5" fill="#211E1C" />
      <circle cx="23" cy="29" r="1.2" fill="#FFFDF6" />
      <circle cx="39" cy="29" r="1.2" fill="#FFFDF6" />
      <ellipse cx="32" cy="34" rx="3.5" ry="2.4" fill="#171412" />
      <path d="M28 40Q32 44 36 40" stroke="#FFD324" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 51C24 56 40 56 44 51" stroke={accent} strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function PugSpeech({ text, className = '', size = 82 }) {
  return (
    <div className={`pug-speech ${className}`.trim()}>
      <span className="pug-speech-avatar">
        <PugFaceIcon size={size} tone="#ffd324" accent="#28a5ce" />
      </span>
      <blockquote className="pug-speech-bubble">
        <span className="pug-speech-label">Lic. Pugberto</span>
        <p>{text}</p>
      </blockquote>
    </div>
  );
}

function DonutChart({ cifra, color, label }) {
  const value = Math.max(0, Math.min(100, Number.parseFloat(cifra) || 0));
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const dash = (value / 100) * circumference;

  return (
    <svg
      className="donut-chart"
      width="116"
      height="116"
      viewBox="0 0 120 120"
      role="img"
      aria-label={`${label}: ${cifra}`}
    >
      <title>{`${label}: ${cifra}`}</title>
      <circle cx="60" cy="60" r={radius} fill="none" stroke="#ece3d2" strokeWidth="12" />
      <circle
        cx="60"
        cy="60"
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth="12"
        strokeLinecap="round"
        strokeDasharray={`${dash} ${circumference}`}
        transform="rotate(-90 60 60)"
      />
      <text x="60" y="66" textAnchor="middle" className="donut-chart-value">
        {cifra}
      </text>
    </svg>
  );
}

function SocialIcon({ network }) {
  if (network === 'wa') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        <path
          d="M20.2 4.1A11.4 11.4 0 0 0 2.3 17.8L.7 23.5l5.9-1.5A11.4 11.4 0 1 0 20.2 4.1Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M8.6 7.4c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.6.4l.7 1.7c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4-.1.6.5.9 1.3 1.7 2.2 2.2.2.1.4.1.6-.1l.7-.6c.2-.2.4-.2.7-.1l1.7.8c.3.1.4.3.4.6 0 .5-.2 1.1-.6 1.5-.4.4-1 .7-1.7.7-.7 0-1.7-.2-3-.8a10.1 10.1 0 0 1-4-4c-.6-1.2-.8-2.2-.8-2.9 0-.6.2-1.1.4-1.4Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  if (network === 'tt') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          d="M14.2 3v10.1a3.6 3.6 0 1 1-3.6-3.6c.3 0 .7.1 1 .2V6.4a6.9 6.9 0 1 0 5.9 6.8V9.4c1 .7 2.2 1.1 3.5 1.1V7.2a4.2 4.2 0 0 1-4.2-4.2h-2.6Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M13.7 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.6V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.3H7.8V13h2.6v8h3.3Z"
        fill="currentColor"
      />
    </svg>
  );
}

function SocialLinks({ variant = 'cards' }) {
  const containerClass = variant === 'footer' ? 'footer-socials' : 'social-row';

  return (
    <div className={containerClass}>
      {REDES_SOCIALES.map((red) => (
        <a
          key={red.id}
          href={red.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`social-link ${red.id}`}
          aria-label={`${red.nombre}: ${red.etiqueta}`}
        >
          <span className={`social-icon ${red.id}`} aria-hidden="true">
            <SocialIcon network={red.id} />
          </span>
          <span className="social-copy">
            <span className="social-platform">{red.nombre}</span>
            <span className="social-handle">{red.etiqueta}</span>
          </span>
          <span className="social-arrow" aria-hidden="true">
            ↗
          </span>
        </a>
      ))}
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState('inicio');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toast, setToast] = useState('');

  // Estado de Propuestas
  const [search, setSearch] = useState('');
  const [areaFilter, setAreaFilter] = useState('all');
  const [savedIds, setSavedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('pug_saved_props') || '[]');
    } catch {
      return [];
    }
  });
  const [onlySaved, setOnlySaved] = useState(false);

  // Estado de Buzón de Sugerencias
  const [formBuzon, setFormBuzon] = useState({
    nombre: '',
    semestre: '',
    area: '02. Académico',
    mensaje: '',
    anonimo: false,
  });
const [ultimoTicket, setUltimoTicket] = useState(null);
const [enviandoBuzon, setEnviandoBuzon] = useState(false);

  // Estado del Chatbot InforBot PUG
  const [botOpen, setBotOpen] = useState(false);
  const [botInput, setBotInput] = useState('');
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: '¡Hola! Soy InforBot PUG. Pregúntame sobre el Plan Estudiantil 2026–2028, nuestra postura sobre la habilitación o cualquier propuesta de la carrera.',
    },
  ]);
  const chatEndRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [tab]);

  useEffect(() => {
    try {
      localStorage.setItem('pug_saved_props', JSON.stringify(savedIds));
    } catch {
      // Ignorar si storage está bloqueado
    }
  }, [savedIds]);

  useEffect(() => {
    if (botOpen && chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, botOpen]);

  const showToast = (msg) => {
    setToast(msg);
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 3400);
    return () => clearTimeout(t);
  }, [toast]);

  const navegar = (dest) => {
    setTab(dest);
    setMobileOpen(false);
  };

  const toggleSaveProp = (id) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((x) => x !== id) : [...prev, id];
      showToast(exists ? 'Propuesta quitada de tus guardadas' : 'Propuesta guardada para revisar');
      return next;
    });
  };

  const propuestasFiltradas = PROPUESTAS.filter((p) => {
    if (onlySaved && !savedIds.includes(p.id)) return false;
    if (areaFilter !== 'all' && p.area !== areaFilter) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      p.numero.toLowerCase().includes(q) ||
      p.titulo.toLowerCase().includes(q) ||
      p.resumen.toLowerCase().includes(q) ||
      p.areaLabel.toLowerCase().includes(q) ||
      p.instancia.toLowerCase().includes(q) ||
      (p.situacionActual && p.situacionActual.toLowerCase().includes(q)) ||
      (p.comoSeVaAHacer && p.comoSeVaAHacer.some((step) => step.toLowerCase().includes(q)))
    );
  });

  const handleBuzonSubmit = async (e) => {
    e.preventDefault();
    if (!formBuzon.mensaje.trim() || enviandoBuzon) {
      if (!formBuzon.mensaje.trim()) {
        showToast('Escribe tu sugerencia o reclamo antes de enviar.');
      }
      return;
    }

    const num = Math.floor(1000 + Math.random() * 9000);
    const codigo = `PUG-2026-${num}`;
    const ahora = new Date();
    const fechaHora = `${ahora.toLocaleDateString('es-BO')} ${ahora.toLocaleTimeString('es-BO', {
      hour: '2-digit',
      minute: '2-digit',
    })}`;

    const payload = {
      ticket: codigo,
      fechaHora,
      nombre: formBuzon.anonimo
        ? 'Anónimo'
        : formBuzon.nombre.trim() || 'Estudiante Informática',
      semestre: formBuzon.semestre.trim() || 'No especificado',
      area: formBuzon.area,
      mensaje: formBuzon.mensaje.trim(),
    };

    setEnviandoBuzon(true);

    try {
      await fetch(SHEETS_WEBHOOK_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });

      setUltimoTicket(codigo);
      setFormBuzon({
        nombre: '',
        semestre: '',
        area: 'Académica y Titulación',
        mensaje: '',
        anonimo: false,
      });
      showToast(`Ticket ${codigo} guardado en el Buzón PUG.`);
    } catch {
      showToast('Error de red al enviar. Intenta nuevamente.');
    } finally {
      setEnviandoBuzon(false);
    }
  };

  const enviarMensajeBot = (texto) => {
    const limpio = texto.trim();
    if (!limpio) return;
    const respuesta = responderInforBot(limpio);
    setMessages((prev) => [...prev, { from: 'user', text: limpio }, { from: 'bot', text: respuesta }]);
    setBotInput('');
  };

  return (
    <>
      {/* ================= HEADER & NAVBAR (5 COMPONENTES) ================= */}
      <div className="top-wrap">
        <header className="top">
          <button type="button" className="logo-btn" onClick={() => navegar('inicio')}>
            <span className="logo-mark">
              <PugLogoSvg width={46} />
            </span>
            <span className="logo-text">
              FRENTE PUG
              <small>Informática · FCPN — UMSA</small>
            </span>
          </button>

          <nav className="nav-desktop" aria-label="Navegación principal">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-item ${item.isCta ? 'buzon-cta' : ''} ${tab === item.id ? 'active' : ''}`}
                onClick={() => navegar(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className="menu-btn"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? 'Cerrar ×' : 'Menú ☰'}
          </button>
        </header>

        <nav className={`mobile-menu ${mobileOpen ? 'open' : ''}`} aria-label="Navegación móvil">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-item ${item.isCta ? 'buzon-cta' : ''} ${tab === item.id ? 'active' : ''}`}
              onClick={() => navegar(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* ================= CONTENIDO PRINCIPAL ================= */}
      <main id="contenido">
        {/* ==================== 1. INICIO ==================== */}
        {tab === 'inicio' && (
          <div className="page-enter">
            <section className="intro intro--centered">
              <div className="intro-header">
                <div className="eyebrow">
                  <span className="dot" />
                  CENTRO DE ESTUDIANTES DE INFORMÁTICA · UMSA
                </div>
                <h1 className="hero-title-highlight">
                  <TypewriterText
                    text={HERO_TITLE_TEXT}
                    speed={TYPING_SPEED.heroTitle}
                    startDelay={200}
                    immediate
                  />
                </h1>
              </div>

              <div className="hero-stage">
                <div className="beams">
                  <i />
                  <i />
                  <i />
                </div>

                <blockquote className="hero-mascot-bubble">
                  <span className="pug-speech-label">Lic. Pugberto dice:</span>
                  <p>
                    <TypewriterText
                      text={HERO_SPEECH_TEXT}
                      speed={TYPING_SPEED.heroSpeech}
                      startDelay={1600}
                      immediate
                    />
                  </p>
                </blockquote>

                <div className="hero-mascot-center">
                  <PugbertoSvg className="hero-pug-svg" size={290} mood="happy" waving />
                </div>

                <span className="stamp">
                  PUG
                  <small>CEI 26–28</small>
                </span>
              </div>
            </section>

            {/* HECHOS CLAROS */}
            <section className="section">
              <article className="home-panel home-panel--facts">
                <div className="home-facts-top">
                  <div className="home-panel-head">
                    <span className="over">TRANSPARENCIA Y HABILITACIÓN</span>
                    <h2>
                      <TypewriterText text="Hechos claros frente al ruido." />
                    </h2>
                    <p>
                      Sabemos que existen preguntas por ser el único frente habilitado tras 3 años de
                      acefalía. PUG no elige ni descalifica participantes: nos presentamos cumpliendo
                      en plazo y forma cada requisito de la convocatoria oficial ante el Comité
                      Electoral.
                    </p>
                    <p>
                      Por respeto al estudiantado, asumimos un compromiso de fiscalización abierta
                      desde el día uno: <strong>rendición de cuentas semestral</strong>, registro
                      público de votaciones en HCF/HCC y un buzón trazable donde toda demanda queda
                      documentada.
                    </p>
                  </div>

                  <PugQuestionMascot />
                </div>

                <ul className="facts-list facts-list--grid">
                  <li>
                    <strong>01 / CUMPLIMIENTO DOCUMENTAL</strong>
                    Plan Estudiantil de Trabajo (Art. 11 inc. c) y plancha completa (Anexos I y II)
                    entregados según convocatoria oficial.
                  </li>
                  <li>
                    <strong>02 / CADA BOLIVIANO EXPLICADO</strong>
                    Asambleas semestrales obligatorias con publicación digital abierta de ingresos,
                    egresos, convenios y actas.
                  </li>
                  <li>
                    <strong>03 / CERO PROPUESTAS AL AIRE</strong>
                    Cada meta responde a las entrevistas personales realizadas por nuestro equipo a
                    estudiantes y egresados de la carrera.
                  </li>
                </ul>
              </article>
            </section>

            {/* RESUMEN DE LOS 3 PILARES */}
            <section className="section">
              <div className="heading">
                <div>
                  <span className="over">NUESTRA IDENTIDAD</span>
                  <h2>
                    <TypewriterText text="Tres ejes, una sola hoja de ruta." />
                  </h2>
                </div>
                <p>
                  Creemos en la participación como punto de partida, la unión como nuestra
                  fortaleza y la gestión como el camino para transformar ideas en acciones.
                </p>
              </div>

              <div className="ticket-grid">
                {PILARES_PUG.map((pilar) => (
                  <article key={pilar.letra} className={`ticket t-${pilar.color}`}>
                    <span className="tag-mono">{pilar.lema}</span>
                    <div className="pillar-letter">{pilar.letra}</div>
                    <h3>{pilar.nombre}</h3>
                    <p>{pilar.descripcion}</p>
                  </article>
                ))}
              </div>
            </section>

            {/* REDES OFICIALES */}
            <section className="section">
              <article className="home-panel home-panel--social">
                <div className="home-panel-head">
                  <span className="over">CANALES OFICIALES</span>
                  <h2>
                    <TypewriterText text="Nuestras redes oficiales." />
                  </h2>
                  <p>Entérate de las novedades, comparte ideas y suma tu voz al Frente PUG.</p>
                </div>
                <SocialLinks variant="cards" />
              </article>
            </section>
          </div>
        )}

        {/* ==================== 2. QUIÉNES SOMOS ==================== */}
        {tab === 'quienes-somos' && (
          <div className="page-enter">
            <section className="section">
              <div className="heading heading--pug">
                <div>
                  <span className="over">02 — QUIÉNES SOMOS</span>
                  <h2>
                    <TypewriterText
                      text="Propósito, representación y evidencia real."
                      immediate
                    />
                  </h2>
                </div>
                <PugSpeech text="Frente Estudiantil PUG para el Centro de Estudiantes de Informática (CEI) y delegaciones a Co-Gobierno (HCF, CAF, HCC y CAC) · Gestión 2026–2028." />
              </div>

              <div className="ticket-grid">
                <article className="ticket t-white">
                  <span className="tag-mono">NUESTRO PROPÓSITO</span>
                  <h3>Recuperar la voz estudiantil</h3>
                  <p>
                    Tras tres años de acefalía, la carrera quedó sin fiscalización académica, sin
                    seguimiento a auxiliaturas ni defensa en consejos. Nacemos para devolver un CEI
                    técnico, transparente y cercano al estudiante de a pie.
                  </p>
                </article>

                <article className="ticket t-blue">
                  <span className="tag-mono">POSTULANTE A 1ER SECRETARIO EJECUTIVO</span>
                  <h3>Univ. Deymar Brian Patty Montoya</h3>
                  <p>
                    Encabeza la plancha de Secretarías del CEI y delegaciones de Co-Gobierno
                    consignada en los Formularios Oficiales Anexos I y II, con sede operativa en el
                    Edificio de Informática — Monoblock Central, UMSA.
                  </p>
                </article>

                <article className="ticket t-yellow">
                  <span className="tag-mono">MÉTODO DE TRABAJO</span>
                  <h3>Datos primero, gestión después</h3>
                  <p>
                    No improvisamos promesas de campaña. Tomamos los resultados de nuestras
                    entrevistas personales en la carrera y los problemas reales del Monoblock para
                    atacar primero lo urgente: cuentas claras, Kárdex, notas en SSA, Wi-Fi y
                    casilleros del Piso 1.
                  </p>
                </article>
              </div>

              {/* ENTREVISTAS PERSONALES */}
              <div className="heading heading--gap">
                <div>
                  <span className="over">ENTREVISTAS DIRECTAS EN LA CARRERA</span>
                  <h2>
                    <TypewriterText text="Los números que motivan este plan." />
                  </h2>
                </div>
                <p>
                  Resultados de entrevistas personales realizadas por nuestro equipo a estudiantes y
                  egresados.
                </p>
              </div>

              <div className="diag-list">
                {DIAGNOSTICO.map((d, index) => (
                  <article key={d.id} className="diag-item diag-item--row">
                    <DonutChart
                      cifra={d.cifra}
                      color={DIAG_COLORS[index % DIAG_COLORS.length]}
                      label={d.titulo}
                    />
                    <div className="diag-body">
                      <span className="diag-sub">{d.detalle}</span>
                      <h4>{d.titulo}</h4>
                      <p>{d.problema}</p>
                      <small className="diag-source">Fuente: {d.fuente}</small>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ==================== 3. QUÉ ES PUG ==================== */}
        {tab === 'que-es-pug' && (
          <div className="page-enter">
            <section className="section">
              <div className="heading heading--pug">
                <div>
                  <span className="over">03 — QUÉ ES PUG</span>
                  <h2>
                    <TypewriterText text="Participación, Unión y Gestión." immediate />
                  </h2>
                </div>
                <PugSpeech text="Más que una sigla o una mascota: es una forma práctica y auditable de hacer representación estudiantil en Informática." />
              </div>

              <div className="ticket-grid">
                {PILARES_PUG.map((pilar) => (
                  <article key={pilar.letra} className={`ticket t-${pilar.color}`}>
                    <span className="tag-mono">{pilar.lema}</span>
                    <div className="pillar-letter">{pilar.letra}</div>
                    <h3>{pilar.nombre}</h3>
                    <p>{pilar.descripcion}</p>
                  </article>
                ))}
              </div>

              <div className="transparency-box transparency-box--blue" style={{ marginTop: '28px' }}>
                <div>
                  <span className="over">LIC. PUGBERTO & CULTURA PUG</span>
                  <h3>
                    <TypewriterText text="Seriedad técnica, sin perder la cercanía." />
                  </h3>
                  <p>
                    <strong>Lic. Pugberto</strong> representa el espíritu del estudiante de
                    Informática: aguante en parciales, humor en comunidad y seriedad cuando toca
                    defender derechos en el HCC o el HCF.
                  </p>
                  <p>
                    Un Centro de Estudiantes no firma resoluciones ni aprueba materias por su cuenta;
                    su trabajo es dar la cara, presentar propuestas concretas, defenderlas en los
                    Consejos y seguir cada trámite hasta que salga:{' '}
                    <strong>
                      gestionar, proponer, acompañar, fiscalizar, informar y dar seguimiento
                    </strong>
                    .
                  </p>
                  <div className="cta-row">
                    <button
                      type="button"
                      className="action yellow"
                      onClick={() => navegar('propuestas')}
                    >
                      <span>Explorar todas las propuestas</span>
                      <span>↗</span>
                    </button>
                    <button type="button" className="action red" onClick={() => navegar('buzon')}>
                      <span>Proponer una mejora</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>

                <div className="pugberto-panel">
                  <PugbertoSvg size={220} mood="happy" />
                  <span className="tag-mono pugberto-quote">
                    «La unión es nuestro mejor regalo» · CEI Informática
                  </span>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ==================== 4. PROPUESTAS ==================== */}
        {tab === 'propuestas' && (
          <div className="page-enter">
            <section className="section">
              <div className="heading heading--pug">
                <div>
                  <span className="over">04 — PLAN ESTUDIANTIL 2026–2028</span>
                  <h2>
                    <TypewriterText text="Propuestas concretas y auditables." immediate />
                  </h2>
                </div>
                <PugSpeech text="27 propuestas concretas ordenadas en las 6 áreas de la Convocatoria 2026 (Art. 11 inc. c), explicando qué se va a hacer y cómo se va a hacer." />
              </div>

              <div className="search-box">
                <span className="search-logo">
                  <PugLogoSvg width={44} />
                </span>
                <div>
                  <label htmlFor="buscar-propuesta">BUSCAR EN LAS 27 PROPUESTAS OFICIALES</label>
                  <input
                    id="buscar-propuesta"
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Ej: Wi-Fi, Kárdex, SSA, Casilleros, Gaming, IA, #09..."
                  />
                </div>
                {search && (
                  <button type="button" className="save-mini" onClick={() => setSearch('')}>
                    Limpiar ×
                  </button>
                )}
              </div>

              <div className="filters" role="group" aria-label="Filtrar propuestas por área">
                {AREAS_FILTRO.map((area) => (
                  <button
                    key={area.id}
                    type="button"
                    className="filter-btn"
                    aria-pressed={areaFilter === area.id && !onlySaved}
                    onClick={() => {
                      setOnlySaved(false);
                      setAreaFilter(area.id);
                    }}
                  >
                    {area.label}
                  </button>
                ))}
                <button
                  type="button"
                  className="filter-btn"
                  aria-pressed={onlySaved}
                  onClick={() => setOnlySaved((v) => !v)}
                >
                  Guardadas ({savedIds.length})
                </button>
              </div>

              {/* SUBTÍTULO ANTES DE LAS PROPUESTAS CON ANIMACIÓN DE TECLADO */}
              <div className="proposals-section-head">
                <h3 className="proposals-subtitle">
                  <TypewriterText text="Nuestras propuestas" startDelay={400} />
                </h3>
                <div className="results-meta">
                  <span>
                    Mostrando {propuestasFiltradas.length} de {PROPUESTAS.length} propuestas
                    oficiales
                  </span>
                  <span>Documento inscrito · Art. 11 inc. c</span>
                </div>
              </div>

              {propuestasFiltradas.length === 0 ? (
                <div className="panel-paper empty-state">
                  <h3>No encontramos propuestas con ese filtro</h3>
                  <p>Prueba otra palabra clave o envíanos tu idea en el Buzón de Sugerencias.</p>
                  <button
                    type="button"
                    className="action yellow"
                    onClick={() => {
                      setSearch('');
                      setAreaFilter('all');
                      setOnlySaved(false);
                    }}
                  >
                    <span>Ver todas las propuestas</span>
                    <span>↻</span>
                  </button>
                </div>
              ) : (
                <div className="proposals-grid">
                  {propuestasFiltradas.map((prop) => {
                    const isSaved = savedIds.includes(prop.id);
                    return (
                      <article key={prop.id} className={`prop-item tint-${prop.area}`}>
                        <div className="prop-head">
                          <span>
                            {prop.numero} · {prop.areaLabel}
                          </span>
                          <span>{prop.plazo}</span>
                        </div>
                        <div className="prop-title-row">
                          <PugFaceIcon
                            size={46}
                            tone={AREA_TONES[prop.area] || '#fff2bc'}
                            accent={AREA_ACCENTS[prop.area] || '#28a5ce'}
                          />
                          <h3>{prop.titulo}</h3>
                        </div>
                        <p className="prop-what">
                          <strong>Qué se va a hacer:</strong> {prop.resumen}
                        </p>
                        {prop.situacionActual && (
                          <p className="prop-situation">
                            <strong>Situación actual:</strong> {prop.situacionActual}
                          </p>
                        )}
                        {prop.comoSeVaAHacer && prop.comoSeVaAHacer.length > 0 && (
                          <div className="prop-how">
                            <strong>Cómo se va a hacer:</strong>
                            <ol>
                              {prop.comoSeVaAHacer.map((paso, idx) => (
                                <li key={idx}>{paso}</li>
                              ))}
                            </ol>
                          </div>
                        )}
                        <div className="prop-foot">
                          <span>Instancia: {prop.instancia}</span>
                          <button
                            type="button"
                            className={`save-mini ${isSaved ? 'saved' : ''}`}
                            onClick={() => toggleSaveProp(prop.id)}
                          >
                            {isSaved ? 'Guardada ✓' : 'Guardar'}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

              {/* CRONOGRAMA OPERATIVO */}
              <div className="heading heading--gap">
                <div>
                  <span className="over">MATRIZ OPERATIVA</span>
                  <h2>
                    <TypewriterText text="Cronograma de ejecución 2026–2028." />
                  </h2>
                </div>
                <p>Plazos comprometidos e instancias de verificación pública por cada área.</p>
              </div>

              <div className="table-wrap">
                <table className="pug-table">
                  <thead>
                    <tr>
                      <th>Área del Plan</th>
                      <th>Hitos Prioritarios</th>
                      <th>Plazo</th>
                      <th>Instancia / Verificación</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CRONOGRAMA.map((row) => (
                      <tr key={row.area}>
                        <td data-label="Área del Plan">
                          <strong>{row.area}</strong>
                        </td>
                        <td data-label="Hitos prioritarios">{row.hitos}</td>
                        <td data-label="Plazo">{row.plazo}</td>
                        <td data-label="Instancia / Verificación">{row.verificacion}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}

        {/* ==================== 5. BUZÓN DE SUGERENCIAS ==================== */}
        {tab === 'buzon' && (
          <div className="page-enter">
            <section className="section">
              <div className="heading heading--pug">
                <div>
                  <span className="over">05 — BUZÓN Y SEGUIMIENTO</span>
                  <h2>
                    <TypewriterText text="Buzón de sugerencias y reclamos." immediate />
                  </h2>
                </div>
                <PugSpeech text="Queremos que cada estudiante de Informática se sienta escuchado. Registra tu propuesta, duda o problema en el edificio y obtén un código de seguimiento." />
              </div>

              <div className="buzon-layout">
                <div className="panel-paper">
                  <span className="tag-mono tag-red">
                    FLUJO TRAZABLE: PROBLEMA → INSTANCIA → GESTIÓN → RESPUESTA
                  </span>
                  <h3>
                    <TypewriterText
                      text="Cuéntanos qué necesita nuestra carrera"
                      startDelay={450}
                    />
                  </h3>

                  {ultimoTicket && (
                    <div className="success-note">
                      <strong>¡Registrado con éxito!</strong> Tu código de seguimiento es{' '}
                      <strong>{ultimoTicket}</strong>. Guárdalo para consultar el estado de tu
                      solicitud.
                    </div>
                  )}

                  <form onSubmit={handleBuzonSubmit}>
                    <div className="form-row-2">
                      <div className="form-field">
                        <label htmlFor="buzon-nombre">Nombre (opcional si eliges anónimo)</label>
                        <input
                          id="buzon-nombre"
                          type="text"
                          disabled={formBuzon.anonimo}
                          value={formBuzon.nombre}
                          onChange={(e) => setFormBuzon({ ...formBuzon, nombre: e.target.value })}
                          placeholder="Ej. Ana Quispe"
                        />
                      </div>

                      <div className="form-field">
                        <label htmlFor="buzon-semestre">Semestre o Mención (opcional)</label>
                        <input
                          id="buzon-semestre"
                          type="text"
                          value={formBuzon.semestre}
                          onChange={(e) => setFormBuzon({ ...formBuzon, semestre: e.target.value })}
                          placeholder="Ej. 6to Semestre / Redes"
                        />
                      </div>
                    </div>

                    <div className="form-field">
                      <label htmlFor="buzon-area">Área relacionada</label>
                      <select
                        id="buzon-area"
                        value={formBuzon.area}
                        onChange={(e) => setFormBuzon({ ...formBuzon, area: e.target.value })}
                      >
                        <option>01. Institucional</option>
                        <option>02. Académico</option>
                        <option>03. Extensión</option>
                        <option>04. Interacción Social</option>
                        <option>05. Deportes</option>
                        <option>06. Otros: Tech y Edificio</option>
                        <option>Consulta sobre el proceso electoral</option>
                      </select>
                    </div>

                    <div className="form-field">
                      <label htmlFor="buzon-msg">Tu sugerencia, reclamo o pregunta *</label>
                      <textarea
                        id="buzon-msg"
                        rows="4"
                        required
                        value={formBuzon.mensaje}
                        onChange={(e) => setFormBuzon({ ...formBuzon, mensaje: e.target.value })}
                        placeholder="Ej. En el laboratorio 2 varias máquinas no tienen el compilador actualizado..."
                      />
                    </div>

                    <label className="check-line">
                      <input
                        type="checkbox"
                        checked={formBuzon.anonimo}
                        onChange={(e) => setFormBuzon({ ...formBuzon, anonimo: e.target.checked })}
                      />
                      <span>Enviar de manera anónima</span>
                    </label>

                    <button type="submit" className="action yellow action--block" disabled={enviandoBuzon}>
  <span>{enviandoBuzon ? 'Guardando en el Buzón...' : 'Registrar en el Buzón PUG'}</span>
  <span>→</span>
</button>
                  </form>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>

      {/* ================= FOOTER REDISEÑADO ================= */}
      <footer className="site-footer">
        <div className="footer-stripe" aria-hidden="true" />
        <div className="footer-shell">
          <div className="footer-grid">
            {/* Columna 1: Identidad */}
            <div className="footer-brand">
              <div className="footer-brand-top">
                <span className="footer-logo-mark">
                  <PugLogoSvg width={44} />
                </span>
                <div>
                  <strong>Frente Estudiantil PUG</strong>
                  <span className="footer-tagline">Participación · Unión · Gestión</span>
                </div>
              </div>
              <p>
                Propuesta estudiantil para el Centro de Estudiantes de Informática (CEI) y
                delegaciones a Co-Gobierno de la Facultad de Ciencias Puras y Naturales — UMSA.
              </p>
              <div className="footer-meta-pill">
                Edificio de Informática · Monoblock Central · La Paz, Bolivia
              </div>
            </div>

            {/* Columna 2: Navegación rápida */}
            <div className="footer-col">
              <span className="footer-col-title">Explorar</span>
              <nav className="footer-nav" aria-label="Navegación en pie de página">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`footer-nav-link ${tab === item.id ? 'active' : ''}`}
                    onClick={() => navegar(item.id)}
                  >
                    <span>{item.label}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                ))}
              </nav>
            </div>

            {/* Columna 3: Canales oficiales */}
            <div className="footer-col">
              <span className="footer-col-title">Canales oficiales</span>
              <SocialLinks variant="footer" />
              <button
                type="button"
                className="footer-bot-btn"
                onClick={() => setBotOpen(true)}
              >
                <span>¿Tienes dudas? Consulta a InforBot PUG</span>
                <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>

          <div className="footer-bottom">
            <span>Plan Estudiantil de Trabajo · Gestión 2026–2028 (Art. 11 inc. c)</span>
            <span>Unidos por Informática · FCPN — UMSA</span>
          </div>
        </div>
      </footer>

      {/* ================= CHATBOT FLOTANTE (INFORBOT PUG) ================= */}
      {botOpen && (
        <aside className="bot-window" aria-label="Asistente virtual InforBot PUG">
          <div className="bot-header">
            <div className="bot-title">
              <PugLogoSvg width={36} />
              <div>
                <strong>InforBot PUG</strong>
                <small>Respuestas oficiales · Plan 2026–2028</small>
              </div>
            </div>
            <button
              type="button"
              className="bot-close"
              onClick={() => setBotOpen(false)}
              aria-label="Cerrar asistente"
            >
              ×
            </button>
          </div>

          <div className="bot-messages" aria-live="polite">
            {messages.map((m, idx) => (
              <div key={idx} className={`msg ${m.from}`}>
                {m.text}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <div className="bot-quicks">
            {QUICK_BOT_QUESTIONS.map((q) => (
              <button
                key={q.id}
                type="button"
                className="bot-quick-btn"
                onClick={() => enviarMensajeBot(q.label)}
              >
                {q.label}
              </button>
            ))}
          </div>

          <form
            className="bot-form"
            onSubmit={(e) => {
              e.preventDefault();
              enviarMensajeBot(botInput);
            }}
          >
            <input
              type="text"
              value={botInput}
              onChange={(e) => setBotInput(e.target.value)}
              placeholder="Escribe tu pregunta sobre PUG..."
              aria-label="Mensaje para InforBot PUG"
            />
            <button type="submit">Enviar</button>
          </form>
        </aside>
      )}

      <button
        type="button"
        className="bot-fab"
        onClick={() => setBotOpen((o) => !o)}
        aria-expanded={botOpen}
        aria-label={botOpen ? 'Cerrar InforBot PUG' : 'Abrir InforBot PUG'}
      >
        <PugLogoSvg width={32} />
        <span>{botOpen ? 'Cerrar InforBot' : 'InforBot PUG'}</span>
      </button>

      {/* ================= TOAST ================= */}
      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <span>{toast}</span>
          <button type="button" onClick={() => setToast('')} aria-label="Cerrar notificación">
            ×
          </button>
        </div>
      )}
    </>
  );
}