import React, { useEffect, useState, useRef } from 'react';
import Lenis from 'lenis';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Menu, X } from 'lucide-react';

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <div className="w-full flex flex-col bg-bg-dark text-text-light font-sans font-normal selection:bg-text-light selection:text-bg-dark relative">
      <Navbar />
      <main className="w-full">
        <HeroSection />
        <AboutSection />
        <MetodoSection />
        <TeamSection />
        <PracticeAreasSection />
        <CasosExitoSection />
        <VideosSection />
        <BlogSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

// ----------------------------------------------------------------------
// NAVBAR
// ----------------------------------------------------------------------
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: "Quién Soy", id: "quien-soy" },
    { name: "Servicios", id: "areas-de-practica" },
    { name: "Casos de Éxito", id: "casos-exito" },
    { name: "Vídeos", id: "videos" },
    { name: "Blog", id: "blog" },
    { name: "Contacto", id: "contacto" }
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 w-full z-50 transition-all duration-500 ease-in-out px-6 md:px-12 lg:px-16 py-6 md:py-8 flex items-start justify-between ${
          scrolled ? 'bg-bg-dark/95 backdrop-blur-md py-4 md:py-6' : 'bg-transparent'
        }`}
      >
        <div className="flex items-center gap-12 text-text-light">
          <a href="#" className="transition-opacity leading-none">
            <img src="/logotipo-sf.png" alt="Ros Pelegay Abogados" className="h-[40px] md:h-[50px] w-auto" />
          </a>
          <div className="hidden lg:flex flex-col gap-1 text-[12px] opacity-70 leading-[1.4] mt-1 font-light">
            <span>Zaragoza — 976 21 25 60</span>
            <span>guillermo@ros-pelegay.es</span>
          </div>
        </div>

        <ul className="hidden md:flex items-center gap-8 lg:gap-10 text-[14px] opacity-80 mt-1 font-light">
          {links.map((link, i) => (
            <motion.li
              key={link.id}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.3, duration: 0.5 }}
            >
              <a href={`#${link.id}`} className="hover:text-white transition-colors">{link.name}</a>
            </motion.li>
          ))}
        </ul>

        <button className="md:hidden text-text-light mt-1" onClick={() => setMobileMenuOpen(true)}>
          <Menu size={28} />
        </button>
      </motion.nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[60] bg-bg-dark flex flex-col justify-center items-center"
          >
            <button className="absolute top-8 right-6 text-text-light" onClick={() => setMobileMenuOpen(false)}>
              <X size={36} />
            </button>
            <ul className="flex flex-col items-center gap-10">
              {links.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-[32px] font-medium text-text-light hover:opacity-70 transition-opacity"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ----------------------------------------------------------------------
// HERO SECTION
// ----------------------------------------------------------------------
function HeroSection() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);

  return (
    <section className="relative pt-[160px] md:pt-[220px] pb-12 w-full flex flex-col min-h-screen">

      {/* H1 — full width */}
      <div className="px-6 md:px-12 lg:px-16 relative z-10 w-full mb-10 md:mb-16">
        <h1 className="text-text-light text-[clamp(48px,9vw,125px)] leading-[1.0] tracking-[-0.03em] font-medium w-full">
          <div className="overflow-hidden pb-1">
            <motion.span
              initial={{ y: 150 }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              Conseguir la indemnización
            </motion.span>
          </div>
          <div className="overflow-hidden pb-2">
            <motion.span
              initial={{ y: 150 }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              que te corresponde
            </motion.span>
          </div>
        </h1>
      </div>

      {/* Below H1: name+description LEFT | CTA button RIGHT (close together) */}
      <div className="px-6 md:px-12 lg:px-16 relative z-10 flex flex-col lg:flex-row lg:items-start lg:justify-start gap-8 lg:gap-16 mb-10 md:mb-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.75 }}
          className="flex flex-col gap-4 max-w-[600px]"
        >
          <p className="font-medium text-white/90 text-[20px] md:text-[24px]">
            Ros Pelegay Abogados
          </p>
          <p className="font-light text-text-light/70 text-[17px] md:text-[19px] leading-[1.6]">
            Soy especialista en reclamaciones de indemnización por accidentes de tráfico y laborales, con más de 30 años de experiencia en Aragón y toda España.
          </p>
        </motion.div>

        {/* CTA Card */}
        <motion.a
          href="#contacto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-4 bg-white/5 hover:bg-white/10 border border-white/15 hover:border-white/30 rounded-[28px] px-10 py-7 lg:min-w-[300px] lg:max-w-[380px] shrink-0 cursor-pointer transition-all duration-300 group shadow-2xl self-start"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#EEDC82]">
            CONSULTA GRATUITA
          </span>
          <p className="text-[18px] md:text-[20px] font-medium text-white leading-[1.3]">
            Cobramos cuando te indemnicen
          </p>
          <span className="text-[13px] font-light text-white/40 group-hover:text-white/70 transition-colors flex items-center gap-2 mt-1">
            Solicitar ahora <ArrowRight size={14} />
          </span>
        </motion.a>
      </div>

      {/* Hero Footer Meta */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.2 }}
        className="px-6 md:px-12 lg:px-16 flex flex-col sm:flex-row justify-between sm:items-end z-20 mb-8 text-[13px] md:text-[14px] opacity-70 font-light gap-4"
      >
        <p className="max-w-[450px]">
          Más de 30 años de experiencia — Independiente de las compañías de seguros
        </p>
        <div className="flex flex-col items-start sm:items-center gap-2 cursor-pointer transition-opacity" onClick={() => window.scrollTo({top: window.innerHeight, behavior: 'smooth'})}>
          <span>↓ Desplazarse Abajo</span>
        </div>
      </motion.div>

      {/* Hero Image */}
      <div className="w-full mt-auto relative z-10 shrink-0 px-0">
        <div className="w-full h-[70vh] md:h-[100vh] overflow-hidden relative">
          <motion.img
            style={{ y }}
            src="/cabecera.jpg"
            className="w-full h-[120%] object-cover object-center absolute top-[-10%]"
            alt="Ros Pelegay Abogados — Despacho en Zaragoza"
          />
        </div>
      </div>
    </section>
  );
}

