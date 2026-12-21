import { useState, useEffect, useCallback, useRef, type CSSProperties } from 'react';
import './App.css';
import {
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
  BookOpen,
  Video,
  FileText,
  Users,
  Heart,
  Scale,
  Globe,
  ExternalLink,
  Download,
  GraduationCap,
  Search,
  ChevronDown,
  MessageCircle,
  Award,
  BadgeCheck,
  Eye,
  QrCode,
  Handshake,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const menuGroups = [
  {
    name: 'Quiénes somos',
    items: [
      { name: 'Nosotros', id: 'nosotros' },
      { name: 'Consejo de Paz', id: 'consejo-paz' },
      { name: 'Alianzas', id: 'alianzas' },
    ],
  },
  {
    name: 'Qué hacemos',
    items: [
      { name: 'Videos', id: 'videos' },
      { name: 'Donaciones', id: 'donaciones' },
    ],
  },
  {
    name: 'Material educativo',
    items: [
      { name: 'Descargas', id: 'descargas' },
      { name: 'Formatos', id: 'formatos' },
      { name: 'Afiches', id: 'afiches' },
      { name: 'Capacítate', id: 'capacitate' },
      { name: 'Recursos', id: 'recursos' },
      { name: 'Certificados', id: 'verificar-certificado' },
    ],
  },
  {
    name: 'Participa',
    items: [{ name: 'Afiliación', id: 'afiliacion' }],
  },
];

const certificadosSolidaridad = [
  { nombre: 'Ximena Azcarate Calero', codigo: 'CU-2026-0001' },
  { nombre: 'Gloria Amanda Santamaria Gaviria', codigo: 'CU-2026-0002' },
  { nombre: 'ASOCOLCUL', codigo: 'CU-2026-0003' },
  { nombre: 'Sin Tabu', codigo: 'CU-2026-0004' },
  { nombre: 'Margarita Maria Cardona Santamaria', codigo: 'CU-2026-0007' },
  { nombre: 'Ana Maria Cardona Santamaria', codigo: 'CU-2026-0008' },
  { nombre: 'Idalia Marina Santamaria Gaviria', codigo: 'CU-2026-0009' },
  { nombre: 'Beatriz Eugenia Gómez Ramirez', codigo: 'CU-2026-0010' },
  { nombre: 'Tatiana Rengifo Serna', codigo: 'CU-2026-0011' },
  { nombre: 'Elizabeth Rincon Loaiza', codigo: 'CU-2026-0012' },
  { nombre: 'Erika Alejandra Bedoya', codigo: 'CU-2026-0013' },
  { nombre: 'Ingrid Mabel Castrillon Gonzalez', codigo: 'CU-2026-0014' },
  { nombre: 'Luis Albeiro Barragan Meneses', codigo: 'CU-2026-0015' },
  { nombre: 'Gilberto y Graciela Cardona', codigo: 'CU-2026-0016' },
  { nombre: 'Marcela Urrea Ballesteros', codigo: 'CU-2026-0017' },
  { nombre: 'Edison Hidalgo Ortiz', codigo: 'CU-2026-0018' },
  { nombre: 'Jessica Fernanda Escobar Labrada', codigo: 'CU-2026-0019' },
  { nombre: 'Maria del Pilar Barragan Meneses', codigo: 'CU-2026-0020' },
  { nombre: 'Armando Martinez y Zuleyma Santamaria', codigo: 'CU-2026-0021' },
  { nombre: 'Juan Sebastian Buitrago Barragan', codigo: 'CU-2026-0022' },
].map((certificado) => ({
  ...certificado,
  imagen: `/certificados/${certificado.codigo}.jpg`,
}));

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [formEnviado, setFormEnviado] = useState(false);
  const [formError, setFormError] = useState('');
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [contactoEnviado, setContactoEnviado] = useState(false);
  const [contactoError, setContactoError] = useState('');
  const [contactoSubmitting, setContactoSubmitting] = useState(false);
  const [certificateQuery, setCertificateQuery] = useState('');
  const [selectedCertificate, setSelectedCertificate] = useState<(typeof certificadosSolidaridad)[number] | null>(null);

  useEffect(() => {
    const shortCode = window.location.pathname.match(/\/v\/(\d{4})/i)?.[1];
    if (!shortCode) return;
    const certificate = certificadosSolidaridad.find((item) => item.codigo.endsWith(shortCode));
    if (certificate) {
      setSelectedCertificate(certificate);
      window.setTimeout(() => {
        document.getElementById('verificar-certificado')?.scrollIntoView({ behavior: 'smooth' });
      }, 200);
    }
  }, []);

  const openCertificate = (certificate: (typeof certificadosSolidaridad)[number]) => {
    setSelectedCertificate(certificate);
    window.history.replaceState({}, '', `/v/${certificate.codigo.slice(-4)}#verificar-certificado`);
  };

  const closeCertificate = () => {
    setSelectedCertificate(null);
    window.history.replaceState({}, '', '/#verificar-certificado');
  };

  const normalizedCertificateQuery = certificateQuery.trim().toLocaleLowerCase('es');
  const matchingCertificates = certificadosSolidaridad.filter(
    (certificate) =>
      certificate.nombre.toLocaleLowerCase('es').includes(normalizedCertificateQuery) ||
      certificate.codigo.toLowerCase().includes(normalizedCertificateQuery)
  );
  const displayedCertificates = normalizedCertificateQuery
    ? matchingCertificates
    : certificadosSolidaridad.slice(0, 1);

  useEffect(() => {
    const widget = document.getElementById('elfsight-instagram-root');
    const slot = document.getElementById('instagram-widget-slot');
    if (widget && slot) slot.appendChild(widget);
  }, []);

  // Galería de Afiches - Lightbox
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [selectedAficheIndex, setSelectedAficheIndex] = useState(0);
  const [posterDrag, setPosterDrag] = useState(0);
  const posterTouch = useRef<{ x: number; y: number } | null>(null);
  const posterSwipeTime = useRef(-Infinity);

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!['afiches', 'descargas', 'ley-2252-parqueo'].includes(id)) return;
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, []);

  const afichesList = [
    {
      num: 1,
      title: 'Derechos Humanos - Art. 1',
      file: 'afiche-01.jpg',
      subtitle: 'Art. 1',
    },
    {
      num: 2,
      title: 'Derechos Humanos - Art. 2',
      file: 'afiche-02.jpg',
      subtitle: 'Art. 2',
    },
    {
      num: 3,
      title: 'Derechos Humanos - Art. 3',
      file: 'afiche-03.jpg',
      subtitle: 'Art. 3',
    },
    {
      num: 4,
      title: 'Derechos Humanos - Art. 4',
      file: 'afiche-04.jpg',
      subtitle: 'Art. 4',
    },
    {
      num: 5,
      title: 'Derechos Humanos - Art. 5',
      file: 'afiche-05.jpg',
      subtitle: 'Art. 5',
    },
    {
      num: 6,
      title: 'Derechos Humanos - Art. 6',
      file: 'afiche-06.jpg',
      subtitle: 'Art. 6',
    },
    {
      num: 7,
      title: 'Derechos Humanos - Art. 7',
      file: 'afiche-07.jpg',
      subtitle: 'Art. 7',
    },
    {
      num: 8,
      title: 'Derechos Humanos - Art. 8',
      file: 'afiche-08.jpg',
      subtitle: 'Art. 8',
    },
    {
      num: 9,
      title: 'Derechos Humanos - Art. 9',
      file: 'afiche-09.jpg',
      subtitle: 'Art. 9',
    },
    {
      num: 10,
      title: 'Derechos Humanos - Art. 10',
      file: 'afiche-10.jpg',
      subtitle: 'Art. 10',
    },
    {
      num: 11,
      title: 'Derechos Humanos - Art. 11 #1',
      file: 'afiche-11.jpg',
      subtitle: 'Art. 11 #1',
    },
    {
      num: 11,
      title: 'Derechos Humanos - Art. 11 #2',
      file: 'afiche-11-2.jpg',
      subtitle: 'Art. 11 #2',
    },
    {
      num: 12,
      title: 'Derechos Humanos - Art. 12',
      file: 'afiche-12.jpg',
      subtitle: 'Art. 12',
    },
    {
      num: 13,
      title: 'Derechos Humanos - Art. 13 #1',
      file: 'afiche-13-1.jpg',
      subtitle: 'Art. 13 #1',
    },
    {
      num: 13,
      title: 'Derechos Humanos - Art. 13 #2',
      file: 'afiche-13-2.jpg',
      subtitle: 'Art. 13 #2',
    },
    {
      num: 14,
      title: 'Derechos Humanos - Art. 14 #1',
      file: 'afiche-14-1.jpg',
      subtitle: 'Art. 14 #1',
    },
    {
      num: 14,
      title: 'Derechos Humanos - Art. 14 #2',
      file: 'afiche-14-2.jpg',
      subtitle: 'Art. 14 #2',
    },
    {
      num: 15,
      title: 'Derechos Humanos - Art. 15 #1',
      file: 'afiche-15-1.jpg',
      subtitle: 'Art. 15 #1',
    },
    {
      num: 15,
      title: 'Derechos Humanos - Art. 15 #2',
      file: 'afiche-15-2.jpg',
      subtitle: 'Art. 15 #2',
    },
    {
      num: 16,
      title: 'Derechos Humanos - Art. 16 #1',
      file: 'afiche-16-1.jpg',
      subtitle: 'Art. 16 #1',
    },
    {
      num: 16,
      title: 'Derechos Humanos - Art. 16 #2',
      file: 'afiche-16-2.jpg',
      subtitle: 'Art. 16 #2',
    },
    {
      num: 16,
      title: 'Derechos Humanos - Art. 16 #3',
      file: 'afiche-16-3.jpg',
      subtitle: 'Art. 16 #3',
    },
    {
      num: 17,
      title: 'Derechos Humanos - Art. 17 #1',
      file: 'afiche-17-1.png',
      subtitle: 'Art. 17 #1',
    },
    {
      num: 17,
      title: 'Derechos Humanos - Art. 17 #2',
      file: 'afiche-17-2.png',
      subtitle: 'Art. 17 #2',
    },
    {
      num: 18,
      title: 'Derechos Humanos - Art. 18',
      file: 'afiche-18.jpg',
      subtitle: 'Art. 18',
    },
    {
      num: 19,
      title: 'Derechos Humanos - Art. 19',
      file: 'afiche-19.jpg',
      subtitle: 'Art. 19',
    },
    {
      num: 20,
      title: 'Derechos Humanos - Art. 20 #1',
      file: 'afiche-20-1.jpg',
      subtitle: 'Art. 20 #1',
    },
    {
      num: 20,
      title: 'Derechos Humanos - Art. 20 #2',
      file: 'afiche-20-2.jpg',
      subtitle: 'Art. 20 #2',
    },
    {
      num: 21,
      title: 'Derechos Humanos - Art. 21 #1',
      file: 'afiche-21-1.jpg',
      subtitle: 'Art. 21 #1',
    },
    {
      num: 21,
      title: 'Derechos Humanos - Art. 21 #2',
      file: 'afiche-21-2.jpg',
      subtitle: 'Art. 21 #2',
    },
    {
      num: 21,
      title: 'Derechos Humanos - Art. 21 #3',
      file: 'afiche-21-3.jpg',
      subtitle: 'Art. 21 #3',
    },
    {
      num: 22,
      title: 'Derechos Humanos - Art. 22',
      file: 'afiche-22.jpg',
      subtitle: 'Art. 22',
    },
    {
      num: 23,
      title: 'Derechos Humanos - Art. 23 #1',
      file: 'afiche-23-1.jpg',
      subtitle: 'Art. 23 #1',
    },
    {
      num: 23,
      title: 'Derechos Humanos - Art. 23 #2',
      file: 'afiche-23-2.jpg',
      subtitle: 'Art. 23 #2',
    },
    {
      num: 23,
      title: 'Derechos Humanos - Art. 23 #3',
      file: 'afiche-23-3.jpg',
      subtitle: 'Art. 23 #3',
    },
    {
      num: 23,
      title: 'Derechos Humanos - Art. 23 #4',
      file: 'afiche-23-4.jpg',
      subtitle: 'Art. 23 #4',
    },
    {
      num: 24,
      title: 'Derechos Humanos - Art. 24',
      file: 'afiche-24.jpg',
      subtitle: 'Art. 24',
    },
    {
      num: 25,
      title: 'Derechos Humanos - Art. 25 #1',
      file: 'afiche-25-1.jpg',
      subtitle: 'Art. 25 #1',
    },
    {
      num: 25,
      title: 'Derechos Humanos - Art. 25 #2',
      file: 'afiche-25-2.jpg',
      subtitle: 'Art. 25 #2',
    },
    {
      num: 26,
      title: 'Derechos Humanos - Art. 26 #1',
      file: 'afiche-26-1.jpg',
      subtitle: 'Art. 26 #1',
    },
    {
      num: 26,
      title: 'Derechos Humanos - Art. 26 #2',
      file: 'afiche-26-2.jpg',
      subtitle: 'Art. 26 #2',
    },
    {
      num: 26,
      title: 'Derechos Humanos - Art. 26 #3',
      file: 'afiche-26-3.jpg',
      subtitle: 'Art. 26 #3',
    },
    {
      num: 27,
      title: 'Derechos Humanos - Art. 27 #1',
      file: 'afiche-27-1.jpg',
      subtitle: 'Art. 27 #1',
    },
    {
      num: 27,
      title: 'Derechos Humanos - Art. 27 #2',
      file: 'afiche-27-2.jpg',
      subtitle: 'Art. 27 #2',
    },
    {
      num: 28,
      title: 'Derechos Humanos - Art. 28',
      file: 'afiche-28.jpg',
      subtitle: 'Art. 28',
    },
    {
      num: 29,
      title: 'Derechos Humanos - Art. 29 #1',
      file: 'afiche-29-1.jpg',
      subtitle: 'Art. 29 #1',
    },
    {
      num: 29,
      title: 'Derechos Humanos - Art. 29 #2',
      file: 'afiche-29-2.jpg',
      subtitle: 'Art. 29 #2',
    },
    {
      num: 29,
      title: 'Derechos Humanos - Art. 29 #3',
      file: 'afiche-29-3.jpg',
      subtitle: 'Art. 29 #3',
    },
    {
      num: 30,
      title: 'Derechos Humanos - Art. 30',
      file: 'afiche-30.jpg',
      subtitle: 'Art. 30',
    },
  ];

  const openGallery = (index: number) => {
    setSelectedAficheIndex(index);
    setIsGalleryOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeGallery = useCallback(() => {
    setIsGalleryOpen(false);
    document.body.style.overflow = 'auto';
  }, []);

  const nextAfiche = useCallback(() => {
    setSelectedAficheIndex((prev) => (prev + 1) % afichesList.length);
  }, [afichesList.length]);

  const prevAfiche = useCallback(() => {
    setSelectedAficheIndex(
      (prev) => (prev - 1 + afichesList.length) % afichesList.length
    );
  }, [afichesList.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isGalleryOpen) return;
      if (e.key === 'Escape') closeGallery();
      if (e.key === 'ArrowRight') nextAfiche();
      if (e.key === 'ArrowLeft') prevAfiche();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGalleryOpen, closeGallery, nextAfiche, prevAfiche]);
  const [formData, setFormData] = useState({
    nombre: '',
    documento: '',
    tipoDocumento: 'CC',
    email: '',
    telefono: '',
    ciudad: '',
    departamento: '',
    ocupacion: '',
    motivo: '',
    autorizacionDatos: false,
  });

  const [contactoData, setContactoData] = useState({
    nombre: '',
    email: '',
    asunto: '',
    mensaje: '',
    autorizacionDatos: false,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll animations - reveal sections on scroll
  useEffect(() => {
    const root = document.getElementById('root');
    if (!root || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -30px 0px' }
    );

    root.classList.add('has-scroll-animations');
    const sections = root.querySelectorAll('.scroll-animate');
    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      root.classList.remove('has-scroll-animations');
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.toLowerCase().trim();
    if (!query) return;

    const sections = [
      {
        id: 'nosotros',
        keywords: [
          'nosotros',
          'sobre',
          'mision',
          'vision',
          'quienes somos',
          'historia',
          'fundacion',
          'info',
          'informacion',
        ],
      },
      {
        id: 'consejo-paz',
        keywords: [
          'consejo',
          'paz',
          'reconciliacion',
          'convivencia',
          'cali',
          'territorial',
          'escudo',
        ],
      },
      {
        id: 'alianzas',
        keywords: [
          'alianzas',
          'aliados',
          'organizaciones',
          'ong',
          'saccol',
          'asojem',
          'jóvenes en marcha',
          'jovenes en marcha',
          'cepdipo',
          'mevico',
          'sintrajuspaz',
          'arbol fuente',
          'hawks',
          'halcones',
          'veeduria',
          'camino felicidad',
          'mundo libre drogas',
          'memoria viva',
          'sintrajuspaz',
          'ong',
          'aliados',
          'amigos',
        ],
      },
      {
        id: 'videos',
        keywords: [
          'videos',
          'derechos humanos',
          'derecho',
          'youtube',
          'ver',
          'documental',
          'nacemos libres',
          'discriminar',
          'tortura',
          'esclavitud',
        ],
      },
      {
        id: 'descargas',
        keywords: [
          'descargas',
          'manual',
          'materiales',
          'pdf',
          'descargar',
          'bajar',
          'archivos',
          'cartilla',
          'niño',
          'participacion ciudadana',
          'embargos',
          'sentencia',
          'ley 2252',
          'comparendo',
          'estacionamiento',
          'parqueo',
        ],
      },
      {
        id: 'afiches',
        keywords: [
          'afiches',
          'posters',
          'derechos humanos',
          'afiche',
          'poster',
          'imagenes',
          'fotos',
          'descargar afiches',
        ],
      },
      {
        id: 'formatos',
        keywords: [
          'formatos',
          'tutela',
          'peticion',
          'formularios',
          'veeduria',
          'afiliacion',
          'solicitud',
          'capacitacion',
          'reporte',
          'violacion',
          'autorizacion',
          'alianza',
          'compromiso',
          'observacion',
          'modelo',
        ],
      },
      {
        id: 'afiliacion',
        keywords: [
          'afiliacion',
          'afiliarse',
          'inscribir',
          'unirme',
          'registro',
          'ser miembro',
          'formulario afiliacion',
          'hacer parte',
        ],
      },
      {
        id: 'capacitate',
        keywords: [
          'capacitate',
          'cursos',
          'curso',
          'educacion',
          'estudiar',
          'aprender',
          'capacitacion',
          'formacion',
          'camino felicidad',
          'drogas',
          'ops',
          'oms',
          'defensoria',
          'campus virtual',
        ],
      },
      {
        id: 'recursos',
        keywords: [
          'recursos',
          'humanrights',
          'sitio oficial',
          'youtube',
          'materiales',
        ],
      },
      {
        id: 'contacto',
        keywords: [
          'contacto',
          'telefono',
          'correo',
          'whatsapp',
          'email',
          'llamar',
          'escribir',
          'mensaje',
          'instagram',
          'tiktok',
          'redes',
          'social',
          'ubicacion',
          'direccion',
        ],
      },
    ];

    for (const section of sections) {
      if (section.keywords.some((kw) => query.includes(kw))) {
        scrollToSection(section.id);
        setSearchQuery('');
        return;
      }
    }

    scrollToSection('nosotros');
    setSearchQuery('');
  };

  const handleFormChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const value =
      e.target instanceof HTMLInputElement && e.target.type === 'checkbox'
        ? e.target.checked
        : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setFormSubmitting(true);

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          'form-name': 'afiliacion',
          estado: 'Pendiente de aprobación',
          ...Object.fromEntries(
            Object.entries(formData).map(([key, value]) => [key, String(value)])
          ),
        }).toString(),
      });

      if (!response.ok) throw new Error('No fue posible enviar la solicitud.');

      setFormEnviado(true);
      setFormData({
        nombre: '',
        documento: '',
        tipoDocumento: 'CC',
        email: '',
        telefono: '',
        ciudad: '',
        departamento: '',
        ocupacion: '',
        motivo: '',
        autorizacionDatos: false,
      });
    } catch {
      setFormError(
        'No fue posible registrar la solicitud en este momento. Tus datos no se borraron; revisa la conexión e inténtalo nuevamente.'
      );
    } finally {
      setFormSubmitting(false);
    }
  };

  const handleContactoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactoError('');
    setContactoSubmitting(true);

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          'form-name': 'contacto',
          ...Object.fromEntries(
            Object.entries(contactoData).map(([key, value]) => [key, String(value)])
          ),
        }).toString(),
      });

      if (!response.ok) throw new Error('No fue posible enviar el mensaje.');

      setContactoEnviado(true);
      setContactoData({
        nombre: '',
        email: '',
        asunto: '',
        mensaje: '',
        autorizacionDatos: false,
      });
    } catch {
      setContactoError(
        'No pudimos enviar el mensaje. Inténtalo nuevamente o escríbenos por WhatsApp.'
      );
    } finally {
      setContactoSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white relative">
      {/* Marca de agua fondo - Logo Fundacion Capitulo UHR Colombia */}
      <div className="fixed inset-0 z-0 opacity-[0.05] pointer-events-none flex items-center justify-center">
        <img loading="lazy" decoding="async"
          src="/logo-fundacion-capitulo.jpg"
          alt=""
          className="w-[500px] h-[500px] object-contain"
        />
      </div>
      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/80 backdrop-blur-lg shadow-lg border-b border-white/20' : 'bg-transparent'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between sm:h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <img loading="lazy" decoding="async"
                src="/logo-uhr.png"
                alt="United for Human Rights Logo"
                className="h-11 w-11 object-contain sm:h-14 sm:w-14"
              />
              <div className="hidden sm:block">
                <p
                  className={`font-bold text-lg leading-tight ${scrolled ? 'text-gray-900' : 'text-white'}`}
                >
                  Unidos por los
                  <br />
                  Derechos Humanos
                </p>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden items-center gap-5 xl:flex">
              <button
                onClick={() => scrollToSection('inicio')}
                className={`text-sm font-medium transition-colors hover:text-blue-400 ${scrolled ? 'text-gray-700' : 'text-white'}`}
              >
                Inicio
              </button>
              {menuGroups.map((group) => (
                <details key={group.name} className="group relative">
                  <summary
                    className={`flex cursor-pointer list-none items-center gap-1 text-sm font-medium transition-colors hover:text-blue-400 [&::-webkit-details-marker]:hidden ${scrolled ? 'text-gray-700' : 'text-white'}`}
                  >
                    {group.name}
                    <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="absolute left-1/2 top-full mt-3 w-56 -translate-x-1/2 rounded-xl border border-gray-100 bg-white p-2 shadow-2xl">
                    {group.items.map((item) => (
                      <button
                        key={item.id}
                        onClick={(event) => {
                          event.currentTarget.closest('details')?.removeAttribute('open');
                          scrollToSection(item.id);
                        }}
                        className="block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-gray-700 transition-colors hover:bg-blue-50 hover:text-blue-700"
                      >
                        {item.name}
                      </button>
                    ))}
                  </div>
                </details>
              ))}
              <button
                onClick={() => scrollToSection('noticias')}
                className={`text-sm font-medium transition-colors hover:text-blue-400 ${scrolled ? 'text-gray-700' : 'text-white'}`}
              >
                Noticias
              </button>
              <button
                onClick={() => scrollToSection('contacto')}
                className={`text-sm font-medium transition-colors hover:text-blue-400 ${scrolled ? 'text-gray-700' : 'text-white'}`}
              >
                Contacto
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border xl:hidden ${scrolled ? 'border-gray-200 bg-white shadow-sm' : 'border-white/30 bg-black/20'}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isMenuOpen}
              aria-controls="menu-movil"
            >
              {isMenuOpen ? (
                <X
                  className={`h-7 w-7 ${scrolled ? 'text-gray-900' : 'text-white'}`}
                />
              ) : (
                <Menu
                  className={`h-7 w-7 ${scrolled ? 'text-gray-900' : 'text-white'}`}
                />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div
            id="menu-movil"
            className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-gray-200 bg-white shadow-2xl sm:max-h-[calc(100vh-5rem)] xl:hidden"
          >
            <div className="space-y-2 px-3 py-3 sm:px-5 sm:py-4">
              <button
                onClick={() => scrollToSection('inicio')}
                className="min-h-11 w-full rounded-lg border border-gray-100 px-3 py-2 text-left text-sm font-semibold text-gray-800 hover:bg-blue-50 hover:text-blue-700"
              >
                Inicio
              </button>
              {menuGroups.map((group) => (
                <details key={group.name} className="group rounded-lg border border-gray-100 bg-white">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between px-3 py-2 text-sm font-semibold text-gray-800 [&::-webkit-details-marker]:hidden">
                    {group.name}
                    <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="grid grid-cols-2 gap-2 border-t border-gray-100 p-2">
                    {group.items.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => scrollToSection(item.id)}
                        className="min-h-10 rounded-md bg-gray-50 px-2 py-2 text-left text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700"
                      >
                        {item.name}
                      </button>
                    ))}
                  </div>
                </details>
              ))}
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => scrollToSection('noticias')}
                  className="min-h-11 rounded-lg border border-gray-100 px-3 py-2 text-left text-sm font-semibold text-gray-800 hover:bg-blue-50 hover:text-blue-700"
                >
                  Noticias
                </button>
                <button
                  onClick={() => scrollToSection('contacto')}
                  className="min-h-11 rounded-lg border border-gray-100 px-3 py-2 text-left text-sm font-semibold text-gray-800 hover:bg-blue-50 hover:text-blue-700"
                >
                  Contacto
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="inicio"
        className="relative min-h-screen flex items-center justify-center"
      >
        <div className="absolute inset-0">
          <img loading="eager" decoding="async" fetchPriority="high"
            src="/hero-image.jpg"
            alt="Derechos Humanos Colombia"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-800/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center px-4 py-2 bg-yellow-500/30 border-2 border-yellow-400 rounded-full mb-6">
                <img loading="lazy" decoding="async" src="/logo-uhr.png" alt="" className="w-6 h-6 mr-2" />
                <span className="text-yellow-300 text-sm font-medium">
                  CAPÍTULO AUTORIZADO EN COLOMBIA
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Conoce tus derechos.
                <br />
                <span className="text-yellow-400">Aprende a defenderlos.</span>
              </h1>

              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Educación, herramientas y acciones para promover y proteger los
                derechos humanos en Colombia.
              </p>

              <a
                href="#dia-de-los-derechos-humanos"
                className="mb-6 flex w-fit flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-amber-300 bg-slate-950 px-4 py-3 text-base font-semibold text-white shadow-lg hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2"
              >
                <span className="text-amber-300">10 de diciembre</span>
                <span>Celebra con nosotros el Día de los Derechos Humanos</span>
              </a>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <Button
                  onClick={() => scrollToSection('afiches')}
                  className="h-auto min-h-14 bg-gradient-to-r from-yellow-500 to-yellow-400 px-4 py-3 text-base font-bold leading-tight text-blue-950 shadow-lg hover:from-yellow-400 hover:to-yellow-300"
                >
                  <Scale className="mr-2 h-5 w-5 flex-shrink-0" />
                  Conoce los 30 derechos
                </Button>
                <Button
                  onClick={() => scrollToSection('descargas')}
                  className="h-auto min-h-14 bg-gradient-to-r from-blue-600 to-blue-500 px-4 py-3 text-base font-bold leading-tight text-white shadow-lg hover:from-blue-500 hover:to-blue-400"
                >
                  <Download className="mr-2 h-5 w-5 flex-shrink-0" />
                  Descarga material gratuito
                </Button>
                <Button
                  onClick={() => scrollToSection('afiliacion')}
                  className="h-auto min-h-14 bg-gradient-to-r from-green-600 to-emerald-500 px-4 py-3 text-base font-bold leading-tight text-white shadow-lg hover:from-green-500 hover:to-emerald-400"
                >
                  <Users className="mr-2 h-5 w-5 flex-shrink-0" />
                  Únete a la Fundación
                </Button>
                <Button
                  onClick={() => scrollToSection('capacitate')}
                  className="h-auto min-h-14 bg-gradient-to-r from-purple-600 to-fuchsia-500 px-4 py-3 text-base font-bold leading-tight text-white shadow-lg hover:from-purple-500 hover:to-fuchsia-400"
                >
                  <GraduationCap className="mr-2 h-5 w-5 flex-shrink-0" />
                  Capacítate gratis
                </Button>
              </div>

              {/* Search Bar */}
              <form onSubmit={handleSearch} className="mt-8 max-w-xl">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    aria-label="Buscar en el sitio"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar secciones, alianzas, formatos..."
                    className="w-full pl-12 pr-4 py-4 bg-white/95 backdrop-blur rounded-xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400 shadow-lg text-base"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors"
                  >
                    Buscar
                  </button>
                </div>
              </form>
            </div>

            {/* Logo Fundacion Capitulo UHR Colombia */}
            <div className="hidden lg:flex justify-center">
              <img loading="lazy" decoding="async"
                src="/logo-fundacion-capitulo.jpg"
                alt="Fundacion Capitulo Unidos por los Derechos Humanos Colombia"
                className="w-80 h-80 object-contain rounded-full shadow-2xl border-4 border-yellow-400/50"
              />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1.5 h-3 bg-white/70 rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      <section
        id="dia-de-los-derechos-humanos"
        aria-labelledby="titulo-dia-derechos-humanos"
        className="scroll-mt-28 border-y border-amber-400/40 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 py-12 text-white sm:py-16 lg:py-20"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-9 px-4 sm:px-6 md:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <time dateTime="2026-12-10" className="inline-block rounded-full border border-amber-300/60 bg-amber-300/10 px-4 py-2 text-sm font-bold uppercase tracking-widest text-amber-200">
              10 de diciembre de 2026
            </time>
            <h2 id="titulo-dia-derechos-humanos" className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">
              Día Internacional de los <span className="text-amber-300">Derechos Humanos</span>
            </h2>
            <p className="mt-5 text-xl font-semibold text-white">
              Los derechos humanos son de todas las personas, sin excepción.
            </p>
            <p className="mt-3 text-base leading-relaxed text-blue-100">
              Desde la Fundación Capítulo Unidos por los Derechos Humanos Colombia, te invitamos a celebrar este día aprendiendo a reconocer tus derechos y a respetar los de los demás. La dignidad, la igualdad, la justicia y la libertad se defienden todos los días.
            </p>
            <a href="/derechos-humanos/" className="mt-7 inline-flex min-h-12 items-center rounded-xl bg-amber-300 px-5 py-3 font-bold text-slate-950 hover:bg-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950">
              Conoce los 30 derechos humanos
            </a>
          </div>
          <img
            src="/celebracion-derechos-humanos-2026.webp"
            alt="Afiche de la Fundación: una comunidad diversa celebra el Día Internacional de los Derechos Humanos y destaca la igualdad, la libertad, la justicia, la dignidad, la protección y la inclusión."
            width={1404}
            height={1536}
            loading="lazy"
            decoding="async"
            className="mx-auto block h-auto w-full max-w-lg rounded-xl border border-amber-300/50 shadow-2xl"
          />
        </div>
      </section>

      {/* Accesos principales */}
      <section className="relative z-10 bg-gradient-to-b from-blue-50 to-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="mb-3 inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              Empieza aquí
            </span>
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              ¿Qué necesitas encontrar?
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <button
              type="button"
              onClick={() => scrollToSection('afiches')}
              className="group rounded-2xl border border-yellow-200 bg-white p-6 text-left shadow-lg transition-all hover:-translate-y-1 hover:border-yellow-400 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500"
            >
              <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-yellow-100 text-yellow-700 transition-transform group-hover:scale-105">
                <Scale className="h-7 w-7" />
              </span>
              <span className="block text-xl font-bold text-gray-900">
                Quiero conocer mis derechos
              </span>
              <span className="mt-2 block text-base leading-relaxed text-gray-600">
                Explora los 30 derechos humanos mediante nuestros afiches educativos.
              </span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('formatos')}
              className="group rounded-2xl border border-blue-200 bg-white p-6 text-left shadow-lg transition-all hover:-translate-y-1 hover:border-blue-400 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-700 transition-transform group-hover:scale-105">
                <FileText className="h-7 w-7" />
              </span>
              <span className="block text-xl font-bold text-gray-900">
                Necesito un formato jurídico
              </span>
              <span className="mt-2 block text-base leading-relaxed text-gray-600">
                Consulta los formatos disponibles para orientar tus actuaciones.
              </span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('afiliacion')}
              className="group rounded-2xl border border-green-200 bg-white p-6 text-left shadow-lg transition-all hover:-translate-y-1 hover:border-green-400 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
            >
              <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-green-100 text-green-700 transition-transform group-hover:scale-105">
                <Users className="h-7 w-7" />
              </span>
              <span className="block text-xl font-bold text-gray-900">
                Quiero participar o ser voluntario
              </span>
              <span className="mt-2 block text-base leading-relaxed text-gray-600">
                Conoce cómo unirte y participar en las actividades de la Fundación.
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Noticias - Cuarta Vigilia */}
      <section
        id="noticias"
        className="py-20 bg-gradient-to-br from-gray-900 to-black"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center px-4 py-2 bg-red-900/50 border border-red-500/30 rounded-full mb-4">
              <svg
                className="w-4 h-4 text-red-400 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                />
              </svg>
              <span className="text-red-400 text-sm font-medium">Noticias</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold text-white mb-4">
              Cuarta Vigilia
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              El poder que no duerme - Información y actualizaciones de nuestra
              fundación.
            </p>
          </div>

          {/* Imagen grande e impactante */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-yellow-500/20 mb-8">
            <img loading="lazy" decoding="async"
              src="/cuarta-vigilia-banner.jpg"
              alt="Cuarta Vigilia - El Poder Que No Duerme"
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Publicaciones de Instagram */}
          <div className="mb-8 overflow-hidden rounded-2xl border border-red-500/30 bg-gradient-to-br from-gray-900 via-red-950/60 to-black p-4 shadow-2xl sm:p-6">
            <div className="mb-5 text-center">
              <span className="mb-3 inline-flex items-center rounded-full border border-red-500/30 bg-red-900/50 px-4 py-2 text-sm font-medium text-red-400">
                Instagram
              </span>
              <h3 className="text-2xl font-bold text-white sm:text-3xl">
                Noticias en Instagram
              </h3>
              <p className="mt-2 text-sm text-gray-400 sm:text-base">
                Actualizaciones de @capitulounidosddhhcol
              </p>
            </div>
            <div className="overflow-hidden rounded-xl bg-white p-2 sm:p-4">
              <div id="instagram-widget-slot"></div>
            </div>
          </div>

          {/* Noticia: nuevos montos de inembargabilidad 2026 */}
          <article className="mb-8 overflow-hidden rounded-3xl border border-yellow-400/30 bg-gradient-to-br from-blue-950 via-slate-900 to-black shadow-2xl">
            <div className="grid items-stretch lg:grid-cols-[0.82fr_1.18fr]">
              <a
                href="/noticia-inembargabilidad-2026.jpg"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block bg-white p-4 sm:p-6"
                aria-label="Ampliar Carta Circular 0069 de 2026 de la Superintendencia Financiera de Colombia"
              >
                <img
                  loading="lazy"
                  decoding="async"
                  src="/noticia-inembargabilidad-2026.jpg"
                  alt="Carta Circular 0069 de 2026 de la Superintendencia Financiera de Colombia"
                  className="mx-auto max-h-[700px] w-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                />
                <span className="absolute bottom-7 left-1/2 -translate-x-1/2 rounded-full bg-blue-950/90 px-4 py-2 text-xs font-bold text-white shadow-lg">
                  Toca para ampliar
                </span>
              </a>

              <div className="flex flex-col justify-center p-7 sm:p-10">
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-yellow-300/40 bg-yellow-300/10 px-3 py-1 text-xs font-black uppercase tracking-wider text-yellow-200">
                    Información ciudadana
                  </span>
                  <span className="text-sm text-blue-200">15 de octubre de 2026</span>
                </div>
                <h3 className="text-2xl font-black leading-tight text-white sm:text-4xl">
                  ¿Sabías que parte de tus ahorros puede ser inembargable?
                </h3>
                <p className="mt-4 text-lg font-semibold leading-relaxed text-yellow-200">
                  Conoce cómo funciona esta protección y cuáles son los nuevos montos vigentes en Colombia.
                </p>
                <p className="mt-4 leading-relaxed text-slate-200">
                  La Superintendencia Financiera de Colombia actualizó, mediante la Carta Circular 0069 de 2026, los beneficios de inembargabilidad y de entrega directa de depósitos sin juicio de sucesión.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-blue-400/20 bg-blue-500/10 p-5">
                    <p className="text-sm font-bold uppercase tracking-wide text-blue-200">Límite de inembargabilidad</p>
                    <p className="mt-2 text-2xl font-black text-white">$58.570.564</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">Para las sumas depositadas en cuentas y depósitos de ahorro contemplados en la circular.</p>
                  </div>
                  <div className="rounded-2xl border border-yellow-400/20 bg-yellow-400/10 p-5">
                    <p className="text-sm font-bold uppercase tracking-wide text-yellow-200">Entrega sin juicio de sucesión</p>
                    <p className="mt-2 text-2xl font-black text-white">$97.617.597</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">Hasta este monto, en los productos y para los beneficiarios señalados por la norma.</p>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border-l-4 border-yellow-400 bg-white/5 p-4">
                  <p className="font-bold text-white">Vigencia: 1 de octubre de 2026 al 30 de septiembre de 2027.</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Estos beneficios tienen requisitos y excepciones. Cada situación debe analizarse según el tipo de depósito, la obligación y las circunstancias particulares.
                  </p>
                </div>

                <a
                  href="/noticia-inembargabilidad-2026.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-fit items-center rounded-full bg-yellow-400 px-6 py-3 font-black text-blue-950 transition-colors hover:bg-yellow-300"
                >
                  Conoce cómo funciona <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </div>
            </div>
          </article>

          {/* Noticia: ASOCOLCUL se une como aliado */}
          <div className="bg-gradient-to-r from-green-900/80 to-blue-900/80 backdrop-blur-sm border border-green-500/30 rounded-2xl p-6 sm:p-8 mb-8 shadow-xl">
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden shadow-lg border-2 border-white/20 flex-shrink-0 mx-auto sm:mx-0">
                <img loading="lazy" decoding="async"
                  src="/asocolcul.png"
                  alt="ASOCOLCUL"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 bg-green-600/30 text-green-300 text-xs font-bold rounded-full uppercase tracking-wide border border-green-500/30">
                    Nueva Alianza
                  </span>
                  <span className="text-gray-400 text-sm">14 de agosto de 2026</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                  ASOCOLCUL se une como aliado a la Fundación Capítulo Unidos por los Derechos Humanos Colombia
                </h3>
                <p className="text-gray-200 leading-relaxed mb-3">
                  La <strong>Colombian Cultural Association of North Texas – ASOCOLCUL</strong>, organización dedicada a preservar y promover la cultura colombiana en el extranjero, fortaleciendo los lazos entre Colombia y la comunidad latina en Estados Unidos, se une como aliado de la Fundación Capítulo Unidos por los Derechos Humanos Colombia.
                </p>
                <p className="text-gray-200 leading-relaxed mb-3">
                  Esta alianza representa un importante encuentro entre la cultura, la identidad, la solidaridad y la promoción de los derechos humanos, generando nuevos espacios de cooperación y participación entre las comunidades colombianas dentro y fuera del país.
                </p>
                <p className="text-gray-200 leading-relaxed mb-4">
                  Desde la Fundación Capítulo Unidos por los Derechos Humanos Colombia damos la bienvenida a ASOCOLCUL y agradecemos su disposición para sumar esfuerzos en la construcción de iniciativas que contribuyan al fortalecimiento de los valores culturales, la integración comunitaria y la defensa y promoción de los derechos humanos.
                </p>
                <div className="flex items-center gap-2 text-green-300 font-bold text-lg">
                  <span>🤝</span>
                  <span>¡Bienvenidos a esta alianza! Juntos seguimos construyendo puentes entre Colombia y el mundo.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Nota de solidaridad */}
          <div className="bg-gradient-to-r from-blue-900/80 to-red-900/80 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6 sm:p-8 mb-8 shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">🇨🇴</span>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Solidaridad con Colombia
              </h3>
            </div>
            <p className="text-gray-200 leading-relaxed mb-4">
              El 12 de agosto, en medio de la emergencia ocasionada por el terremoto en Colombia, recibimos ayudas provenientes de El Salvador, un gesto que nos llena de gratitud y esperanza.
            </p>
            <p className="text-gray-200 leading-relaxed mb-4">
              Desde la Fundación Capítulo Unidos por los Derechos Humanos Colombia, agradecemos profundamente al Presidente Nayib Bukele y al pueblo salvadoreño por su solidaridad y apoyo a las familias afectadas.
            </p>
            <div className="flex items-center gap-2 text-yellow-300 font-bold text-lg">
              <span>🇸🇻</span>
              <span>🤝</span>
              <span>🇨🇴</span>
              <span>La solidaridad no conoce fronteras. ¡Gracias, El Salvador!</span>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              <span className="px-3 py-1 bg-white/10 rounded-full text-sm text-gray-300">#Colombia</span>
              <span className="px-3 py-1 bg-white/10 rounded-full text-sm text-gray-300">#ElSalvador</span>
              <span className="px-3 py-1 bg-white/10 rounded-full text-sm text-gray-300">#Solidaridad</span>
              <span className="px-3 py-1 bg-white/10 rounded-full text-sm text-gray-300">#Terremoto</span>
              <span className="px-3 py-1 bg-white/10 rounded-full text-sm text-gray-300">#AyudaHumanitaria</span>
              <span className="px-3 py-1 bg-white/10 rounded-full text-sm text-gray-300">#DerechosHumanos</span>
            </div>
          </div>

          {/* Video de actividad de voluntarios */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-blue-500/20 mb-8">
            <video
              controls
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-auto max-h-[600px] object-cover"
            >
              <source src="/voluntarios-donaciones.mp4" type="video/mp4" />
              Tu navegador no soporta videos HTML5.
            </video>
          </div>

          <Card className="border-0 shadow-xl overflow-hidden bg-gray-800/50 backdrop-blur">
            <CardContent className="p-6 sm:p-8">
              <p className="text-gray-300 mb-6 text-lg leading-relaxed">
                Mantente informado sobre nuestras actividades, eventos y logros
                en defensa de los derechos humanos. La Cuarta Vigilia representa
                nuestro compromiso inquebrantable con la justicia y la verdad.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://www.instagram.com/capitulounidosddhhcol/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 text-black font-bold w-full sm:w-auto">
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                    Ver en Instagram
                  </Button>
                </a>
                <a
                  href="https://www.tiktok.com/@capitulounidosddhhcol"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="outline"
                    className="border-gray-600 text-white hover:bg-gray-700 w-full sm:w-auto"
                  >
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.57-4.96 2.03-1.83 5.21-2.31 7.73-1.13.01 1.73.01 3.47.01 5.2-.71-.32-1.53-.51-2.36-.42-.78.09-1.51.47-2.02 1.07-.92 1.07-.97 2.88-.1 3.99.53.67 1.36 1.08 2.24 1.13.91.05 1.82-.22 2.52-.76.88-.69 1.39-1.75 1.4-2.84.02-2.37.01-4.74.02-7.11-1.76.01-3.52 0-5.28.02-.02-1.35.01-2.7.04-4.05z" />
                    </svg>
                    Ver en TikTok
                  </Button>
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
      {/* About Section */}
      <section id="nosotros" className="py-20 bg-white scroll-animate opacity-0 translate-y-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-yellow-100 rounded-full mb-6">
                <img loading="lazy" decoding="async" src="/logo-uhr.png" alt="" className="w-5 h-5 mr-2" />
                <span className="text-yellow-700 text-sm font-medium">
                  Sobre Nosotros
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Capítulo Colombia de
                <br />
                <span className="text-yellow-600">
                  Unidos por los Derechos Humanos
                </span>
              </h2>

              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                La Fundación capítulo Unidos por los Derechos Humanos Colombia,
                y su movimiento "Unidos haremos de Colombia y el mundo un mejor
                lugar para vivir", se consolidan como un eje de articulación
                ciudadana para la protección de la dignidad humana.
              </p>

              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                A través de una red de apoyo estratégica, que integra
                organizaciones aliadas y mecanismos de veeduría en diversos
                ámbitos, garantizamos una presencia efectiva en la defensa y
                educación de los Derechos Humanos.
              </p>

              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Nuestra labor trasciende la teoría: somos una plataforma de
                incidencia real que, mediante la cooperación técnica y el
                empoderamiento social, trabaja para que las garantías
                fundamentales sean el pilar de la convivencia en nuestro
                territorio y un referente de transformación global.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Scale className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Derechos Fundamentales
                    </h4>
                    <p className="text-gray-600 text-sm">
                      Educación sobre derechos universales
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-5 h-5 text-yellow-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Materiales Educativos
                    </h4>
                    <p className="text-gray-600 text-sm">
                      Recursos oficiales de Human Rights
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img loading="lazy" decoding="async"
                src="/educacion-image.jpg"
                alt="Educación en Derechos Humanos"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-yellow-500 to-yellow-600 text-white p-6 rounded-xl shadow-lg animate-fade-in-scale delay-500">
                <div className="text-3xl font-bold text-white animate-countUp">100%</div>
                <div className="text-yellow-100">Capítulo Autorizado</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Consejo Territorial de Paz Section */}
      <section
        id="consejo-paz"
        className="py-16 bg-gradient-to-br from-sky-400 via-sky-500 to-blue-500 scroll-animate opacity-0 translate-y-10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center px-4 py-2 bg-white/20 rounded-full mb-6">
                <Scale className="w-4 h-4 text-white mr-2" />
                <span className="text-white text-sm font-medium">
                  Membresía Oficial
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Consejo Territorial de Paz, Reconciliación y Convivencia
              </h2>
              <p className="text-xl text-sky-100 mb-4">Santiago de Cali</p>
              <p className="text-sky-50 text-lg mb-4 leading-relaxed">
                Hacemos parte del Consejo Territorial de Paz, Reconciliación y
                Convivencia de Santiago de Cali
                <span className="font-bold text-white">
                  {' '}
                  en representación de la Fundación Árbol Fuente de Vida
                </span>
                , trabajando conjuntamente por la construcción de paz, la
                reconciliación y la convivencia ciudadana en nuestra ciudad.
              </p>
              <div className="flex flex-wrap gap-3">
                <div className="inline-flex items-center px-4 py-2 bg-white/20 rounded-full">
                  <Heart className="w-4 h-4 text-white mr-2" />
                  <span className="text-white text-sm">
                    Construcción de Paz
                  </span>
                </div>
                <div className="inline-flex items-center px-4 py-2 bg-white/20 rounded-full">
                  <Users className="w-4 h-4 text-white mr-2" />
                  <span className="text-white text-sm">Reconciliación</span>
                </div>
                <div className="inline-flex items-center px-4 py-2 bg-white/20 rounded-full">
                  <Scale className="w-4 h-4 text-white mr-2" />
                  <span className="text-white text-sm">Convivencia</span>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="relative">
                <div className="w-64 h-64 md:w-80 md:h-80 bg-white rounded-full p-4 shadow-2xl flex items-center justify-center">
                  <img loading="lazy" decoding="async"
                    src="/escudo-consejo-paz-cali.jpg"
                    alt="Escudo Consejo Territorial de Paz, Reconciliación y Convivencia de Santiago de Cali"
                    className="w-full h-full object-contain rounded-full"
                  />
                </div>
                <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-white px-6 py-2 rounded-full shadow-lg">
                  <span className="text-sky-600 font-bold text-sm">
                    Miembro Oficial
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Official Logo Section */}
      <section className="py-16 bg-gradient-to-br from-yellow-600 via-yellow-500 to-yellow-400 scroll-animate opacity-0 translate-y-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-block mb-6">
              <img loading="lazy" decoding="async"
                src="/logo-uhr.png"
                alt="United for Human Rights - Logo Oficial"
                className="w-48 h-48 md:w-64 md:h-64 object-contain drop-shadow-2xl"
              />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Unidos por los Derechos Humanos
            </h2>
            <p className="text-xl text-yellow-100 mb-2">
              <span className="font-semibold">Organización Internacional</span>{' '}
              con sede en Estados Unidos
            </p>
            <p className="text-lg text-yellow-50 max-w-3xl mx-auto">
              Capítulo Colombia autorizado oficialmente. Utilizamos los logos,
              colores y materiales educativos oficiales de la sede principal.
            </p>
            <div className="mt-6 inline-flex items-center px-6 py-3 bg-white/20 backdrop-blur rounded-full">
              <Globe className="w-5 h-5 text-white mr-2" />
              <span className="text-white font-medium">
                www.humanrights.com
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-white/10 backdrop-blur border-white/20">
              <CardHeader>
                <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <Heart className="w-7 h-7 text-white" />
                </div>
                <CardTitle className="text-2xl text-white">
                  Nuestra Misión
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-blue-100 leading-relaxed">
                  Educar y empoderar a las comunidades colombianas sobre sus
                  derechos humanos fundamentales, utilizando los recursos
                  oficiales de la organización internacional Unidos por los
                  Derechos Humanos, para construir una sociedad más justa,
                  equitativa y consciente de sus libertades.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur border-white/20">
              <CardHeader>
                <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <Globe className="w-7 h-7 text-white" />
                </div>
                <CardTitle className="text-2xl text-white">
                  Nuestra Visión
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-blue-100 leading-relaxed">
                  Ser el referente principal en educación de derechos humanos en
                  Colombia, alcanzando todas las regiones del país con
                  materiales educativos de calidad, formando una ciudadanía
                  informada que defienda activamente los derechos humanos para
                  todos.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Alianzas Section */}
      <section id="alianzas" className="relative overflow-hidden bg-slate-50 py-20 scroll-animate opacity-0 translate-y-10">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-900" />
        <div className="pointer-events-none absolute -right-24 top-12 h-72 w-72 rounded-full bg-yellow-400/10 blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative text-center mb-12 text-white">
            <div className="inline-flex items-center rounded-full border border-yellow-300/40 bg-yellow-300/10 px-4 py-2 mb-5">
              <Handshake className="w-4 h-4 text-yellow-300 mr-2" />
              <span className="text-yellow-100 text-sm font-bold tracking-wide">
                UNA RED QUE TRANSFORMA
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black mb-5">
              Unidos llegamos más lejos
            </h2>
            <p className="text-blue-100 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed">
              Organizaciones que convierten la cooperación en acciones reales
              por la dignidad humana, la paz y el bienestar de las comunidades.
            </p>

            <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-5">
              <div className="rounded-2xl border border-white/20 bg-blue-950/90 p-5 shadow-xl backdrop-blur-sm">
                <div className="text-3xl font-black text-yellow-300">10</div>
                <div className="mt-1 text-sm font-semibold text-blue-100">Organizaciones aliadas</div>
              </div>
              <div className="rounded-2xl border border-white/20 bg-blue-950/90 p-5 shadow-xl backdrop-blur-sm">
                <Globe className="mx-auto h-8 w-8 text-yellow-300" />
                <div className="mt-1 text-sm font-semibold text-blue-100">Alcance nacional e internacional</div>
              </div>
              <div className="rounded-2xl border border-white/20 bg-blue-950/90 p-5 shadow-xl backdrop-blur-sm">
                <Heart className="mx-auto h-8 w-8 text-yellow-300" />
                <div className="mt-1 text-sm font-semibold text-blue-100">Una misión compartida</div>
              </div>
            </div>
          </div>

          <div className="mb-14 overflow-hidden rounded-3xl bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-900 shadow-2xl">
            <div className="grid items-center lg:grid-cols-[1.15fr_0.85fr]">
              <div className="relative bg-black">
                <video
                  controls
                  playsInline
                  preload="auto"
                  onPlay={(event) => {
                    document.querySelectorAll('video').forEach((video) => {
                      if (video !== event.currentTarget) video.pause()
                    })
                  }}
                  poster="/alianza-arbol-fuente-vida-poster.jpg"
                  className="aspect-video h-full w-full object-cover"
                  aria-label="Video de la alianza entre la Fundación Capítulo Unidos por los Derechos Humanos Colombia y la ONG Árbol Fuente de Vida"
                >
                  <source src="/alianza-organizaciones-aliadas-v3.mp4" type="video/mp4" />
                  Su navegador no permite reproducir este video.
                </video>
              </div>

              <div className="p-7 text-white sm:p-10 lg:p-12">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-yellow-300/40 bg-yellow-300/10 px-4 py-2 text-sm font-bold text-yellow-200">
                  <Users className="h-4 w-4" />
                  Juntos multiplicamos el impacto
                </div>
                <h3 className="text-2xl font-black leading-tight sm:text-3xl">
                  Alianzas que transforman comunidades
                </h3>
                <p className="mt-5 leading-relaxed text-blue-100">
                  La Fundación Capítulo Unidos por los Derechos Humanos Colombia
                  reconoce y agradece a todas las organizaciones aliadas que,
                  desde sus distintos campos de acción, suman conocimiento,
                  experiencia y vocación de servicio para promover los derechos
                  humanos, la participación ciudadana, la paz y el bienestar de
                  las comunidades.
                </p>
                <p className="mt-4 border-l-4 border-yellow-400 pl-4 font-semibold leading-relaxed text-yellow-100">
                  Cada alianza fortalece nuestra misión y amplía las
                  oportunidades de educar, acompañar y transformar vidas.
                </p>
              </div>
            </div>
          </div>

          <div className="mb-8 flex items-end justify-between gap-5">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">Nuestra red</p>
              <h3 className="mt-2 text-3xl font-black text-slate-900">Conoce a quienes caminan con nosotros</h3>
            </div>
            <Sparkles className="hidden h-9 w-9 text-yellow-500 sm:block" />
          </div>

          <div className="allies-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* ONG ARBOL FUENTE DE VIDA */}
            <Card className="hover:shadow-xl transition-all duration-300 border-0 shadow-md card-hover">
              <CardContent className="p-8 text-center">
                <div className="w-32 h-32 mx-auto mb-6 bg-white rounded-full shadow-lg flex items-center justify-center overflow-hidden">
                  <img loading="lazy" decoding="async"
                    src="/logo-arbol-fuente-vida.png"
                    alt="ONG ARBOL FUENTE DE VIDA"
                    className="w-28 h-28 object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  ONG ARBOL FUENTE DE VIDA
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Fortalecer el tejido social generando confianza y bienestar de
                  todos los sectores de la sociedad, ofreciendo servicios con
                  altos estándares de calidad para el desarrollo social y
                  económico comunitario.
                </p>
                <a
                  href="https://ongfuentevidaddhhihrc.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3 py-1.5 bg-green-600 text-white text-sm rounded-full hover:bg-green-700 transition-colors"
                >
                  <Globe className="w-4 h-4 mr-1" />
                  Sitio Web
                </a>
              </CardContent>
            </Card>

            {/* NGO CAPEHALCONES / Fundación Hawks */}
            <Card className="hover:shadow-xl transition-all duration-300 border-0 shadow-md card-hover">
              <CardContent className="p-8 text-center">
                <div className="w-32 h-32 mx-auto mb-6 bg-white rounded-full shadow-lg flex items-center justify-center overflow-hidden">
                  <img loading="lazy" decoding="async"
                    src="/logo-hawks.jpg"
                    alt="NGO CAPEHALCONES"
                    className="w-28 h-28 object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  NGO CAPEHALCONES
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Organización no gubernamental dedicada a la protección y
                  promoción de los derechos humanos, trabajando por la justicia
                  social y el bienestar de las comunidades vulnerables.
                </p>
                <a
                  href="https://www.facebook.com/people/Ngo-Capehalcones/pfbid026Q9rnsE9Vy3WbFuWsbE9XKFr82u69LJmNYnF7KgALACv4GJfvob7PyC7abXWomjNl/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3 py-1.5 bg-blue-600 text-white text-sm rounded-full hover:bg-blue-700 transition-colors"
                >
                  <svg
                    className="w-4 h-4 mr-1"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  Facebook
                </a>
              </CardContent>
            </Card>

            {/* Veeduría Ciudadana de la Nación Cali */}
            <Card className="hover:shadow-xl transition-all duration-300 border-0 shadow-md card-hover">
              <CardContent className="p-8 text-center">
                <div className="w-32 h-32 mx-auto mb-6 bg-white rounded-full shadow-lg flex items-center justify-center overflow-hidden">
                  <img loading="lazy" decoding="async"
                    src="/logo-veeduria-nacion.jpg"
                    alt="Veeduría Ciudadana de la Nación Cali"
                    className="w-28 h-28 object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Veeduría Ciudadana de la Nación Cali
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Veeduría ciudadana facultada por la Ley 850 de 2003 para el
                  control social, vigilancia y seguimiento de la gestión
                  pública, promoviendo la transparencia y el buen uso de los
                  recursos públicos.
                </p>
                <a
                  href="https://www.facebook.com/Veeduriacali/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3 py-1.5 bg-blue-600 text-white text-sm rounded-full hover:bg-blue-700 transition-colors"
                >
                  <svg
                    className="w-4 h-4 mr-1"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  Facebook
                </a>
              </CardContent>
            </Card>

            {/* SACCOL */}
            <Card className="hover:shadow-xl transition-all duration-300 border-0 shadow-md card-hover">
              <CardContent className="p-8 text-center">
                <div className="w-32 h-32 mx-auto mb-6 bg-white rounded-full shadow-lg flex items-center justify-center overflow-hidden">
                  <img loading="lazy" decoding="async"
                    src="/logo-saccol.png"
                    alt="SACCOL"
                    className="w-28 h-28 object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">SACCOL</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Sindicato de Acción Comunal de Colombia - Organización que
                  promueve el fortalecimiento de las organizaciones comunales y
                  la participación ciudadana en la construcción de tejido
                  social.
                </p>
                <div className="flex justify-center gap-3">
                  <a
                    href="https://www.instagram.com/saccolguacari/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-3 py-1.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm rounded-full hover:opacity-90 transition-opacity"
                  >
                    <svg
                      className="w-4 h-4 mr-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                    Instagram
                  </a>
                  <a
                    href="https://www.facebook.com/SACCOLGuacariOficial/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-3 py-1.5 bg-blue-600 text-white text-sm rounded-full hover:bg-blue-700 transition-colors"
                  >
                    <svg
                      className="w-4 h-4 mr-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    Facebook
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* ASOJEM */}
            <Card className="hover:shadow-xl transition-all duration-300 border-0 shadow-md card-hover">
              <CardContent className="p-8 text-center">
                <div className="w-32 h-32 mx-auto mb-6 bg-white rounded-full shadow-lg flex items-center justify-center overflow-hidden">
                  <img
                    loading="lazy"
                    decoding="async"
                    src="/logo-asojem.png"
                    alt="Logo de ASOJEM"
                    className="w-28 h-28 object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">ASOJEM</h3>
                <p className="text-gray-600 text-sm mb-4">
                  La Asociación de Jóvenes en Marcha forma líderes juveniles en
                  Santiago de Cali e impulsa iniciativas comunitarias de construcción
                  de paz, cuidado del medio ambiente y bienestar animal.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <a
                    href="https://asojem.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-3 py-1.5 bg-green-600 text-white text-sm rounded-full hover:bg-green-700 transition-colors"
                  >
                    <Globe className="w-4 h-4 mr-1" />
                    Sitio Web
                  </a>
                  <a
                    href="https://www.instagram.com/asojemoficial/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-3 py-1.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm rounded-full hover:opacity-90 transition-opacity"
                  >
                    <svg
                      className="w-4 h-4 mr-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                    Instagram
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* Fundación El Camino de la Felicidad */}
            <Card className="hover:shadow-xl transition-all duration-300 border-0 shadow-md card-hover">
              <CardContent className="p-8 text-center">
                <div className="w-32 h-32 mx-auto mb-6 bg-white rounded-full shadow-lg flex items-center justify-center overflow-hidden">
                  <img loading="lazy" decoding="async"
                    src="/logo-camino-felicidad.jpg"
                    alt="Fundación El Camino de la Felicidad"
                    className="w-28 h-28 object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Fundación El Camino de la Felicidad
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Revertir la decadencia moral de la sociedad al restaurar la
                  confianza y honestidad a través de la distribución amplia del
                  libro "El Camino a la Felicidad", una guía basada en el
                  sentido común para vivir mejor.
                </p>
                <a
                  href="https://www.elcaminoalafelicidad.mx/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3 py-1.5 bg-green-600 text-white text-sm rounded-full hover:bg-green-700 transition-colors"
                >
                  <Globe className="w-4 h-4 mr-1" />
                  Sitio Web
                </a>
              </CardContent>
            </Card>

            {/* Fundación por un Mundo Libre de Drogas */}
            <Card className="hover:shadow-xl transition-all duration-300 border-0 shadow-md card-hover">
              <CardContent className="p-8 text-center">
                <div className="w-32 h-32 mx-auto mb-6 bg-white rounded-full shadow-lg flex items-center justify-center overflow-hidden">
                  <img loading="lazy" decoding="async"
                    src="/logo-drug-free-world.jpg"
                    alt="Fundación por un Mundo Libre de Drogas"
                    className="w-28 h-28 object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Fundación por un Mundo Libre de Drogas
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Proporcionar información basada en hechos acerca de las drogas
                  para que las personas puedan tomar decisiones informadas y
                  vivir una vida libre de drogas, mediante educación y
                  prevención efectiva.
                </p>
                <div className="flex justify-center gap-2 flex-wrap">
                  <a
                    href="https://www.vidasindrogas.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-3 py-1.5 bg-blue-600 text-white text-sm rounded-full hover:bg-blue-700 transition-colors"
                  >
                    <Globe className="w-4 h-4 mr-1" />
                    Sitio Web
                  </a>
                  <a
                    href="https://facebook.com/DrugFreeWorldInt"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-3 py-1.5 bg-blue-800 text-white text-sm rounded-full hover:bg-blue-900 transition-colors"
                  >
                    <svg
                      className="w-4 h-4 mr-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    Facebook
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* CEPDIPO */}
            <Card className="hover:shadow-xl transition-all duration-300 border-0 shadow-md card-hover">
              <CardContent className="p-8 text-center">
                <div className="w-32 h-32 mx-auto mb-6 bg-white rounded-full shadow-lg flex items-center justify-center overflow-hidden">
                  <img loading="lazy" decoding="async"
                    src="/logo-cepdipo.jpg"
                    alt="CEPDIPO"
                    className="w-28 h-28 object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  CEPDIPO
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Centro de Pensamiento y Diálogo Político - Promover el avance
                  en estudios e investigaciones para contribuir a la
                  construcción de una sociedad fundamentada en valores de
                  democracia, justicia social e igualdad.
                </p>
                <a
                  href="https://www.cepdipo-co.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3 py-1.5 bg-amber-600 text-white text-sm rounded-full hover:bg-amber-700 transition-colors"
                >
                  <Globe className="w-4 h-4 mr-1" />
                  Sitio Web
                </a>
              </CardContent>
            </Card>

            {/* MEVICO - Memoria Viva Colombia */}
            <Card className="hover:shadow-xl transition-all duration-300 border-0 shadow-md card-hover">
              <CardContent className="p-8 text-center">
                <div className="w-32 h-32 mx-auto mb-6 bg-white rounded-full shadow-lg flex items-center justify-center overflow-hidden">
                  <img loading="lazy" decoding="async"
                    src="/logo-memoria-viva-colombia.jpg"
                    alt="MEVICO - Memoria Viva Colombia"
                    className="w-28 h-28 object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">MEVICO</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Memoria Viva Colombia - Visibilizar las víctimas y realizar
                  ejercicios de memoria como acción para la no repetición de
                  hechos que marcaron a la población, preservando la memoria
                  histórica del país.
                </p>
                <div className="flex justify-center gap-3">
                  <a
                    href="https://www.facebook.com/memoriavivacolombia/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-3 py-1.5 bg-blue-600 text-white text-sm rounded-full hover:bg-blue-700 transition-colors"
                  >
                    <svg
                      className="w-4 h-4 mr-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    Facebook
                  </a>
                  <a
                    href="https://www.instagram.com/memoriavivacolombia/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-3 py-1.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm rounded-full hover:opacity-90 transition-opacity"
                  >
                    <svg
                      className="w-4 h-4 mr-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                    Instagram
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* ASOCOLCUL - Colombian Cultural Association of North Texas */}
            <Card className="hover:shadow-xl transition-all duration-300 border-0 shadow-md card-hover">
              <CardContent className="p-8 text-center">
                <div className="w-32 h-32 mx-auto mb-6 bg-white rounded-full shadow-lg flex items-center justify-center overflow-hidden">
                  <img loading="lazy" decoding="async"
                    src="/asocolcul.png"
                    alt="ASOCOLCUL"
                    className="w-28 h-28 object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  ASOCOLCUL
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Colombian Cultural Association of North Texas - Organización
                  dedicada a preservar y promover la cultura colombiana en el
                  extranjero, fortaleciendo los lazos entre Colombia y la
                  comunidad latina en Estados Unidos.
                </p>
                <div className="flex justify-center gap-3">
                  <a
                    href="https://www.facebook.com/share/1MfUoz5rLC/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-3 py-1.5 bg-blue-600 text-white text-sm rounded-full hover:bg-blue-700 transition-colors"
                  >
                    <svg
                      className="w-4 h-4 mr-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    Facebook
                  </a>
                  <a
                    href="https://www.instagram.com/asocolcul?igsh=MXBnajNtMXVteW15NA=="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-3 py-1.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm rounded-full hover:opacity-90 transition-opacity"
                  >
                    <svg
                      className="w-4 h-4 mr-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                    Instagram
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* SINTRAJUSPAZ */}
            <Card className="hover:shadow-xl transition-all duration-300 border-0 shadow-md card-hover">
              <CardContent className="p-8 text-center">
                <div className="w-32 h-32 mx-auto mb-6 bg-white rounded-full shadow-lg flex items-center justify-center overflow-hidden">
                  <img loading="lazy" decoding="async"
                    src="/logo-sintrajuspaz.jpg"
                    alt="SINTRAJUSPAZ"
                    className="w-28 h-28 object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  SINTRAJUSPAZ
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Sindicato de Trabajadores de la Justicia y la Paz - Promover y
                  defender la paz como derecho fundamental, así como los
                  derechos humanos y laborales de todas las trabajadoras y
                  trabajadores.
                </p>
                <div className="flex justify-center gap-3">
                  <a
                    href="https://linktr.ee/Sintrajuspaaz?utm_source=linktree_profile_share&ltsid=dade4ee8-faea-4199-9e85-7e2352889fab"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-3 py-1.5 bg-green-600 text-white text-sm rounded-full hover:bg-green-700 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 mr-1" />
                    Linktree
                  </a>
                  <a
                    href="https://www.instagram.com/sintrajuspaz/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-3 py-1.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm rounded-full hover:opacity-90 transition-opacity"
                  >
                    <svg
                      className="w-4 h-4 mr-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                    Instagram
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-14 overflow-hidden rounded-3xl bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-900 shadow-2xl">
            <div className="grid gap-8 p-8 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:p-12">
              <div className="text-white">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-yellow-300 px-4 py-2 text-sm font-black text-blue-950">
                  <Handshake className="h-4 w-4" />
                  Nuevas alianzas
                </div>
                <h3 className="text-3xl font-black sm:text-4xl">¿Tu organización quiere sumar su impacto?</h3>
                <p className="mt-4 max-w-3xl text-lg leading-relaxed text-blue-100">
                  Construyamos iniciativas conjuntas, compartamos capacidades y ampliemos el alcance de acciones que protegen los derechos humanos.
                </p>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-blue-100">
                  <span className="flex items-center gap-2"><BadgeCheck className="h-5 w-5 text-yellow-300" /> Proyectos colaborativos</span>
                  <span className="flex items-center gap-2"><BadgeCheck className="h-5 w-5 text-yellow-300" /> Visibilidad institucional</span>
                  <span className="flex items-center gap-2"><BadgeCheck className="h-5 w-5 text-yellow-300" /> Impacto comunitario</span>
                </div>
                <p className="mt-5 text-sm text-blue-200">
                  La vinculación se conversa de manera privada y cada organización se publica únicamente con su autorización.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Button
                  onClick={() => scrollToSection('formatos')}
                  className="h-auto rounded-full bg-yellow-400 px-7 py-4 font-black text-blue-950 shadow-lg hover:bg-yellow-300"
                >
                  Solicitar una alianza <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <a
                  href="https://wa.me/573016733819?text=Hola%2C%20quiero%20conocer%20c%C3%B3mo%20establecer%20una%20alianza%20con%20la%20Fundaci%C3%B3n."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-4 font-bold text-white transition-colors hover:bg-white/10"
                >
                  <MessageCircle className="mr-2 h-5 w-5" /> Hablar con la Fundación
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Videos Section */}
      <section id="videos" className="py-20 bg-white scroll-animate opacity-0 translate-y-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-red-100 rounded-full mb-4">
              <Video className="w-4 h-4 text-red-600 mr-2" />
              <span className="text-red-700 text-sm font-medium">
                Videos Educativos
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Videos sobre Derechos Humanos
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Contenido audiovisual oficial de Unidos por los Derechos Humanos
              en español
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Los 30 Derechos Humanos',
                description:
                  'Video completo con los 30 derechos humanos en español latino',
                videoId: 'Lp6wEaivQVY',
              },
              {
                title: 'Derecho #1: Nacemos Libres e Iguales',
                description:
                  'Todos los seres humanos nacen libres e iguales en dignidad y derechos',
                videoId: 'XzhRRe3KPug',
              },
              {
                title: 'Derecho #2: No Discriminar',
                description:
                  'Todos tienen los mismos derechos sin distinción de ningún tipo',
                videoId: 'n0WfKHaNfA0',
              },
              {
                title: 'Derecho #3: Derecho a la Vida',
                description:
                  'Todo individuo tiene derecho a la vida, la libertad y la seguridad',
                videoId: 'fRpLhYBWubM',
              },
              {
                title: 'Derecho #4: Ninguna Esclavitud',
                description:
                  'Nadie estará sometido a esclavitud ni a servidumbre',
                videoId: '4-a4sEZ1fK0',
              },
              {
                title: 'Derecho #5: Ninguna Tortura',
                description:
                  'Nadie será sometido a torturas ni a penas o tratos crueles',
                videoId: '_8YfmW6Jv4U',
              },
            ].map((video, index) => (
              <Card
                key={index}
                className="overflow-hidden hover:shadow-xl transition-shadow border-0 shadow-md"
              >
                <div className="aspect-video bg-gray-100">
                  <iframe loading="lazy"
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${video.videoId}`}
                    title={video.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  ></iframe>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {video.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{video.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>


      {/* Descargas Section */}
      <section
        id="descargas"
        className="scroll-mt-24 py-20 bg-gradient-to-br from-blue-50 to-indigo-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-indigo-100 rounded-full mb-4">
              <Download className="w-4 h-4 text-indigo-600 mr-2" />
              <span className="text-indigo-700 text-sm font-medium">
                Materiales Descargables
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Descargas
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Materiales educativos y recursos para ejercer tus derechos.
            </p>
          </div>

          <article id="ley-2252-parqueo" aria-labelledby="titulo-ley-2252" className="mb-12 scroll-mt-28 overflow-hidden rounded-3xl border border-indigo-100 bg-white shadow-lg">
            <div className="bg-gradient-to-br from-slate-950 to-blue-900 p-5 text-white sm:p-8">
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-amber-200">Guía ciudadana · Ley 2252 de 2022</p>
              <h3 id="titulo-ley-2252" className="text-2xl font-bold sm:text-3xl">¿Me pueden poner un comparendo por parquear aquí?</h3>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-blue-100">No basta con mirar si hay un letrero: primero identifica si el lugar ya está prohibido por el Código de Tránsito o si la restricción depende de una decisión de la autoridad. Esta ley modificó el artículo 112 y trata de reglas de señalización para el estacionamiento, no de todas las infracciones de tránsito.</p>
              <a href="/ley-2252-de-2022.pdf" download className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-amber-300 px-4 py-3 font-bold text-slate-950 hover:bg-amber-200 focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-white">
                <Download className="h-5 w-5" aria-hidden="true" /> Descargar la Ley 2252 (PDF)
              </a>
            </div>
            <div className="p-5 text-slate-800 sm:p-8">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-4">
                  <h4 className="mb-2 font-bold text-indigo-950">1. ¿La prohibición depende de una señal?</h4>
                  <p className="leading-relaxed">La autoridad competente debe decidir la restricción y señalizarla y demarcarla en el lugar. La señalización debe indicar los días y horas en que aplica, salvo que la prohibición sea permanente por razones de seguridad debidamente justificadas.</p>
                </div>
                <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
                  <h4 className="mb-2 font-bold text-emerald-950">2. ¿Cuándo no procede por esa restricción?</h4>
                  <p className="leading-relaxed">Si estacionaste en un tramo donde la prohibición depende de señalización y esta no existía en el lugar, el artículo 112 prevé que el comparendo por esa causa carece de validez, fuera de los supuestos del artículo 76. Si el aviso dice «lunes a viernes, de 7 a 9 a. m.», esa restricción no opera el domingo.</p>
                </div>
                <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4">
                  <h4 className="mb-2 font-bold text-amber-950">3. ¿Cuándo sí puede haber comparendo sin letrero?</h4>
                  <p className="leading-relaxed">Algunas prohibiciones ya están expresas en el artículo 76. Por ejemplo, parquear sobre un andén, en una ciclorruta, en doble fila o frente a la entrada de un garaje. Ojo: el numeral 3 del mismo artículo sí exige indicación expresa de la restricción en vías principales y colectoras.</p>
                </div>
              </div>
              <div className="mt-5 rounded-2xl border border-slate-200 p-4">
                <h4 className="mb-2 font-bold text-slate-950">Si ya te hicieron un comparendo</h4>
                <p className="leading-relaxed">El comparendo es una orden de citación, no una multa definitiva. Guarda fotos del sitio y de la señalización, revisa el lugar, el día, la hora y la infracción anotada, y consulta cuanto antes con el organismo de tránsito cómo comparecer y aportar tus pruebas. Si la prohibición depende de una decisión local, puedes pedir que te identifiquen la decisión y la señalización aplicable. No ignores la citación.</p>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-700">Información educativa; cada caso depende de los hechos, las pruebas y la norma aplicable. Fuentes: <a href="https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=189826" className="font-semibold text-blue-800 underline">Ley 2252 de 2022</a> y <a href="https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=5557" className="font-semibold text-blue-800 underline">Ley 769 de 2002, artículos 2, 76, 112 y 136</a>.</p>
            </div>
          </article>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Manual de Derechos Humanos',
                description:
                  'Guía completa sobre los 30 derechos humanos en español',
                type: 'PDF',
                size: '3.4 MB',
                color: 'bg-red-500',
                url: '/manual-derechos-humanos.pdf',
              },
              {
                title: 'Cartilla de Derechos del Niño',
                description:
                  'Material educativo sobre derechos de niños, niñas y adolescentes',
                type: 'PDF',
                size: '1.8 MB',
                color: 'bg-blue-500',
                url: '/cartilla-derechos-nino.pdf',
              },
              {
                title: 'Manual de Participación Ciudadana',
                description:
                  'Guía completa para la participación ciudadana y veeduría',
                type: 'PDF',
                size: '13.1 MB',
                color: 'bg-teal-500',
                url: '/manual-participacion-ciudadana.pdf',
              },
              {
                title: 'Guía Defensa Embargos Ilegales',
                description:
                  'Guía práctica para la defensa contra embargos ilegales',
                type: 'PDF',
                size: '73 KB',
                color: 'bg-amber-600',
                url: '/guia-defensa-embargos-ilegales.pdf',
              },
              {
                title: 'Sentencia 131 Marzo 2026',
                description:
                  'Sentencia de la Corte Constitucional sobre derechos fundamentales',
                type: 'PDF',
                size: '3.4 MB',
                color: 'bg-indigo-600',
                url: '/sentencia-131-marzo-2026.pdf',
              },
              {
                title: 'Manual de Veedurías',
                description:
                  'Guía sobre el ejercicio de veeduría ciudadana, control social y derechos humanos',
                type: 'PDF',
                size: '13.7 MB',
                color: 'bg-purple-600',
                url: '/descargar-manual-veedurias',
              },
            ].map((item, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow border-0 shadow-md"
              >
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div
                      className={`w-12 h-12 ${item.color} rounded-lg flex items-center justify-center flex-shrink-0`}
                    >
                      <FileText className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 mb-1">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-3">
                        {item.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">
                          {item.type} • {item.size}
                        </span>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={async (event) => {
                            if (item.title !== 'Manual de Veedurías') return;

                            event.preventDefault();

                            const clave = window.prompt(
                              'Ingrese la clave para descargar el Manual de Veedurías:',
                            );

                            if (clave === null) return;

                            try {
                              const response = await fetch('/descargar-manual-veedurias', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ clave }),
                              });

                              if (response.status === 401) {
                                window.alert('Clave incorrecta.');
                                return;
                              }

                              if (!response.ok) {
                                throw new Error('No fue posible descargar el manual.');
                              }

                              const archivo = await response.blob();
                              const descargaUrl = URL.createObjectURL(archivo);
                              const enlace = document.createElement('a');
                              enlace.href = descargaUrl;
                              enlace.download = 'manual-veedurias.pdf';
                              document.body.appendChild(enlace);
                              enlace.click();
                              enlace.remove();
                              window.setTimeout(() => URL.revokeObjectURL(descargaUrl), 1000);
                            } catch {
                              window.alert(
                                'No fue posible descargar el manual. Inténtelo nuevamente.',
                              );
                            }
                          }}
                        >
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-blue-600 border-blue-600 hover:bg-blue-50"
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Descargar
                          </Button>
                        </a>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Afiches Section */}
      <section
        id="afiches"
        className="poster-gallery scroll-mt-24 py-14 sm:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-7 max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-amber-200">Afiches educativos</p>
            <h2 className="poster-heading mb-4 text-2xl font-bold sm:text-4xl" id="poster-gallery-heading">
              Afiches de Derechos Humanos
            </h2>
            <p className="text-base text-slate-200">Recorre los 30 artículos de la Declaración Universal de Derechos Humanos.</p>
          </div>

          <div
            role="region"
            aria-roledescription="carrusel"
            aria-labelledby="poster-gallery-heading"
            onKeyDown={(event) => {
              if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                event.preventDefault();
                const carousel = event.currentTarget;
                const fromSlide = event.target instanceof HTMLElement && event.target.classList.contains('poster-slide');
                if (event.key === 'ArrowLeft') prevAfiche();
                else nextAfiche();
                if (fromSlide) requestAnimationFrame(() => carousel.querySelector<HTMLButtonElement>('[data-position="0"]')?.focus({ preventScroll: true }));
              }
            }}
          >
            <div
              className="poster-stage"
              data-dragging={posterDrag !== 0}
              style={{ '--poster-drag': `${posterDrag}px` } as CSSProperties}
              onTouchStart={(event) => {
                if (event.touches.length !== 1) return;
                const touch = event.touches[0];
                posterTouch.current = { x: touch.clientX, y: touch.clientY };
              }}
              onTouchMove={(event) => {
                const start = posterTouch.current;
                if (!start || event.touches.length !== 1) return;
                const touch = event.touches[0];
                const dx = touch.clientX - start.x;
                if (Math.abs(dx) > Math.abs(touch.clientY - start.y) && Math.abs(dx) > 8) {
                  setPosterDrag(Math.max(-100, Math.min(100, dx * 0.65)));
                }
              }}
              onTouchEnd={(event) => {
                const start = posterTouch.current;
                const touch = event.changedTouches[0];
                posterTouch.current = null;
                setPosterDrag(0);
                if (!start || !touch) return;
                const dx = touch.clientX - start.x;
                if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(touch.clientY - start.y)) {
                  posterSwipeTime.current = Date.now();
                  if (dx < 0) nextAfiche();
                  else prevAfiche();
                }
              }}
              onTouchCancel={() => {
                posterTouch.current = null;
                setPosterDrag(0);
              }}
            >
              {afichesList.map((afiche, index) => {
                const count = afichesList.length;
                const half = Math.floor(count / 2);
                const offset = (index - selectedAficheIndex + count + half) % count - half;
                const current = offset === 0;
                const label = afiche.subtitle.replace('Art.', 'Artículo').replace(' #', ' · Parte ');
                return (
                  <button
                    key={afiche.file}
                    type="button"
                    className="poster-slide"
                    data-position={Math.max(-2, Math.min(2, offset))}
                    tabIndex={current ? 0 : -1}
                    aria-hidden={!current}
                    aria-label={`Ampliar afiche: ${label}`}
                    onClick={(event) => {
                      if (event.detail > 0 && Date.now() - posterSwipeTime.current < 400) return;
                      if (current) openGallery(index);
                      else setSelectedAficheIndex(index);
                    }}
                  >
                    {Math.abs(offset) <= 2 && (
                      <img
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        src={'/afiches/previews/' + afiche.file.replace(/\.(jpg|png)$/i, '.webp')}
                        alt=""
                      />
                    )}
                    <span className="poster-caption"><strong>{label}</strong><span>Ampliar afiche</span></span>
                  </button>
                );
              })}
            </div>
            <div className="poster-controls">
              <button type="button" onClick={prevAfiche} aria-label="Artículo anterior"><span aria-hidden="true">‹</span></button>
              <p aria-live="polite" aria-atomic="true">Afiche {selectedAficheIndex + 1} de {afichesList.length}</p>
              <button type="button" onClick={nextAfiche} aria-label="Artículo siguiente"><span aria-hidden="true">›</span></button>
            </div>
            <p className="mt-3 text-center text-sm text-slate-200 sm:hidden">Desliza hacia los lados para cambiar de afiche.</p>
          </div>

          <details className="poster-index mx-auto mt-7 max-w-6xl">
            <summary>Ver todos los afiches y descargar</summary>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
            {afichesList.map((afiche, index) => (
              <Card
                key={`${afiche.subtitle}-${index}`}
                className="poster-index-card overflow-hidden"
              >
                <button type="button" aria-label={`Ampliar afiche: ${afiche.subtitle.replace('Art.', 'Artículo').replace(' #', ' · Parte ')}`} onClick={() => openGallery(index)} className="group relative block aspect-[3/4] w-full overflow-hidden bg-black/30 focus-visible:outline focus-visible:-outline-offset-4 focus-visible:outline-amber-300">
                  <img loading="lazy" decoding="async"
                    src={
                      '/afiches/previews/' +
                      afiche.file.replace(/\.(jpg|png)$/i, '.webp')
                    }
                    alt=""
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                    <div className="w-10 h-10 bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                      <svg
                        className="w-5 h-5 text-purple-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                        />
                      </svg>
                    </div>
                  </div>
                </button>
                <CardContent className="p-4">
                  <h3 className="mb-3 text-sm font-bold text-amber-200">{afiche.subtitle.replace('Art.', 'Artículo').replace(' #', ' · Parte ')}</h3>
                  <a
                    href={'/afiches/' + afiche.file}
                    download={afiche.file}
                    className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-white underline-offset-4 hover:underline focus-visible:outline-amber-300"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Descargar
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
          </details>
        </div>
      </section>

      {/* Donaciones Section */}
      <section
        id="donaciones"
        className="py-20 bg-gradient-to-br from-green-50 to-emerald-50"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center px-4 py-2 bg-green-100 rounded-full mb-4">
              <svg
                className="w-4 h-4 text-green-600 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
                />
              </svg>
              <span className="text-green-700 text-sm font-medium">
                Apoya Nuestra Causa
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Donaciones
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Tu aporte nos permite continuar educando y empoderando comunidades
              sobre sus derechos humanos. Cada contribucion hace la diferencia.
            </p>
          </div>
          <Card className="max-w-md mx-auto border-0 shadow-xl">
            <CardContent className="p-6">
              <a
                href="https://wa.me/573016733819?text=Hola%2C%20quiero%20hacer%20una%20donacion%20por%20Nequi"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="bg-gray-100 rounded-lg p-4 mb-4 text-center hover:bg-gray-200 transition-colors cursor-pointer">
                  <p className="font-bold text-gray-900 mb-1">Nequi</p>
                  <p className="text-2xl font-bold text-gray-900">
                    301 673 3819
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    Toca para coordinar donacion por Nequi
                  </p>
                </div>
              </a>
              <a
                href="https://wa.me/573016733819?text=Hola%2C%20quiero%20hacer%20una%20donacion%20por%20Bre-B"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="bg-gray-100 rounded-lg p-4 mb-4 text-center hover:bg-gray-200 transition-colors cursor-pointer">
                  <p className="font-bold text-gray-900 mb-1">Bre-B (Llave)</p>
                  <p className="text-2xl font-bold text-gray-900">
                    301 673 3819
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    Toca para coordinar donacion por Bre-B
                  </p>
                </div>
              </a>
              <a
                href="https://wa.me/573016733819?text=Hola%2C%20quiero%20hacer%20una%20donacion"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="bg-green-500 rounded-lg p-4 hover:bg-green-600 transition-colors cursor-pointer text-center text-white">
                  <p className="font-bold mb-1">
                    Coordinar donacion por WhatsApp
                  </p>
                  <p className="text-sm">Toca para escribirnos</p>
                </div>
              </a>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Agradecimiento y verificación de certificados */}
      <section
        id="verificar-certificado"
        className="scroll-animate relative overflow-hidden bg-gradient-to-br from-blue-950 via-indigo-950 to-purple-950 py-20 text-white"
      >
        <div className="pointer-events-none absolute inset-0 opacity-30">
          <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-yellow-400 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-fuchsia-500 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-4xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-yellow-300/40 bg-yellow-300/10 px-5 py-2 text-sm font-bold text-yellow-200">
              <Heart className="h-4 w-4 fill-current" />
              Gratitud que reconstruye esperanza
            </div>
            <Award className="mx-auto mb-5 h-16 w-16 text-yellow-300" />
            <h2 className="text-3xl font-black leading-tight sm:text-5xl">
              Gracias por su valiosa colaboración
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-blue-100 sm:text-xl">
              Reconocemos a quienes se unieron solidariamente para ayudar a las familias afectadas por el terremoto en Colombia. Su aporte hizo posible recuperar viviendas, brindar esperanza y acompañar a quienes más lo necesitaban.
            </p>
            <p className="mt-5 text-xl font-bold text-yellow-300">
              Ayudar es unir corazones. Reconstruir es dar esperanza.
            </p>
          </div>

          <div className="mx-auto mb-10 max-w-2xl rounded-2xl border border-white/15 bg-white/10 p-4 shadow-2xl backdrop-blur-md sm:p-6">
            <div className="mb-3 flex items-center justify-center gap-2 text-lg font-bold">
              <BadgeCheck className="h-6 w-6 text-green-300" />
              Verifique un certificado auténtico
            </div>
            <label htmlFor="certificate-search" className="sr-only">Buscar certificado por nombre o número</label>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" />
              <input
                id="certificate-search"
                type="search"
                value={certificateQuery}
                onChange={(event) => setCertificateQuery(event.target.value)}
                placeholder="Nombre o número: CU-2026-0001"
                className="min-h-14 w-full rounded-xl border border-white/30 bg-white py-3 pl-12 pr-4 text-base text-gray-900 shadow-inner outline-none placeholder:text-gray-500 focus:ring-4 focus:ring-yellow-300/40"
              />
            </div>
            <p className="mt-3 flex items-center justify-center gap-2 text-sm text-blue-100">
              <QrCode className="h-4 w-4" />
              También puede escanear el QR impreso en el certificado.
            </p>
            {!normalizedCertificateQuery && (
              <p className="mt-2 text-center text-sm font-medium text-yellow-200">
                Escriba un nombre o número para consultar los demás certificados.
              </p>
            )}
          </div>

          <div className={`grid gap-5 ${displayedCertificates.length > 1 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'mx-auto max-w-xl'}`}>
            {displayedCertificates.map((certificate) => (
                <article key={certificate.codigo} className="group overflow-hidden rounded-2xl border border-white/15 bg-white text-gray-900 shadow-xl transition-transform hover:-translate-y-1">
                  <button type="button" onClick={() => openCertificate(certificate)} className="block w-full text-left">
                    <div className="relative aspect-[3/2] overflow-hidden bg-amber-50">
                      <img loading="lazy" decoding="async" src={certificate.imagen} alt={`Certificado otorgado a ${certificate.nombre}`} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                      <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-green-600 px-3 py-1.5 text-xs font-bold text-white shadow-lg">
                        <BadgeCheck className="h-4 w-4" /> Auténtico
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-extrabold leading-snug text-blue-950">{certificate.nombre}</h3>
                      <div className="mt-3 flex items-center justify-between gap-3">
                        <span className="font-mono text-sm font-bold text-purple-700">{certificate.codigo}</span>
                        <span className="inline-flex items-center gap-1 text-sm font-bold text-blue-700"><Eye className="h-4 w-4" /> Ver</span>
                      </div>
                    </div>
                  </button>
                </article>
              ))}
          </div>

          {normalizedCertificateQuery && matchingCertificates.length === 0 && (
            <div className="rounded-2xl border border-white/15 bg-white/10 p-8 text-center text-lg text-blue-100">
              No encontramos un certificado con ese nombre o número.
            </div>
          )}
        </div>
      </section>

      {/* Formulario de Afiliacion */}
      <section
        id="afiliacion"
        className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center px-4 py-2 bg-yellow-100 rounded-full mb-4">
              <Users className="w-4 h-4 text-yellow-600 mr-2" />
              <span className="text-yellow-700 text-sm font-medium">
                Unete a Nosotros
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Formulario de Afiliación
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Completa tus datos para ser parte de Unidos por los Derechos
              Humanos - Capitulo Colombia
            </p>
          </div>

          <Card className="border-0 shadow-xl">
            <CardContent className="p-8">
              {formEnviado ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    ¡Gracias por tu interés!
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Tu solicitud fue enviada correctamente y quedó pendiente de aprobación. La Fundación fue notificada para revisarla y te contactará cuando finalice el proceso.
                  </p>
                  <Button
                    onClick={() => setFormEnviado(false)}
                    variant="outline"
                    className="text-blue-600 border-blue-600"
                  >
                    Enviar otra afiliación
                  </Button>
                </div>
              ) : (
                <form
                  name="afiliacion"
                  method="POST"
                  onSubmit={handleFormSubmit}
                  className="space-y-5"
                >
                  <input type="hidden" name="form-name" value="afiliacion" />
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="afiliacion-nombre" className="block text-sm font-medium text-gray-700 mb-1">
                        Nombres y Apellidos *
                      </label>
                      <input
                        id="afiliacion-nombre"
                        type="text"
                        name="nombre"
                        value={formData.nombre}
                        onChange={handleFormChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Tu nombre completo"
                      />
                    </div>
                    <div>
                      <label htmlFor="afiliacion-email" className="block text-sm font-medium text-gray-700 mb-1">
                        Correo electrónico *
                      </label>
                      <input
                        id="afiliacion-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleFormChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="tu@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="afiliacion-tipo-documento" className="block text-sm font-medium text-gray-700 mb-1">
                        Tipo de Documento *
                      </label>
                      <select
                        id="afiliacion-tipo-documento"
                        name="tipoDocumento"
                        value={formData.tipoDocumento}
                        onChange={handleFormChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="CC">Cédula de ciudadanía</option>
                        <option value="CE">Cédula de extranjería</option>
                        <option value="PA">Pasaporte</option>
                        <option value="TI">Tarjeta de Identidad</option>
                        <option value="PEP">PEP</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="afiliacion-documento" className="block text-sm font-medium text-gray-700 mb-1">
                        Número de documento *
                      </label>
                      <input
                        id="afiliacion-documento"
                        type="text"
                        name="documento"
                        value={formData.documento}
                        onChange={handleFormChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="1234567890"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="afiliacion-telefono" className="block text-sm font-medium text-gray-700 mb-1">
                        Teléfono / WhatsApp *
                      </label>
                      <input
                        id="afiliacion-telefono"
                        type="tel"
                        name="telefono"
                        value={formData.telefono}
                        onChange={handleFormChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="301 673 3819"
                      />
                    </div>
                    <div>
                      <label htmlFor="afiliacion-ciudad" className="block text-sm font-medium text-gray-700 mb-1">
                        Ciudad *
                      </label>
                      <input
                        id="afiliacion-ciudad"
                        type="text"
                        name="ciudad"
                        value={formData.ciudad}
                        onChange={handleFormChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Cali"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="afiliacion-departamento" className="block text-sm font-medium text-gray-700 mb-1">
                        Departamento *
                      </label>
                      <input
                        id="afiliacion-departamento"
                        type="text"
                        name="departamento"
                        value={formData.departamento}
                        onChange={handleFormChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Valle del Cauca"
                      />
                    </div>
                    <div>
                      <label htmlFor="afiliacion-ocupacion" className="block text-sm font-medium text-gray-700 mb-1">
                        Ocupación / profesión
                      </label>
                      <input
                        id="afiliacion-ocupacion"
                        type="text"
                        name="ocupacion"
                        value={formData.ocupacion}
                        onChange={handleFormChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Estudiante, Profesor, etc."
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="afiliacion-motivo" className="block text-sm font-medium text-gray-700 mb-1">
                      ¿Por qué deseas afiliarte? *
                    </label>
                    <textarea
                      id="afiliacion-motivo"
                      name="motivo"
                      value={formData.motivo}
                      onChange={handleFormChange}
                      required
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Cuéntanos tu motivación para unirte..."
                    ></textarea>
                  </div>

                  <div className="flex items-start gap-3 rounded-lg bg-blue-50 p-4">
                    <input
                      id="afiliacion-autorizacion"
                      type="checkbox"
                      name="autorizacionDatos"
                      checked={formData.autorizacionDatos}
                      onChange={handleFormChange}
                      required
                      className="mt-1 h-4 w-4"
                    />
                    <label htmlFor="afiliacion-autorizacion" className="text-sm text-gray-700">
                      Autorizo el tratamiento de mis datos para gestionar esta solicitud, conforme a la{' '}
                      <a href="/politica-tratamiento-datos.html" target="_blank" rel="noopener noreferrer" className="font-medium text-blue-700 underline">
                        política de tratamiento de datos
                      </a>.
                    </label>
                  </div>

                  {formError && (
                    <div role="alert" className="text-center">
                      <p className="text-sm text-red-600 mb-3">{formError}</p>
                      <a
                        href="https://wa.me/573016733819?text=Hola%2C%20deseo%20enviar%20mi%20solicitud%20de%20afiliaci%C3%B3n%20a%20la%20Fundaci%C3%B3n."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Enviar solicitud por WhatsApp
                      </a>
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={formSubmitting}
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-4 text-lg font-bold"
                  >
                    <Mail className="w-5 h-5 mr-2" />
                    {formSubmitting ? 'Enviando…' : 'Enviar solicitud de afiliación'}
                  </Button>

                  <p className="text-center text-xs text-gray-500 mt-4">
                    La información será recibida por la Fundación para gestionar
                    tu solicitud de afiliación.
                  </p>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Formatos Section */}
      <section id="formatos" className="py-20 bg-white scroll-animate opacity-0 translate-y-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-green-100 rounded-full mb-4">
              <FileText className="w-4 h-4 text-green-600 mr-2" />
              <span className="text-green-700 text-sm font-medium">
                Formatos y Documentos
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Formatos
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Formularios y documentos oficiales para trámites y solicitudes
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Solicitud de Capacitación',
                description:
                  'Formulario para solicitar talleres y capacitaciones',
                format: 'PDF',
                url: '/formatos/solicitud-capacitacion.pdf',
              },
              {
                title: 'Reporte de Violación de DDHH',
                description:
                  'Formato para reportar presuntas violaciones de derechos humanos',
                format: 'PDF',
                url: '/reporte-violacion-ddhh.pdf',
              },
              {
                title: 'Autorización de Uso de Imagen',
                description:
                  'Formulario para autorizar uso de imagen en eventos',
                format: 'PDF',
                url: '/formatos/autorizacion-imagen.pdf',
              },
              {
                title: 'Solicitud de Alianza',
                description:
                  'Formulario para solicitar alianza estratégica con nuestra fundación',
                format: 'PDF',
                url: '/formatos/solicitud-alianza.pdf',
              },
              {
                title: 'Carta de Compromiso',
                description:
                  'Formato de compromiso para voluntarios y colaboradores',
                format: 'PDF',
                url: '/formatos/carta-compromiso.pdf',
              },
              {
                title: 'Formato Derecho de Petición',
                description:
                  'Modelo para ejercer el derecho de petición constitucional',
                format: 'PDF',
                url: '/formato-derecho-peticion.pdf',
              },
              {
                title: 'Formato Observación Procedimiento',
                description:
                  'Formato para observar procedimientos administrativos',
                format: 'PDF',
                url: '/formato-observacion-procedimiento.pdf',
              },
              {
                title: 'Modelo de Petición',
                description: 'Ejemplo práctico de derecho de petición',
                format: 'PDF',
                url: '/modelo-de-peticion-1.pdf',
              },
              {
                title: 'Modelo de Tutela',
                description: 'Ejemplo práctico de acción de tutela',
                format: 'PDF',
                url: '/modelo-de-tutela-1.pdf',
              },
            ].map((item, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow border-0 shadow-md"
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FileText className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 mb-1">
                          {item.title}
                        </h3>
                        <p className="text-gray-600 text-sm">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-green-600 border-green-600 hover:bg-green-50 flex-shrink-0 ml-4"
                      >
                        <Download className="w-4 h-4 mr-1" />
                        {item.format}
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Capacítate Section */}
      <section id="capacitate" className="py-20 bg-gradient-to-br from-yellow-50 to-orange-50 scroll-animate opacity-0 translate-y-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Banner introductorio */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-yellow-100 rounded-full mb-4">
              <GraduationCap className="w-4 h-4 text-yellow-600 mr-2" />
              <span className="text-yellow-700 text-sm font-medium">
                Capacitación
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-4">
              Capacítate y Certifícate
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8">
              Capacítate gratis con las mejores instituciones del mundo.
              Cursos, seminarios y diplomados sin costo.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-white px-6 py-3 rounded-xl shadow-md border-l-4 border-blue-500">
                <div className="text-2xl font-bold text-blue-600">∞</div>
                <div className="text-sm text-gray-500">Capacitaciones</div>
              </div>
              <div className="bg-white px-6 py-3 rounded-xl shadow-md border-l-4 border-green-500">
                <div className="text-2xl font-bold text-green-600">100%</div>
                <div className="text-sm text-gray-500">Gratuitos</div>
              </div>
              <div className="bg-white px-6 py-3 rounded-xl shadow-md border-l-4 border-purple-500">
                <div className="text-2xl font-bold text-purple-600">✓</div>
                <div className="text-sm text-gray-500">Certificados</div>
              </div>
            </div>
          </div>

          {/* Categoría: Derechos Humanos */}
          <div className="hidden">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-8 bg-blue-500 rounded-full" />
              <h3 className="text-2xl font-bold text-gray-900">
                Cursos y diplomado propios
              </h3>
              <div className="flex-1 h-px bg-blue-200 ml-4" />
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Campus Virtual de la Fundación */}
              <Card className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-md overflow-hidden hover:-translate-y-2 border-t-4 border-t-purple-500">
                <div className="h-40 bg-gradient-to-br from-purple-700 to-blue-800 flex items-center justify-center p-4">
                  <img
                    loading="lazy"
                    decoding="async"
                    src="/logo-fundacion-capitulo.jpg"
                    alt="Campus Virtual de la Fundación Capítulo Unidos por los Derechos Humanos Colombia"
                    className="h-28 w-28 rounded-full object-contain bg-white p-1 group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-5">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">Gratuito</span>
                    <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded-full">Certificado</span>
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">
                    Ley 1801 de 2016 – Código Nacional de Seguridad y Convivencia Ciudadana
                  </h4>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    Curso interactivo Ley 1801: procedimientos de Policía, debido proceso y defensa ciudadana.
                  </p>
                  <a
                    href="/campus-virtual/ley-1801/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="sm" className="w-full bg-purple-700 hover:bg-purple-800">
                      <GraduationCap className="w-4 h-4 mr-1" />
                      Ingresar al curso
                    </Button>
                  </a>
                </CardContent>
              </Card>

              {/* Aula de Derechos Humanos */}
              <Card className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-md overflow-hidden hover:-translate-y-2 border-t-4 border-t-amber-500">
                <div className="h-40 bg-gradient-to-br from-slate-950 via-blue-950 to-amber-700 flex items-center justify-center p-4">
                  <img
                    loading="lazy"
                    decoding="async"
                    src="/logo-fundacion-capitulo.jpg"
                    alt="Aula de Derechos Humanos de la Fundación Capítulo Unidos por los Derechos Humanos Colombia"
                    className="h-28 w-28 rounded-full object-contain bg-white p-1 group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-5">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">Gratuito</span>
                    <span className="px-2 py-1 bg-amber-100 text-amber-800 text-xs font-medium rounded-full">7 módulos</span>
                    <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded-full">Certificado</span>
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">
                    Aula de Derechos Humanos
                  </h4>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    Declaración Universal, los 30 derechos humanos y su relación con la Constitución y las leyes colombianas.
                  </p>
                  <a
                    href="/campus-virtual/derechos-humanos/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="sm" className="w-full bg-amber-600 hover:bg-amber-700">
                      <GraduationCap className="w-4 h-4 mr-1" />
                      Ingresar al curso
                    </Button>
                  </a>
                </CardContent>
              </Card>

              {/* Mecanismos judiciales */}
              <Card className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-md overflow-hidden hover:-translate-y-2 border-t-4 border-t-emerald-600">
                <div className="h-40 bg-gradient-to-br from-slate-950 via-emerald-950 to-amber-700 flex items-center justify-center p-4">
                  <img
                    loading="lazy"
                    decoding="async"
                    src="/logo-fundacion-capitulo.jpg"
                    alt="Curso Mecanismos judiciales de protección de derechos en Colombia"
                    className="h-28 w-28 rounded-full object-contain bg-white p-1 group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-5">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">Gratuito</span>
                    <span className="px-2 py-1 bg-emerald-100 text-emerald-800 text-xs font-medium rounded-full">8 módulos · 20 h</span>
                    <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded-full">Certificado</span>
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">
                    Mecanismos judiciales de protección de derechos
                  </h4>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    Tutela, habeas corpus, petición, cumplimiento, acción popular, habeas data y acciones de grupo.
                  </p>
                  <a
                    href="/campus-virtual/mecanismos-judiciales/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="sm" className="w-full bg-emerald-700 hover:bg-emerald-800">
                      <GraduationCap className="w-4 h-4 mr-1" />
                      Ingresar al curso
                    </Button>
                  </a>
                </CardContent>
              </Card>

              {/* Diplomado de IA y derechos humanos */}
              <Card className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-md overflow-hidden hover:-translate-y-2 border-t-4 border-t-cyan-500">
                <div className="h-40 bg-gradient-to-br from-slate-950 via-blue-950 to-cyan-700 flex items-center justify-center p-4"><img loading="lazy" decoding="async" src="/campus-virtual/diplomado-ia/assets/c881cf6c1eda40a2fc4688df.png" alt="Guardián" className="h-36 w-36 object-contain" /></div>
                <CardContent className="p-5">
                  <div className="flex flex-wrap gap-2 mb-3"><span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">Gratuito</span><span className="px-2 py-1 bg-cyan-100 text-cyan-800 text-xs font-medium rounded-full">12 módulos · 80 horas previstas</span></div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">Las principales IA aplicadas al derecho colombiano y la defensa de los derechos humanos</h4>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">Cuatro mundos con Guardián, videos, guías PDF, fuentes verificables y el caso de Esperanza.</p>
                  <a href="/campus-virtual/diplomado-ia/" target="_blank" rel="noopener noreferrer"><Button size="sm" className="w-full bg-cyan-700 hover:bg-cyan-800"><GraduationCap className="w-4 h-4 mr-1" />Ingresar al diplomado de IA</Button></a>
                </CardContent>
              </Card>

              {/* Diplomado Ley 1801 */}
              <Card className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-md overflow-hidden hover:-translate-y-2 border-t-4 border-t-yellow-500">
                <div className="h-40 bg-gradient-to-br from-slate-950 via-blue-950 to-yellow-600 flex items-center justify-center p-4">
                  <img loading="lazy" decoding="async" src="/logo-fundacion-capitulo.jpg" alt="Diplomado Ley 1801 de 2016" className="h-28 w-28 rounded-full object-contain bg-white p-1 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <CardContent className="p-5">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">Gratuito</span>
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full">10 módulos · 80 h</span>
                    <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded-full">Certificado</span>
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">Diplomado Ley 1801 de 2016 — Código Nacional de Seguridad y Convivencia Ciudadana</h4>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">Videos diferentes por módulo, guías PDF, talleres editables, cuestionarios, diccionario jurídico y proyecto final.</p>
                  <a href="/campus-virtual/diplomado-ley-1801/" target="_blank" rel="noopener noreferrer">
                    <Button size="sm" className="w-full bg-yellow-600 hover:bg-yellow-700 text-slate-950"><GraduationCap className="w-4 h-4 mr-1" />Ingresar al diplomado</Button>
                  </a>
                </CardContent>
              </Card>

            </div>
          </div>

          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6"><div className="w-1 h-8 bg-slate-500 rounded-full" /><h3 className="text-2xl font-bold text-gray-900">Plataformas de formación</h3><div className="flex-1 h-px bg-slate-200 ml-4" /></div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

              {/* Campus Virtual de la Fundación */}
              <Card className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-md overflow-hidden hover:-translate-y-2 border-t-4 border-t-yellow-500">
                <div className="h-40 bg-gradient-to-br from-slate-950 via-blue-950 to-yellow-600 flex items-center justify-center p-4">
                  <img loading="lazy" decoding="async"
                    src="/logo-fundacion-capitulo.jpg"
                    alt="Fundación Capítulo Unidos por los Derechos Humanos Colombia"
                    className="h-28 w-28 rounded-full object-contain bg-white p-1 group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-5">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">Gratuito</span>
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full">3 cursos · 2 diplomados</span>
                    <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded-full">Certificados</span>
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">
                    Campus Virtual de la Fundación
                  </h4>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    Formación progresiva en derechos humanos, Ley 1801, mecanismos de protección ciudadana e inteligencia artificial.
                  </p>
                  <a href="/campus-virtual/" target="_blank" rel="noopener noreferrer">
                    <Button size="sm" className="w-full bg-blue-800 hover:bg-blue-900">
                      <GraduationCap className="w-4 h-4 mr-1" />
                      Ingresar al Campus
                    </Button>
                  </a>
                </CardContent>
              </Card>

              {/* UHR */}
              <Card className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-md overflow-hidden hover:-translate-y-2 border-t-4 border-t-blue-500">
                <div className="h-40 bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center p-4">
                  <img loading="lazy" decoding="async"
                    src="/logo-uhr.png"
                    alt="UHR"
                    className="h-28 w-auto object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-5">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">Gratuito</span>
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">Español</span>
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">
                    Curso de Derechos Humanos
                  </h4>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    Aprende los 30 derechos humanos fundamentales de forma interactiva.
                  </p>
                  <a
                    href="https://www.unidosporlosderechoshumanos.mx/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700">
                      <ExternalLink className="w-4 h-4 mr-1" />
                      Acceder
                    </Button>
                  </a>
                </CardContent>
              </Card>

              {/* Defensoría */}
              <Card className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-md overflow-hidden hover:-translate-y-2 border-t-4 border-t-indigo-500">
                <div className="h-40 bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center p-4">
                  <img loading="lazy" decoding="async"
                    src="/logo-defensoria.jpg"
                    alt="Defensoría"
                    className="h-28 w-auto object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-5">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">Gratuito</span>
                    <span className="px-2 py-1 bg-indigo-100 text-indigo-700 text-xs font-medium rounded-full">Colombia</span>
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">
                    Defensoría del Pueblo
                  </h4>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    Capacitación oficial en derechos humanos de Colombia.
                  </p>
                  <a
                    href="https://www.defensoria.gov.co/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="sm" className="w-full bg-indigo-600 hover:bg-indigo-700">
                      <ExternalLink className="w-4 h-4 mr-1" />
                      Acceder
                    </Button>
                  </a>
                </CardContent>
              </Card>

              {/* Corte IDH */}
              <Card className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-md overflow-hidden hover:-translate-y-2 border-t-4 border-t-red-500">
                <div className="h-40 bg-gradient-to-br from-red-700 to-red-900 flex items-center justify-center p-4">
                  <img loading="lazy" decoding="async"
                    src="/logo-corte-idh.jpg"
                    alt="Corte IDH"
                    className="h-28 w-auto object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-5">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">Gratuito</span>
                    <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full">Interamericano</span>
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">
                    Corte Interamericana DDHH
                  </h4>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    Sistema interamericano de protección de derechos humanos.
                  </p>
                  <a
                    href="https://www.corteidh.or.cr/cdf/aula-virtual.html"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="sm" className="w-full bg-red-700 hover:bg-red-800">
                      <ExternalLink className="w-4 h-4 mr-1" />
                      Acceder
                    </Button>
                  </a>
                </CardContent>
              </Card>

              {/* Amnistía */}
              <Card className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-md overflow-hidden hover:-translate-y-2 border-t-4 border-t-amber-500">
                <div className="h-40 bg-gradient-to-br from-amber-600 to-yellow-700 flex items-center justify-center p-4">
                  <img loading="lazy" decoding="async"
                    src="/logo-amnistia.jpg"
                    alt="Amnistía"
                    className="h-28 w-auto object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-5">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">Gratuito</span>
                    <span className="px-2 py-1 bg-amber-100 text-amber-700 text-xs font-medium rounded-full">Internacional</span>
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">
                    Amnistía Internacional
                  </h4>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    Recursos educativos y herramientas para defensores.
                  </p>
                  <a
                    href="https://www.amnesty.org/es/human-rights-education/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="sm" className="w-full bg-amber-600 hover:bg-amber-700">
                      <ExternalLink className="w-4 h-4 mr-1" />
                      Acceder
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Categoría: Educación y Desarrollo */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-8 bg-green-500 rounded-full" />
              <h3 className="text-2xl font-bold text-gray-900">
                Educación y Desarrollo
              </h3>
              <div className="flex-1 h-px bg-green-200 ml-4" />
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* ESAP */}
              <Card className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-md overflow-hidden hover:-translate-y-2 border-t-4 border-t-yellow-500">
                <div className="h-40 bg-gradient-to-br from-yellow-500 to-red-600 flex items-center justify-center p-4">
                  <img loading="lazy" decoding="async"
                    src="/logo-esap.jpg"
                    alt="ESAP"
                    className="h-28 w-auto object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-5">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">Gratuito</span>
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full">Certificado</span>
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">
                    Campus Virtual ESAP
                  </h4>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    Formación en derechos humanos y administración pública.
                  </p>
                  <a
                    href="https://sirecec4.esap.edu.co/inicio"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="sm" className="w-full bg-yellow-600 hover:bg-yellow-700">
                      <ExternalLink className="w-4 h-4 mr-1" />
                      Acceder
                    </Button>
                  </a>
                </CardContent>
              </Card>

              {/* ONU */}
              <Card className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-md overflow-hidden hover:-translate-y-2 border-t-4 border-t-blue-800">
                <div className="h-40 bg-gradient-to-br from-blue-800 to-blue-950 flex items-center justify-center p-4">
                  <img loading="lazy" decoding="async"
                    src="/logo-onu.jpg"
                    alt="ONU"
                    className="h-28 w-auto object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-5">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">Gratuito</span>
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">Inglés</span>
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">
                    Naciones Unidas
                  </h4>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    Cursos E-Learning de la ONU para fortalecer habilidades.
                  </p>
                  <a
                    href="https://unric.org/en/sharpen-your-skills-during-lockdown-with-united-nations-e-learning-courses/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="sm" className="w-full bg-blue-800 hover:bg-blue-900">
                      <ExternalLink className="w-4 h-4 mr-1" />
                      Acceder
                    </Button>
                  </a>
                </CardContent>
              </Card>

              {/* OPS/OMS */}
              <Card className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-md overflow-hidden hover:-translate-y-2 border-t-4 border-t-cyan-500">
                <div className="h-40 bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center p-4">
                  <img loading="lazy" decoding="async"
                    src="/logo-ops-oms.jpg"
                    alt="OPS/OMS"
                    className="h-28 w-auto object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-5">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">Gratuito</span>
                    <span className="px-2 py-1 bg-cyan-100 text-cyan-700 text-xs font-medium rounded-full">Salud</span>
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">
                    OPS/OMS
                  </h4>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    Formación en salud pública y derechos humanos.
                  </p>
                  <a
                    href="https://www.paho.org/es/cursos"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="sm" className="w-full bg-cyan-600 hover:bg-cyan-700">
                      <ExternalLink className="w-4 h-4 mr-1" />
                      Acceder
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Categoría: Bienestar Social */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-8 bg-orange-500 rounded-full" />
              <h3 className="text-2xl font-bold text-gray-900">
                Bienestar Social
              </h3>
              <div className="flex-1 h-px bg-orange-200 ml-4" />
            </div>
            <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {/* Camino a la Felicidad */}
              <Card className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-md overflow-hidden hover:-translate-y-2 border-t-4 border-t-green-500">
                <div className="h-40 bg-gradient-to-br from-green-600 to-green-800 flex items-center justify-center p-4">
                  <img loading="lazy" decoding="async"
                    src="/logo-camino-felicidad.jpg"
                    alt="Camino a la Felicidad"
                    className="h-28 w-auto object-contain rounded-lg group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-5">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">Gratuito</span>
                    <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded-full">Autoestudio</span>
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">
                    El Camino a la Felicidad
                  </h4>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    Preceptos para vivir una vida feliz y plena.
                  </p>
                  <a
                    href="https://www.elcaminoalafelicidad.mx/course/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="sm" className="w-full bg-green-600 hover:bg-green-700">
                      <ExternalLink className="w-4 h-4 mr-1" />
                      Acceder
                    </Button>
                  </a>
                </CardContent>
              </Card>

              {/* Mundo Libre de Drogas */}
              <Card className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-md overflow-hidden hover:-translate-y-2 border-t-4 border-t-orange-500">
                <div className="h-40 bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center p-4">
                  <img loading="lazy" decoding="async"
                    src="/logo-drug-free-world.jpg"
                    alt="Mundo Libre de Drogas"
                    className="h-28 w-auto object-contain rounded-lg group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-5">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">Gratuito</span>
                    <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs font-medium rounded-full">Educativo</span>
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">
                    Mundo Libre de Drogas
                  </h4>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    Información veraz sobre los efectos de las drogas.
                  </p>
                  <a
                    href="https://www.vidasindrogas.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="sm" className="w-full bg-orange-600 hover:bg-orange-700">
                      <ExternalLink className="w-4 h-4 mr-1" />
                      Acceder
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Recursos Section */}
      <section id="recursos" className="py-20 bg-gradient-to-br from-blue-900 to-indigo-900 scroll-animate opacity-0 translate-y-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-white/10 rounded-full mb-4">
              <BookOpen className="w-4 h-4 text-yellow-400 mr-2" />
              <span className="text-yellow-400 text-sm font-medium">
                Recursos
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Recursos Oficiales
            </h2>
            <p className="text-blue-200 text-lg max-w-2xl mx-auto">
              Accede a los recursos oficiales de Unidos por los Derechos Humanos
              internacional
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Sitio Web Oficial',
                description: 'humanrights.com',
                url: 'https://www.humanrights.com',
                icon: Globe,
              },
              {
                title: 'YouTube',
                description: 'Videos oficiales',
                url: 'https://www.youtube.com/@HumanRights',
                icon: Video,
              },
              {
                title: 'Materiales Educativos',
                description: 'Descargas oficiales',
                url: 'https://www.humanrights.com/resources/',
                icon: Download,
              },
              {
                title: 'Cursos en Línea',
                description: 'Capacitación gratuita',
                url: 'https://www.humanrights.com/course/',
                icon: GraduationCap,
              },
            ].map((resource, index) => (
              <a
                key={index}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Card className="bg-white/10 backdrop-blur border-white/20 hover:bg-white/20 transition-colors h-full">
                  <CardContent className="p-6 text-center">
                    <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <resource.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-1">
                      {resource.title}
                    </h3>
                    <p className="text-blue-200 text-sm">
                      {resource.description}
                    </p>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-20 bg-white scroll-animate opacity-0 translate-y-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full mb-4">
              <Phone className="w-4 h-4 text-blue-600 mr-2" />
              <span className="text-blue-700 text-sm font-medium">
                Contacto
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Contáctanos
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Estamos aquí para ayudarte. Escríbenos o visítanos en nuestras
              oficinas.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <a
                href="mailto:fundacioncapitulounidosporlodh@gmail.com?subject=Contacto%20desde%20el%20sitio%20web"
                aria-label="Enviar correo electrónico a la Fundación"
                className="block rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                <Card className="border-0 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Mail className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 mb-1">
                          Correo Electrónico
                        </h3>
                        <p className="text-gray-600">
                          fundacioncapitulounidosporlodh@gmail.com
                        </p>
                        <span className="inline-flex items-center text-blue-600 hover:text-blue-700 text-sm mt-1 font-medium">
                          Enviar correo
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </a>

              <Card className="border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">
                        Teléfono / WhatsApp
                      </h3>
                      <p className="text-gray-600">301 673 3819</p>
                      <a
                        href="https://wa.me/573016733819"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-green-600 hover:text-green-700 text-sm mt-1 font-medium"
                      >
                        <svg
                          className="w-4 h-4 mr-1"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                        Escribir por WhatsApp
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-red-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">
                        Dirección
                      </h3>
                      <p className="text-gray-600">
                        Santiago de Cali, Valle del Cauca, Colombia
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-6 h-6 text-pink-600"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">
                        Instagram
                      </h3>
                      <a
                        href="https://www.instagram.com/capitulounidosddhhcol/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-pink-600 hover:underline"
                      >
                        @capitulounidosddhhcol
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-6 h-6 text-white"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">TikTok</h3>
                      <a
                        href="https://www.tiktok.com/@capitulounidosddhhcol"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-black hover:underline"
                      >
                        @capitulounidosddhhcol
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* QR Codes */}
              <div className="grid grid-cols-3 gap-4">
                <Card className="border-0 shadow-md">
                  <CardContent className="p-4 text-center">
                    <a
                      href="https://www.instagram.com/capitulounidosddhhcol/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img loading="lazy" decoding="async"
                        src="/qr-instagram.jpg"
                        alt="QR Instagram"
                        className="w-24 h-24 mx-auto mb-2 hover:scale-105 transition-transform"
                      />
                    </a>
                    <p className="text-sm text-gray-600">Instagram</p>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-md">
                  <CardContent className="p-4 text-center">
                    <a
                      href="https://www.tiktok.com/@capitulounidosddhhcol"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img loading="lazy" decoding="async"
                        src="/qr-tiktok.png"
                        alt="QR TikTok"
                        className="w-24 h-24 mx-auto mb-2 hover:scale-105 transition-transform"
                      />
                    </a>
                    <p className="text-sm text-gray-600">TikTok</p>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-md">
                  <CardContent className="p-4 text-center">
                    <a
                      href="https://fundacioncapitulounidosporlos-ddhh.netlify.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img loading="lazy" decoding="async"
                        src="/qr-code-sitio-web.png"
                        alt="QR Sitio Web"
                        className="w-24 h-24 mx-auto mb-2 hover:scale-105 transition-transform"
                      />
                    </a>
                    <p className="text-sm text-gray-600">Sitio Web</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Contact Form */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Envíanos un mensaje
                </h3>
                {contactoEnviado ? (
                  <div className="py-10 text-center" role="status">
                    <Heart className="mx-auto mb-4 h-12 w-12 text-green-600" />
                    <h4 className="mb-2 text-xl font-bold text-gray-900">Mensaje enviado</h4>
                    <p className="mb-6 text-gray-600">Gracias por contactarnos. Hemos recibido tu mensaje.</p>
                    <Button type="button" variant="outline" onClick={() => setContactoEnviado(false)}>
                      Enviar otro mensaje
                    </Button>
                  </div>
                ) : (
                <form
                  name="contacto"
                  method="POST"
                  onSubmit={handleContactoSubmit}
                  className="space-y-4"
                >
                  <input type="hidden" name="form-name" value="contacto" />
                  <div>
                    <label htmlFor="contacto-nombre" className="block text-sm font-medium text-gray-700 mb-1">
                      Nombre completo
                    </label>
                    <input
                      id="contacto-nombre"
                      type="text"
                      name="nombre"
                      value={contactoData.nombre}
                      onChange={(e) => setContactoData({ ...contactoData, nombre: e.target.value })}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div>
                    <label htmlFor="contacto-email" className="block text-sm font-medium text-gray-700 mb-1">
                      Correo electrónico
                    </label>
                    <input
                      id="contacto-email"
                      type="email"
                      name="email"
                      value={contactoData.email}
                      onChange={(e) => setContactoData({ ...contactoData, email: e.target.value })}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="tu@email.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="contacto-asunto" className="block text-sm font-medium text-gray-700 mb-1">
                      Asunto
                    </label>
                    <input
                      id="contacto-asunto"
                      type="text"
                      name="asunto"
                      value={contactoData.asunto}
                      onChange={(e) => setContactoData({ ...contactoData, asunto: e.target.value })}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="¿Sobre qué nos quieres contactar?"
                    />
                  </div>
                  <div>
                    <label htmlFor="contacto-mensaje" className="block text-sm font-medium text-gray-700 mb-1">
                      Mensaje
                    </label>
                    <textarea
                      id="contacto-mensaje"
                      name="mensaje"
                      value={contactoData.mensaje}
                      onChange={(e) => setContactoData({ ...contactoData, mensaje: e.target.value })}
                      required
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Escribe tu mensaje aquí..."
                    ></textarea>
                  </div>
                  <div className="flex items-start gap-3 rounded-lg bg-blue-50 p-4">
                    <input
                      id="contacto-autorizacion"
                      type="checkbox"
                      name="autorizacionDatos"
                      checked={contactoData.autorizacionDatos}
                      onChange={(e) => setContactoData({ ...contactoData, autorizacionDatos: e.target.checked })}
                      required
                      className="mt-1 h-4 w-4"
                    />
                    <label htmlFor="contacto-autorizacion" className="text-sm text-gray-700">
                      Autorizo el tratamiento de mis datos para responder este mensaje, conforme a la{' '}
                      <a href="/politica-tratamiento-datos.html" target="_blank" rel="noopener noreferrer" className="font-medium text-blue-700 underline">
                        política de tratamiento de datos
                      </a>.
                    </label>
                  </div>
                  {contactoError && (
                    <div role="alert" className="text-center">
                      <p className="text-sm text-red-600 mb-3">{contactoError}</p>
                      <a
                        href="https://wa.me/573016733819?text=Hola%2C%20deseo%20comunicarme%20con%20la%20Fundaci%C3%B3n%20Cap%C3%ADtulo%20Unidos%20por%20los%20Derechos%20Humanos%20Colombia."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Escribir por WhatsApp
                      </a>
                    </div>
                  )}
                  <Button type="submit" disabled={contactoSubmitting} className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3">
                    <Mail className="w-5 h-5 mr-2" />
                    {contactoSubmitting ? 'Enviando…' : 'Enviar mensaje'}
                  </Button>
                </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <img loading="lazy" decoding="async"
                  src="/logo-uhr.png"
                  alt="United for Human Rights"
                  className="w-12 h-12 object-contain"
                />
                <div>
                  <h3 className="font-bold text-lg">
                    Unidos por los Derechos Humanos
                  </h3>
                  <p className="text-gray-400 text-sm">Capítulo Colombia</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed max-w-md">
                Capítulo autorizado en Colombia de Unidos por los Derechos
                Humanos, organización internacional dedicada a la educación
                sobre derechos humanos.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Enlaces Rápidos</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <button
                    onClick={() => scrollToSection('inicio')}
                    className="hover:text-white transition-colors"
                  >
                    Inicio
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('nosotros')}
                    className="hover:text-white transition-colors"
                  >
                    Nosotros
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('alianzas')}
                    className="hover:text-white transition-colors"
                  >
                    Alianzas
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('recursos')}
                    className="hover:text-white transition-colors"
                  >
                    Recursos
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('contacto')}
                    className="hover:text-white transition-colors"
                  >
                    Contacto
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Recursos Oficiales</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a
                    href="https://www.humanrights.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    humanrights.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.humanrights.com/course/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Curso en línea
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.humanrights.com/resources/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Materiales
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Unidos por los Derechos Humanos -
              Capítulo Colombia. Todos los derechos reservados.
            </p>
            <a
              href="/politica-tratamiento-datos.html"
              className="mt-3 inline-block text-sm text-gray-400 hover:text-white"
            >
              Política de tratamiento de datos
            </a>
          </div>
        </div>
      </footer>

      {selectedCertificate && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-3 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="certificate-title" onClick={closeCertificate}>
          <div className="relative max-h-[96vh] w-full max-w-6xl overflow-y-auto rounded-2xl bg-white p-3 shadow-2xl sm:p-6" onClick={(event) => event.stopPropagation()}>
            <button type="button" onClick={closeCertificate} className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/75 text-white shadow-lg hover:bg-black" aria-label="Cerrar certificado">
              <X className="h-6 w-6" />
            </button>
            <div className="mb-4 pr-14">
              <div className="flex items-center gap-2 font-bold text-green-700"><BadgeCheck className="h-6 w-6" /> Certificado auténtico</div>
              <h2 id="certificate-title" className="mt-1 text-xl font-black text-blue-950 sm:text-2xl">{selectedCertificate.nombre}</h2>
              <p className="font-mono font-bold text-purple-700">{selectedCertificate.codigo}</p>
            </div>
            <img src={selectedCertificate.imagen} alt={`Certificado auténtico de ${selectedCertificate.nombre}`} className="h-auto w-full rounded-xl border border-amber-200" />
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a href={selectedCertificate.imagen} download className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-3 font-bold text-white hover:bg-blue-600"><Download className="h-5 w-5" /> Descargar certificado</a>
              <button type="button" onClick={() => navigator.clipboard?.writeText(window.location.href)} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-blue-700 px-6 py-3 font-bold text-blue-700 hover:bg-blue-50"><QrCode className="h-5 w-5" /> Copiar enlace de verificación</button>
            </div>
          </div>
        </div>
      )}

      {/* Acceso permanente a orientación */}
      <button
        type="button"
        onClick={() => scrollToSection('contacto')}
        className="fixed bottom-5 right-4 z-40 inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-r from-blue-700 to-blue-600 px-4 py-3 text-sm font-bold text-white shadow-2xl transition-transform hover:scale-105 hover:from-blue-600 hover:to-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 sm:bottom-6 sm:right-6 sm:text-base"
        aria-label="Ir a la sección de contacto para solicitar orientación"
      >
        <MessageCircle className="h-5 w-5" />
        ¿Necesitas orientación?
      </button>

      {/* Galeria de Afiches - Lightbox */}
      {isGalleryOpen && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
          onClick={closeGallery}
        >
          {/* Boton cerrar */}
          <button
            className="absolute top-4 right-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10"
            onClick={closeGallery}
            aria-label="Cerrar galería"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Boton anterior */}
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10"
            aria-label="Afiche anterior"
            onClick={(e) => {
              e.stopPropagation();
              prevAfiche();
            }}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Boton siguiente */}
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10"
            aria-label="Afiche siguiente"
            onClick={(e) => {
              e.stopPropagation();
              nextAfiche();
            }}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          {/* Contenedor de la imagen */}
          <div
            className="max-w-4xl max-h-[85vh] w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img key={selectedAficheIndex} decoding="async"
              src={'/afiches/' + afichesList[selectedAficheIndex].file}
              alt={afichesList[selectedAficheIndex].title}
              className="poster-expanded max-w-full max-h-[70dvh] object-contain rounded-lg shadow-2xl"
            />
            <div className="mt-4 text-center">
              <p className="text-white text-lg font-bold">
                {afichesList[selectedAficheIndex].title}
              </p>
              <p className="text-white/60 text-sm mt-1">
                {selectedAficheIndex + 1} de {afichesList.length}
              </p>
            </div>
            <a
              href={'/afiches/' + afichesList[selectedAficheIndex].file}
              download={afichesList[selectedAficheIndex].file}
              className="mt-4 inline-flex items-center px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-full transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <Download className="w-4 h-4 mr-2" />
              Descargar afiche
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