// ----------------------------------------------------------------------
// ABOUT SECTION
// ----------------------------------------------------------------------
function AboutSection() {
  const containerRef = useRef(null);

  return (
    <section id="quienes-somos" ref={containerRef} className="relative bg-bg-dark text-text-light px-6 md:px-12 lg:px-16 py-24 md:py-32 z-30">
      <div className="w-full flex flex-col">

        <RevealText>
          <h2 className="text-[32px] md:text-[44px] leading-[1.2] font-medium tracking-tight max-w-[900px] mb-12 md:mb-20">
            Soy abogado especializado en accidentes, independiente de las compañías de seguros, con más de 30 años de experiencia a tu servicio.
          </h2>
        </RevealText>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 text-[16px] md:text-[18px] leading-[1.6] opacity-70 font-light max-w-[1000px]">
          <p>Soy Guillermo Ros Pelegay, abogado especializado en reclamaciones de indemnización por accidentes de tráfico y laborales. Soy independiente de las compañías de seguros — no trabajo para ninguna de ellas — y mi único objetivo es conseguir la indemnización que te corresponde. También me encargo de indemnizaciones por caídas, negligencias y responsabilidad civil.</p>
          <p>Cuento con experiencia en el ejercicio de la abogacía desde el año 1995 y con la colaboración de médicos y peritos especialistas para reclamar la indemnización en materia de valoración del daño corporal, reconstrucción de accidentes y prevención de riesgos laborales. Atiendo casos en toda España, desplazándome donde sea necesario.</p>
        </div>

        {/* 4 Info Blocks from the original web */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 w-full mt-20 md:mt-32">
          <InfoBox
            num="01"
            title="Consulta gratuita"
            desc="Son gratuitas las consultas que me hagas tras sufrir el accidente. Te atenderé yo directamente."
          />
          <InfoBox
            num="02"
            title="Cobro cuando te indemnicen"
            desc="En las reclamaciones por accidentes, cobro cuando te indemnicen. Sin honorarios por adelantado."
          />
          <InfoBox
            num="03"
            title="Mis honorarios"
            desc="Los honorarios que cobro son un porcentaje de la indemnización que consiga para ti."
          />
          <InfoBox
            num="04"
            title="Mi objetivo"
            desc="Mi interés es el tuyo: conseguir la indemnización que te corresponde con la máxima cuantía posible."
          />
        </div>

      </div>
    </section>
  );
}

function InfoBox({ num, title, desc }: { num: string, title: string, desc: string }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 md:p-10 flex flex-col hover:bg-white/10 transition-colors">
      <div className="text-[13px] font-bold uppercase tracking-widest opacity-30 mb-6">{num}</div>
      <div className="text-[20px] md:text-[22px] font-medium mb-4 leading-[1.3]">{title}</div>
      <div className="text-[15px] md:text-[16px] opacity-60 font-light leading-[1.6] flex-1">{desc}</div>
    </div>
  );
}

// ----------------------------------------------------------------------
// MÉTODO DE TRABAJO SECTION
// ----------------------------------------------------------------------
function MetodoSection() {
  const pasos = [
    {
      num: "01",
      title: "Primer contacto",
      desc: "En el primer contacto telefónico te atenderé yo directamente como abogado especialista en accidentes. Te informaré gratuitamente sobre qué hacer en las primeras horas tras el accidente, resolviendo tus dudas. Atiendo telefónicamente los siete días de la semana."
    },
    {
      num: "02",
      title: "Primera reunión",
      desc: "Me reuniré contigo gratuitamente en el despacho para ampliar la información sobre el accidente, examinar la documentación e informarte del proceso a seguir en la reclamación. Te informaré de las condiciones económicas de mis servicios para la firma de la hoja de encargo."
    },
    {
      num: "03",
      title: "La rehabilitación",
      desc: "Te informo sobre los hospitales y centros de fisioterapia que puedes elegir para rehabilitarte con cargo a la compañía de seguro. Asimismo te aconsejo cómo actuar si la compañía de seguros te corta las sesiones de rehabilitación."
    },
    {
      num: "04",
      title: "La reclamación",
      desc: "Finalizada la rehabilitación, inicio el proceso de reclamación de la indemnización. Te indicaré los médicos forenses y peritos valoradores del daño corporal para defender tu valoración. Si no conseguimos un acuerdo, te informaré sobre la vía judicial."
    }
  ];

  return (
    <section className="px-6 md:px-12 lg:px-16 py-24 md:py-32 border-t border-white/10">
      <div className="w-full mb-16 md:mb-20">
        <span className="text-[12px] uppercase tracking-widest opacity-60 font-bold block mb-4">Proceso</span>
        <RevealText>
          <h2 className="text-[44px] md:text-[60px] lg:text-[76px] tracking-tight leading-[1.1] font-medium">
            Mi método de trabajo
          </h2>
        </RevealText>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 w-full">
        {pasos.map((paso, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex gap-6 p-8 md:p-10 bg-white/5 border border-white/10 rounded-[28px] hover:bg-white/8 transition-colors"
          >
            <div className="text-[13px] font-bold uppercase tracking-widest opacity-30 shrink-0 pt-1">{paso.num}</div>
            <div className="flex flex-col gap-3">
              <h3 className="text-[22px] md:text-[26px] font-medium tracking-tight leading-tight">{paso.title}</h3>
              <p className="text-[15px] md:text-[17px] opacity-70 font-light leading-[1.65]">{paso.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ----------------------------------------------------------------------
// TEAM SECTION — "Quién Soy"
// ----------------------------------------------------------------------
function TeamSection() {
  const member = {
    name: "Guillermo Ros Pelegay",
    role: "Abogado Titular — Responsabilidad Civil y Seguros",
    email: "guillermo@ros-pelegay.es",
    phone: "976 21 25 60",
    img: "/equipo.jpg",
    bio: "Soy abogado colegiado del Real e Ilustre Colegio de Abogados de Zaragoza con ejercicio profesional desde 1995. Estoy especializado en reclamaciones de indemnización por accidentes de tráfico, accidentes laborales y responsabilidad civil. Defiendo los intereses de los afectados con independencia total de las compañías de seguros y con la colaboración de médicos y peritos especialistas en valoración del daño corporal."
  };

  return (
    <section id="quien-soy" className="px-6 md:px-12 lg:px-16 pb-24 md:pb-40 w-full flex flex-col gap-6 md:gap-8">

      <div className="w-full mb-10 md:mb-16">
        <h2 className="text-[44px] md:text-[60px] lg:text-[76px] tracking-tight leading-[1.1] mb-6 font-medium">Quién Soy</h2>
        <p className="text-[17px] md:text-[19px] opacity-70 font-light leading-[1.6] max-w-[800px]">
          Soy Guillermo Ros Pelegay, incorporado al Real e Ilustre Colegio de Abogados de Zaragoza. Con más de 30 años de ejercicio profesional, cuento con una dilatada experiencia en la reclamación de indemnizaciones por accidentes de tráfico y laborales, habiendo conseguido indemnizaciones en casos con fallecidos y graves lesionados, incluidas lesiones medulares y amputaciones.
        </p>
      </div>

      <div className="bg-accent/40 border-2 border-white/5 rounded-[28px] md:rounded-[36px] p-4 md:p-6 flex flex-col lg:flex-row gap-6 md:gap-12 items-stretch w-full max-w-[1240px] mx-auto hover:bg-accent/60 transition-colors duration-500">

        <div className="w-full lg:w-[360px] shrink-0 rounded-[20px] overflow-hidden">
          <img src={member.img} alt={member.name} className="w-full h-[420px] lg:h-full min-h-[420px] object-cover object-top" />
        </div>

        <div className="flex flex-col flex-1 py-4 md:py-8 pr-4 md:pr-10">
          <h3 className="text-[32px] md:text-[44px] font-light tracking-tight mb-1">{member.name}</h3>
          <p className="text-[15px] md:text-[17px] opacity-70 mb-10 md:mb-12 font-light">{member.role}</p>

          <div className="text-[11px] md:text-[12px] opacity-60 uppercase tracking-widest mb-10 md:mb-16 flex flex-col gap-3">
            <span className="flex items-center gap-4">
              <span className="w-[65px] md:w-[75px] shrink-0 font-medium">CORREO:</span>
              <span className="font-light tracking-normal lowercase text-[14px] md:text-[15px] opacity-100 text-white">{member.email}</span>
            </span>
            <span className="flex items-center gap-4">
              <span className="w-[65px] md:w-[75px] shrink-0 font-medium">TELÉFONO:</span>
              <span className="font-light tracking-normal text-[14px] md:text-[15px] opacity-100 text-white">{member.phone}</span>
            </span>
          </div>

          <div className="flex flex-col sm:flex-row mt-auto gap-4 sm:gap-6 lg:gap-14">
            <span className="text-[11px] md:text-[12px] font-medium tracking-widest uppercase opacity-60 pt-1 shrink-0 sm:w-[65px] md:w-[75px]">SOBRE</span>
            <p className="text-[15px] md:text-[17px] opacity-80 leading-[1.6] font-light max-w-[650px]">
              {member.bio}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ----------------------------------------------------------------------
// PRACTICE AREAS SECTION
// ----------------------------------------------------------------------
function PracticeAreasSection() {
  const areas = [
    {
      title: "Accidentes de Tráfico",
      items: [
        "Reclamación de indemnización para conductor, pasajero, peatón y sus familiares",
        "Elección libre del centro médico de rehabilitación con cargo a la compañía de seguros",
        "Sin honorarios por adelantado: cobro exclusivamente cuando te indemnicen",
        "Posibilidad de defensa jurídica gratuita mediante seguro de circulación o de hogar"
      ]
    },
    {
      title: "Accidentes Laborales",
      items: [
        "Reclamación de indemnización de daños y perjuicios por falta de medidas de seguridad laboral",
        "Reclamación de recargo de prestaciones de Seguridad Social contra la empresa",
        "Solicitud de indemnización de convenio por incapacidades laborales permanentes",
        "Procedimiento de incapacidad laboral permanente y defensa ante despidos post-accidente"
      ]
    },
    {
      title: "Indemnizaciones y Responsabilidad Civil",
      items: [
        "Caídas en establecimientos públicos, vía pública, autobús urbano y centros comerciales",
        "Negligencias médico-sanitarias y responsabilidad civil profesional",
        "Incumplimientos contractuales y reclamación de pólizas de seguro",
        "Actuación en toda España con colaboración de médicos y peritos especialistas"
      ]
    },
  ];

  return (
    <section id="areas-de-practica" className="px-6 md:px-12 lg:px-16 pt-24 md:pt-32 pb-32 flex flex-col gap-16 lg:gap-20 border-t border-white/10">

      <div className="w-full">
        <h2 className="text-[44px] md:text-[60px] lg:text-[76px] tracking-tight leading-[1.1] mb-8 font-medium">Mis Servicios</h2>
        <p className="text-[17px] md:text-[19px] opacity-70 font-light leading-[1.6] max-w-[700px]">
          Especializado en reclamaciones de indemnización por accidentes, trabajo con independencia total de las compañías de seguros para defender tus intereses en toda España.
        </p>
      </div>

      <div className="w-full flex flex-col gap-6">
        {areas.map((area, i) => (
          <div key={i} className="flex flex-col md:flex-row gap-8 md:gap-12 p-8 md:p-14 bg-white/5 border border-white/10 rounded-[32px] hover:bg-white/10 transition-colors group">
            <div className="text-[13px] md:text-[14px] uppercase tracking-widest opacity-50 shrink-0 md:w-1/4 pt-2 font-bold">
              0{i + 1} /// {area.title}
            </div>
            <div className="flex-1">
              <h3 className="text-[28px] md:text-[40px] font-medium tracking-tight mb-8 leading-tight">{area.title}</h3>
              <div className="flex flex-col gap-5">
                {area.items.map((item, idx) => (
                  <p key={idx} className="text-[17px] md:text-[19px] opacity-70 font-light leading-[1.6]">{item}</p>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ----------------------------------------------------------------------
// CASOS DE ÉXITO SECTION
// ----------------------------------------------------------------------
function CasosExitoSection() {
  const casos = [
    {
      amount: "1.668.750 €",
      category: "TRÁFICO",
      label: "Lesión medular traumática",
      description: "Indemnización a un gran lesionado por sufrir una lesión medular traumática (paraplejia D6-D10) causada en accidente de tráfico en Teruel."
    },
    {
      amount: "1.356.000 €",
      category: "TRÁFICO",
      label: "Lesión medular traumática",
      description: "Indemnización a un gran lesionado por sufrir una lesión medular traumática (paraplejia D6-D10) causada en accidente de tráfico en Madrid."
    },
    {
      amount: "381.768 €",
      category: "LABORAL",
      label: "Fallecimiento en accidente laboral",
      description: "Indemnización por el fallecimiento de trabajador en accidente por atrapamiento en molde de prefabricado industrial de hormigón en Teruel. Se declaró la responsabilidad de la empresa por falta de medidas de seguridad."
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextCaso = () => setCurrentIndex((prev) => (prev + 1) % casos.length);
  const prevCaso = () => setCurrentIndex((prev) => (prev - 1 + casos.length) % casos.length);

  return (
    <section id="casos-exito" className="px-6 md:px-12 lg:px-16 py-24 md:py-40 border-t border-white/10">
      <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
        <div className="lg:w-[35%] shrink-0">
          <span className="text-[12px] uppercase tracking-widest opacity-60 font-bold block mb-4">Resultados reales</span>
          <h2 className="text-[44px] md:text-[64px] tracking-tight leading-[1.1] font-medium mt-4">
            Casos de<br/>Éxito
          </h2>
          <p className="text-[16px] md:text-[18px] opacity-70 font-light leading-[1.6] mt-8 max-w-[400px]">
            Algunas de las indemnizaciones que he conseguido para mis clientes. Cada caso es único; estos resultados reflejan mi experiencia y compromiso en la defensa de tus derechos.
          </p>
        </div>

        <div className="lg:w-[65%] flex flex-col w-full relative">
          <div className="bg-[#EBECE8] text-text-dark rounded-[40px] p-8 md:p-14 flex flex-col shadow-lg gap-8 relative overflow-hidden min-h-[380px] md:min-h-[340px]">

            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col flex-1 gap-5"
              >
                <div className="flex items-center gap-4">
                  <span className="inline-block bg-text-dark text-[#EBECE8] text-[11px] uppercase tracking-widest font-bold px-4 py-2 rounded-full shrink-0">
                    {casos[currentIndex].category}
                  </span>
                  <span className="text-[13px] opacity-60 font-medium uppercase tracking-widest">
                    {casos[currentIndex].label}
                  </span>
                </div>
                <p className="text-[52px] md:text-[72px] leading-[1.0] font-medium tracking-tight">
                  {casos[currentIndex].amount}
                </p>
                <p className="text-[17px] md:text-[19px] leading-[1.5] opacity-70 font-light max-w-[600px]">
                  {casos[currentIndex].description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex gap-3 mt-2 z-10 relative">
              <button onClick={prevCaso} className="w-12 h-12 rounded-full border border-text-dark/20 flex items-center justify-center opacity-50 hover:opacity-100 transition-opacity cursor-pointer"><ArrowLeft size={18}/></button>
              <button onClick={nextCaso} className="w-12 h-12 rounded-full bg-text-dark text-[#EBECE8] flex items-center justify-center shadow-lg hover:bg-[#2C1010] transition-colors cursor-pointer"><ArrowRight size={18}/></button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

// ----------------------------------------------------------------------
// VÍDEOS SECTION
// ----------------------------------------------------------------------
function VideosSection() {
  const videos = [
    { id: "FaVM8xzNJTY", title: "Vídeo informativo — Accidentes y reclamaciones" },
    { id: "djPicabiQ2Q", title: "Vídeo informativo — Accidentes y reclamaciones" },
    { id: "y0Hay-Gp9uw", title: "Vídeo informativo — Accidentes y reclamaciones" },
    { id: "qMRA-oRtJsk", title: "Vídeo informativo — Accidentes y reclamaciones" },
  ];

  return (
    <section id="videos" className="px-6 md:px-12 lg:px-16 py-24 md:py-40 border-t border-white/10">
      <div className="w-full flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-24">
        <div>
          <span className="text-[12px] uppercase tracking-widest opacity-60 font-bold block mb-4">Canal</span>
          <h2 className="text-[44px] md:text-[64px] tracking-tight leading-[1.1] font-medium">
            Mis Vídeos
          </h2>
        </div>
        <button className="text-[14px] font-medium underline underline-offset-4 opacity-40 cursor-default" disabled>
          Ver todos los vídeos
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 w-full">
        {videos.map((video) => (
          <motion.div
            key={video.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-[18px] overflow-hidden border border-white/10 bg-white/5 aspect-video"
          >
            <iframe
              src={`https://www.youtube.com/embed/${video.id}?rel=0&modestbranding=1`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ----------------------------------------------------------------------
// BLOG SECTION
// ----------------------------------------------------------------------
function BlogSection() {
  const allPosts = [
    {
      title: "Accidente de tráfico sin parte amistoso: ¿se puede reclamar igual?",
      date: "09 Mar, 2026",
      readTime: "5 min lectura",
      img: "/blog-1.jpg",
      category: "trafico"
    },
    {
      title: "¿Son fiables los seguros clásicos? Análisis legal y práctico",
      date: "24 Nov, 2025",
      readTime: "6 min lectura",
      img: "/blog-2.jpg",
      category: "trafico"
    },
    {
      title: "La Importancia de los Informes Médicos para Obtener una Indemnización por Accidente Laboral",
      date: "23 Oct, 2025",
      readTime: "5 min lectura",
      img: "/blog-3.jpg",
      category: "laboral"
    },
    {
      title: "¿Has sufrido una caída desde un andamio o tejado en el trabajo?",
      date: "05 May, 2025",
      readTime: "5 min lectura",
      img: "/blog-4.jpg",
      category: "laboral"
    }
  ];

  const [activeFilter, setActiveFilter] = useState<'todos' | 'trafico' | 'laboral'>('todos');

  const filteredPosts = activeFilter === 'todos'
    ? allPosts
    : allPosts.filter(p => p.category === activeFilter);

  const gridCols = filteredPosts.length === 4
    ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
    : "grid-cols-1 sm:grid-cols-2";

  const filters: { key: 'todos' | 'trafico' | 'laboral'; label: string }[] = [
    { key: 'todos', label: 'TODOS' },
    { key: 'trafico', label: 'TRÁFICO' },
    { key: 'laboral', label: 'LABORAL' },
  ];

  return (
    <section id="blog" className="bg-bg-dark text-text-light px-6 md:px-12 lg:px-16 py-24 md:py-40 border-t border-white/10">
      <div className="w-full flex flex-col md:flex-row md:items-end justify-between gap-8 mb-10 md:mb-16">
        <div>
          <span className="text-[12px] uppercase tracking-widest opacity-60 font-bold block mb-4">Publicaciones</span>
          <h2 className="text-[44px] md:text-[64px] tracking-tight leading-[1.1] font-medium">Mi Blog</h2>
        </div>
        <button className="text-[14px] font-medium underline underline-offset-4 opacity-40 cursor-default" disabled>
          Ver todas las publicaciones
        </button>
      </div>

      {/* Category filter */}
      <div className="flex gap-3 mb-12 md:mb-16">
        {filters.map(f => (
          <button
            key={f.key}
            onClick={() => setActiveFilter(f.key)}
            className={`px-5 py-2 rounded-full text-[12px] font-bold uppercase tracking-widest transition-all duration-200 ${
              activeFilter === f.key
                ? 'bg-text-light text-bg-dark'
                : 'bg-white/5 text-text-light/60 hover:bg-white/10 hover:text-text-light/80 border border-white/10'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className={`grid ${gridCols} gap-6 md:gap-8 w-full`}>
        {filteredPosts.map((post, i) => (
          <motion.div
            key={post.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.07 }}
            className="flex flex-col group cursor-pointer"
          >
            <div className="w-full h-[200px] md:h-[240px] rounded-[20px] overflow-hidden mb-6 relative">
              <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute top-3 left-3 bg-bg-dark/80 backdrop-blur-sm text-text-light px-3 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-bold">
                {post.readTime}
              </div>
            </div>
            <div className="flex gap-4 items-center text-[12px] opacity-60 mb-3 font-medium uppercase tracking-widest">
              <span>{post.date}</span>
            </div>
            <h3 className="text-[16px] md:text-[18px] leading-[1.4] font-light group-hover:opacity-80 transition-opacity">
              {post.title}
            </h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ----------------------------------------------------------------------
// CONTACT SECTION
// ----------------------------------------------------------------------
function ContactSection() {
  return (
    <section id="contacto" className="bg-bg-light text-text-dark rounded-t-[60px] md:rounded-t-[80px] mt-10 md:mt-20 pt-24 md:pt-40 px-6 md:px-12 lg:px-16 flex flex-col relative pb-24 md:pb-40">

      <div className="max-w-[1400px] mx-auto w-full z-10 flex flex-col lg:flex-row gap-16 lg:gap-32">

        <div className="flex-1 flex flex-col text-[14px] md:text-[16px] font-medium pt-4 pb-0 lg:pb-20 justify-between order-2 lg:order-1">
           <div>
             <div className="hidden lg:flex bg-text-dark/10 w-fit rounded-full px-5 py-3 mb-10">
               <span className="w-5 h-5 rounded-full border border-text-dark bg-transparent"></span>
             </div>
             <div className="flex flex-col gap-10 md:gap-12 opacity-80">
                <div>
                  <span className="opacity-60 uppercase text-[11px] md:text-[12px] tracking-widest block mb-2 font-bold">↳ CORREO</span>
                  guillermo@ros-pelegay.es
                </div>
                <div>
                  <span className="opacity-60 uppercase text-[11px] md:text-[12px] tracking-widest block mb-2 font-bold">↳ TELÉFONO ZARAGOZA</span>
                  976 21 25 60
                </div>
                <div>
                  <span className="opacity-60 uppercase text-[11px] md:text-[12px] tracking-widest block mb-2 font-bold">↳ TELÉFONO HUESCA</span>
                  974 04 29 27
                </div>
                <div>
                  <span className="opacity-60 uppercase text-[11px] md:text-[12px] tracking-widest block mb-2 font-bold">↳ DIRECCIÓN</span>
                  Ros Pelegay Abogados<br/>C. del Coso, 67, Escalera 1ª, 2ª H<br/>Casco Antiguo, 50001 Zaragoza
                </div>
             </div>
           </div>
        </div>

        <div className="flex-[2] order-1 lg:order-2">
          <h2 className="text-[44px] md:text-[72px] tracking-tight leading-[1.1] font-medium mb-6">Solicita una<br className="hidden md:block"/> Consulta Gratuita</h2>
          <p className="text-[17px] md:text-[20px] opacity-70 font-light leading-[1.6] mb-16 max-w-[650px]">
            Contáctame para resolver tus dudas sin compromiso. Las consultas son gratuitas y te atenderé yo directamente como abogado especialista en accidentes. Atiendo telefónicamente los siete días de la semana.
          </p>

          <form className="flex flex-col gap-10 max-w-[800px]" onSubmit={e => e.preventDefault()}>
            <div className="flex flex-col border-b border-text-dark/20 pb-3">
               <label className="text-[11px] md:text-[12px] uppercase tracking-widest opacity-60 font-bold mb-3">Nombre*</label>
               <input type="text" placeholder="Escribe tu nombre completo" className="bg-transparent text-[16px] md:text-[18px] outline-none placeholder:text-text-dark/30 font-light pb-2 font-sans" />
            </div>
            <div className="flex flex-col border-b border-text-dark/20 pb-3">
               <label className="text-[11px] md:text-[12px] uppercase tracking-widest opacity-60 font-bold mb-3">Teléfono*</label>
               <input type="tel" placeholder="Escribe tu teléfono de contacto" className="bg-transparent text-[16px] md:text-[18px] outline-none placeholder:text-text-dark/30 font-light pb-2 font-sans" />
            </div>
            <div className="flex flex-col border-b border-text-dark/20 pb-3">
               <label className="text-[11px] md:text-[12px] uppercase tracking-widest opacity-60 font-bold mb-3">Correo Electrónico*</label>
               <input type="email" placeholder="Escribe tu correo electrónico" className="bg-transparent text-[16px] md:text-[18px] outline-none placeholder:text-text-dark/30 font-light pb-2 font-sans" />
            </div>
            <div className="flex flex-col border-b border-text-dark/20 pb-3">
               <label className="text-[11px] md:text-[12px] uppercase tracking-widest opacity-60 font-bold mb-3">Mensaje*</label>
               <input type="text" placeholder="Cuéntame brevemente qué te ha ocurrido" className="bg-transparent text-[16px] md:text-[18px] outline-none placeholder:text-text-dark/30 font-light pb-2 font-sans" />
            </div>

            <button className="bg-text-dark text-white rounded-full py-4 px-10 text-[12px] md:text-[14px] uppercase tracking-widest font-bold w-fit mt-12 md:mt-16 hover:bg-[#2C1010] transition-colors shadow-xl">
              SOLICITAR CONSULTA GRATUITA
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

// ----------------------------------------------------------------------
// FOOTER
// ----------------------------------------------------------------------
function Footer() {
  return (
    <footer className="bg-bg-dark text-text-light pt-12 md:pt-20 px-6 md:px-12 lg:px-16 flex flex-col relative overflow-hidden h-[400px] md:h-[600px] border-t border-white/10">

      <div className="max-w-[1400px] mx-auto w-full z-10 flex flex-col md:flex-row justify-between gap-8 mb-20 relative text-[14px] md:text-[16px] opacity-80 font-light">
        <div className="flex flex-col gap-2">
          <span className="font-medium mb-2 uppercase text-[11px] tracking-widest opacity-50">Explorar</span>
          <a href="#quien-soy" className="hover:opacity-100 transition-opacity">Quién Soy</a>
          <a href="#areas-de-practica" className="hover:opacity-100 transition-opacity">Servicios</a>
          <a href="#blog" className="hover:opacity-100 transition-opacity">Blog</a>
        </div>
        <div className="flex flex-col gap-2">
          <span className="font-medium mb-2 uppercase text-[11px] tracking-widest opacity-50">Legal</span>
          <a href="https://ros-pelegay.es/aviso-legal/" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity">Aviso Legal</a>
          <a href="https://ros-pelegay.es/politica-de-privacidad/" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity">Política de Privacidad</a>
          <a href="https://ros-pelegay.es/politica-de-cookies/" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity">Política de Cookies</a>
        </div>
        <div className="flex flex-col gap-2">
          <span className="font-medium mb-2 uppercase text-[11px] tracking-widest opacity-50">Social</span>
          <a href="https://twitter.com/rospelegayabogados" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity">Twitter / X</a>
          <a href="https://facebook.com/rospelegayabogados" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity">Facebook</a>
          <a href="https://instagram.com/rospelegayabogados" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity">Instagram</a>
          <a href="https://tiktok.com/@rospelegayabogados" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity">TikTok</a>
        </div>
      </div>

      <div className="absolute bottom-[20px] md:bottom-[40px] left-0 w-full overflow-hidden flex justify-center pointer-events-none px-6">
        <h2 className="text-[clamp(100px,28vw,420px)] leading-[0.7] font-medium tracking-tight text-white opacity-5 whitespace-nowrap -mb-[2vw]">
          Ros Pelegay.
        </h2>
      </div>

      <div className="absolute bottom-6 left-6 right-6 flex flex-col md:flex-row justify-center lg:justify-between items-center text-[12px] opacity-40 z-20 font-medium">
        <span>© {new Date().getFullYear()} Ros Pelegay Abogados. Todos los derechos reservados.</span>
      </div>
    </footer>
  );
}

// ----------------------------------------------------------------------
// UTILS
// ----------------------------------------------------------------------
function RevealText({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) {
  return (
    <div className="overflow-hidden">
      <motion.div
        initial={{ y: "100%" }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
