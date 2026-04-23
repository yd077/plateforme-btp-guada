/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, Upload, ChevronRight, CheckCircle2 } from 'lucide-react';

// --- Components ---

const Logo = ({ light = false }: { light?: boolean }) => (
  <div className="flex items-center gap-3">
    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${light ? 'bg-white text-emerald' : 'bg-emerald text-white'} shadow-lg`}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 3L2 8V16L12 21L22 16V8L12 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 8V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
    <div className="flex flex-col leading-none">
      <span className={`font-serif font-bold text-xl tracking-tight ${light ? 'text-white' : 'text-midnight'}`}>BTP <span className={light ? 'text-white/70' : 'text-emerald'}>Guadeloupe</span></span>
      <span className={`text-[9px] uppercase tracking-[0.2em] font-bold ${light ? 'text-white/50' : 'text-midnight/40'}`}>L'excellence du chantier</span>
    </div>
  </div>
);

const HeroSlideshow = () => {
  const images = [
    "https://www.antillesexception.com/var/exv/storage/images/_aliases/hero1920x1280/media/images/villas/guadeloupe/gpsf102-villa-anse-des-rochers/location-villa-guadeloupe-4-chambres-proximite-plage/39178141-4-fre-FR/Location-villa-Guadeloupe-4-chambres-proximite-plage.jpg",
    "https://resize.elle.fr/original/var/plain_site/storage/images/deco/reportages/hotels-design/une-villa-paradisiaque-en-guadeloupe/72583981-1-fre-FR/Une-villa-paradisiaque-en-Guadeloupe.jpg",
    "https://a-s-peinture.com/wp-content/uploads/2020/12/IMG_7944.png"
  ];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-midnight">
      <AnimatePresence initial={false}>
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center ken-burns"
            style={{ backgroundImage: `url(${images[index]})` }}
          />
          {/* Enhanced Overlay for better text contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-midnight/90 via-midnight/60 to-midnight/95" />
          <div className="absolute inset-0 bg-midnight/20 backdrop-brightness-75" />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

const CountUp = ({ end, suffix = "" }: { end: number, suffix?: string }) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) setHasStarted(true);
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;
    let start = 0;
    const duration = 2000;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [hasStarted, end]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
};

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  key?: React.Key;
}

const Reveal = ({ children, className = "", stagger = 0 }: RevealProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) setIsActive(true);
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${isActive ? 'active' : ''} ${stagger ? `stagger-${stagger}` : ''} ${className}`}>
      {children}
    </div>
  );
};

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [view, setView] = useState<'home' | 'search' | 'profile' | 'booking-success' | 'submit-project' | 'contact-artisan'>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArtisan, setSelectedArtisan] = useState<any>(null);
  const [projectStep, setProjectStep] = useState(1);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = () => {
    setView('search');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewProfile = (artisan: any) => {
    setSelectedArtisan(artisan);
    setView('profile');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBooking = () => {
    setView('contact-artisan');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const mockResults = [
    {
      id: 1,
      name: "Jean-Pierre Durand",
      specialty: "Maçonnerie & Gros Œuvre",
      rating: 4.9,
      reviews: 124,
      location: "Saint-François",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=400",
      verified: true
    },
    {
      id: 2,
      name: "Marie-Line Gauthier",
      specialty: "Architecture d'Intérieur",
      rating: 5.0,
      reviews: 89,
      location: "Le Gosier",
      image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&q=80&w=400",
      verified: true
    },
    {
      id: 3,
      name: "Sébastien Hoarau",
      specialty: "Électricité & Domotique",
      rating: 4.8,
      reviews: 210,
      location: "Basse-Terre",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
      verified: true
    },
    {
      id: 4,
      name: "Lucie Belrose",
      specialty: "Peinture & Décoration",
      rating: 4.7,
      reviews: 56,
      location: "Baie-Mahault",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
      verified: false
    },
    {
      id: 5,
      name: "Thomas Valery",
      specialty: "Plomberie & Sanitaire",
      rating: 4.9,
      reviews: 142,
      location: "Sainte-Anne",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
      verified: true
    },
    {
      id: 6,
      name: "Karine Desrosiers",
      specialty: "Paysagiste & Piscines",
      rating: 4.8,
      reviews: 73,
      location: "Deshaies",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400",
      verified: true
    }
  ];

  if (view === 'submit-project') {
    return (
      <div className="min-h-screen bg-soft-white selection:bg-emerald selection:text-white">
        <nav className="fixed top-0 left-0 w-full z-50 glass-dark py-4 shadow-2xl px-4 md:px-8">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div onClick={() => setView('home')} className="cursor-pointer">
              <Logo light={true} />
            </div>
            <button 
              onClick={() => setView('home')}
              className="text-white/60 hover:text-white transition-colors text-sm font-medium flex items-center gap-2"
            >
              <span className="text-xl">✕</span> Fermer
            </button>
          </div>
        </nav>

        <main className="pt-32 pb-20 px-4 md:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-[2.5rem] shadow-premium border border-midnight/5 overflow-hidden">
              {/* Progress Bar */}
              <div className="h-2 bg-midnight/5 flex">
                <div 
                  className="h-full bg-emerald transition-all duration-500" 
                  style={{ width: `${(projectStep / 3) * 100}%` }}
                />
              </div>

              <div className="p-8 md:p-12">
                {projectStep === 1 && (
                  <Reveal>
                    <span className="text-emerald font-bold text-[10px] uppercase tracking-[0.3em] mb-4 block">Étape 01/03</span>
                    <h2 className="text-3xl md:text-4xl font-serif text-midnight mb-8">Quel est votre <span className="italic text-emerald">projet ?</span></h2>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                      {['Rénovation Totale', 'Construction Neuve', 'Extension', 'Aménagement Extérieur', 'Plomberie / Élec', 'Autre'].map((type) => (
                        <button 
                          key={type}
                          onClick={() => setProjectStep(2)}
                          className="p-6 rounded-2xl border border-midnight/5 hover:border-emerald hover:bg-emerald/5 text-left transition-all group"
                        >
                          <div className="font-medium text-midnight group-hover:text-emerald mb-1">{type}</div>
                          <div className="text-xs text-midnight/40">Sélectionner ce type</div>
                        </button>
                      ))}
                    </div>
                  </Reveal>
                )}

                {projectStep === 2 && (
                  <Reveal>
                    <span className="text-emerald font-bold text-[10px] uppercase tracking-[0.3em] mb-4 block">Étape 02/03</span>
                    <h2 className="text-3xl md:text-4xl font-serif text-midnight mb-8">Détails du <span className="italic text-emerald">chantier</span></h2>
                    
                    <div className="space-y-6 mb-10">
                      <div>
                        <label className="block text-[10px] uppercase tracking-widest text-midnight/40 font-bold mb-3">Description des travaux</label>
                        <textarea 
                          placeholder="Décrivez votre projet en quelques mots..."
                          className="w-full bg-soft-white border border-midnight/5 rounded-2xl p-6 text-midnight focus:ring-2 focus:ring-emerald/20 focus:outline-none min-h-[150px]"
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-[10px] uppercase tracking-widest text-midnight/40 font-bold mb-3">Budget estimé</label>
                          <select className="w-full bg-soft-white border border-midnight/5 rounded-2xl px-6 py-4 text-midnight focus:outline-none appearance-none cursor-pointer">
                            <option>Moins de 5 000€</option>
                            <option>5 000€ - 20 000€</option>
                            <option>20 000€ - 50 000€</option>
                            <option>Plus de 50 000€</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase tracking-widest text-midnight/40 font-bold mb-3">Localisation</label>
                          <input 
                            type="text" 
                            placeholder="Ville (ex: Saint-François)"
                            className="w-full bg-soft-white border border-midnight/5 rounded-2xl px-6 py-4 text-midnight focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="p-8 border-2 border-dashed border-midnight/5 rounded-2xl text-center hover:border-emerald/30 transition-colors cursor-pointer group">
                        <Upload className="mx-auto h-8 w-8 text-midnight/20 group-hover:text-emerald transition-colors mb-4" />
                        <div className="text-sm text-midnight/60 font-medium">Ajouter des photos ou plans</div>
                        <div className="text-[10px] text-midnight/30 mt-1">Format JPG, PNG ou PDF (max 10MB)</div>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <button 
                        onClick={() => setProjectStep(1)}
                        className="flex-1 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest text-midnight/40 hover:text-midnight transition-colors"
                      >
                        Retour
                      </button>
                      <button 
                        onClick={() => setProjectStep(3)}
                        className="flex-[2] bg-midnight text-white py-4 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-emerald transition-all flex items-center justify-center gap-2"
                      >
                        Continuer <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </Reveal>
                )}

                {projectStep === 3 && (
                  <Reveal>
                    <span className="text-emerald font-bold text-[10px] uppercase tracking-[0.3em] mb-4 block">Étape 03/03</span>
                    <h2 className="text-3xl md:text-4xl font-serif text-midnight mb-8">Vos <span className="italic text-emerald">coordonnées</span></h2>
                    
                    <div className="space-y-6 mb-10">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-[10px] uppercase tracking-widest text-midnight/40 font-bold mb-3">Nom complet</label>
                          <input 
                            type="text" 
                            placeholder="Jean Dupont"
                            className="w-full bg-soft-white border border-midnight/5 rounded-2xl px-6 py-4 text-midnight focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase tracking-widest text-midnight/40 font-bold mb-3">Téléphone</label>
                          <input 
                            type="tel" 
                            placeholder="06 90 ..."
                            className="w-full bg-soft-white border border-midnight/5 rounded-2xl px-6 py-4 text-midnight focus:outline-none"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-widest text-midnight/40 font-bold mb-3">Email</label>
                        <input 
                          type="email" 
                          placeholder="jean.dupont@email.com"
                          className="w-full bg-soft-white border border-midnight/5 rounded-2xl px-6 py-4 text-midnight focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <button 
                        onClick={() => setProjectStep(2)}
                        className="flex-1 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest text-midnight/40 hover:text-midnight transition-colors"
                      >
                        Retour
                      </button>
                      <button 
                        onClick={() => {
                          setView('booking-success');
                          setProjectStep(1);
                        }}
                        className="flex-[2] bg-emerald text-white py-4 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-emerald/90 transition-all shadow-xl shadow-emerald/20"
                      >
                        Valider mon projet
                      </button>
                    </div>
                  </Reveal>
                )}
              </div>
            </div>

            <div className="mt-12 flex items-center justify-center gap-8 text-midnight/30">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
                <CheckCircle2 className="h-4 w-4 text-emerald" /> 100% Gratuit
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
                <CheckCircle2 className="h-4 w-4 text-emerald" /> Sans Engagement
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
                <CheckCircle2 className="h-4 w-4 text-emerald" /> Données Sécurisées
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (view === 'contact-artisan' && selectedArtisan) {
    return (
      <div className="min-h-screen bg-soft-white selection:bg-emerald selection:text-white">
        <nav className="fixed top-0 left-0 w-full z-50 glass-dark py-4 shadow-2xl px-4 md:px-8">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div onClick={() => setView('home')} className="cursor-pointer">
              <Logo light={true} />
            </div>
            <button 
              onClick={() => setView('profile')}
              className="text-white/60 hover:text-white transition-colors text-sm font-medium flex items-center gap-2"
            >
              <span className="text-xl">✕</span> Annuler
            </button>
          </div>
        </nav>

        <main className="pt-32 pb-20 px-4 md:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Sidebar Info */}
              <div className="lg:col-span-1 space-y-8">
                <Reveal>
                  <div className="bg-midnight text-white p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald/10 rounded-full blur-3xl" />
                    <img 
                      src={selectedArtisan.image} 
                      alt={selectedArtisan.name} 
                      className="w-24 h-24 rounded-full object-cover border-4 border-emerald mb-8 shadow-xl"
                      referrerPolicy="no-referrer"
                    />
                    <h2 className="text-3xl font-serif mb-2">{selectedArtisan.name}</h2>
                    <p className="text-emerald font-medium mb-8">{selectedArtisan.specialty}</p>
                    
                    <div className="space-y-6">
                      <div className="flex items-center gap-4 text-white/60">
                        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-emerald">
                          <MapPin className="h-5 w-5" />
                        </div>
                        <span className="text-sm">{selectedArtisan.location}, Guadeloupe</span>
                      </div>
                      <div className="flex items-center gap-4 text-white/60">
                        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-emerald">
                          <span className="text-lg">★</span>
                        </div>
                        <span className="text-sm">{selectedArtisan.rating} / 5 ({selectedArtisan.reviews} avis)</span>
                      </div>
                    </div>
                  </div>
                </Reveal>

                <Reveal stagger={1}>
                  <div className="bg-white p-8 rounded-[2rem] border border-midnight/5 shadow-sm">
                    <h3 className="font-serif text-xl text-midnight mb-6">Pourquoi cet expert ?</h3>
                    <ul className="space-y-4">
                      {[
                        "Garantie décennale vérifiée",
                        "Matériaux haute performance",
                        "Respect des délais",
                        "Devis gratuit sous 48h"
                      ].map((item, i) => (
                        <li key={i} className="flex items-center gap-3 text-sm text-midnight/60">
                          <CheckCircle2 className="h-4 w-4 text-emerald" /> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-2">
                <Reveal stagger={2}>
                  <div className="bg-white rounded-[2.5rem] shadow-premium border border-midnight/5 overflow-hidden">
                    <div className="p-8 md:p-12">
                      <div className="mb-10">
                        <span className="text-emerald font-bold text-[10px] uppercase tracking-[0.3em] mb-4 block">Formulaire de contact</span>
                        <h2 className="text-3xl md:text-4xl font-serif text-midnight">Parlez-nous de <span className="italic text-emerald">votre projet</span></h2>
                      </div>

                      <div className="space-y-8 mb-12">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div className="space-y-3">
                            <label className="block text-[10px] uppercase tracking-widest text-midnight/40 font-bold ml-2">Votre Identité</label>
                            <input 
                              type="text" 
                              placeholder="Nom complet"
                              className="w-full bg-soft-white border border-midnight/5 rounded-2xl px-8 py-5 text-midnight focus:ring-2 focus:ring-emerald/20 focus:outline-none transition-all"
                            />
                          </div>
                          <div className="space-y-3">
                            <label className="block text-[10px] uppercase tracking-widest text-midnight/40 font-bold ml-2">Votre Téléphone</label>
                            <input 
                              type="tel" 
                              placeholder="06 90 ..."
                              className="w-full bg-soft-white border border-midnight/5 rounded-2xl px-8 py-5 text-midnight focus:ring-2 focus:ring-emerald/20 focus:outline-none transition-all"
                            />
                          </div>
                        </div>

                        <div className="space-y-3">
                          <label className="block text-[10px] uppercase tracking-widest text-midnight/40 font-bold ml-2">Votre Email</label>
                          <input 
                            type="email" 
                            placeholder="jean.dupont@email.com"
                            className="w-full bg-soft-white border border-midnight/5 rounded-2xl px-8 py-5 text-midnight focus:ring-2 focus:ring-emerald/20 focus:outline-none transition-all"
                          />
                        </div>

                        <div className="space-y-3">
                          <label className="block text-[10px] uppercase tracking-widest text-midnight/40 font-bold ml-2">Détails de la demande</label>
                          <textarea 
                            placeholder="Décrivez votre besoin, les dimensions, le type de terrain..."
                            className="w-full bg-soft-white border border-midnight/5 rounded-3xl p-8 text-midnight focus:ring-2 focus:ring-emerald/20 focus:outline-none min-h-[200px] transition-all"
                          />
                        </div>
                      </div>

                      <button 
                        onClick={() => {
                          setView('booking-success');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="w-full bg-midnight text-white py-6 rounded-2xl font-bold text-sm uppercase tracking-[0.2em] hover:bg-emerald transition-all shadow-xl active:scale-95 flex items-center justify-center gap-4 group"
                      >
                        Envoyer ma demande <ChevronRight className="h-5 w-5 group-hover:translate-x-2 transition-transform" />
                      </button>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (view === 'profile' && selectedArtisan) {
    return (
      <div className="min-h-screen bg-soft-white selection:bg-emerald selection:text-white">
        <nav className="fixed top-0 left-0 w-full z-50 glass-dark py-4 shadow-2xl px-4 md:px-8">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div onClick={() => setView('home')} className="cursor-pointer">
              <Logo light={true} />
            </div>
            <button 
              onClick={() => setView('search')}
              className="text-white/60 hover:text-white transition-colors text-sm font-medium flex items-center gap-2"
            >
              <span className="text-xl">←</span> Retour aux résultats
            </button>
          </div>
        </nav>

        <main className="pt-32 pb-20 px-4 md:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="bg-white rounded-[3rem] overflow-hidden shadow-premium border border-midnight/5">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="h-[400px] lg:h-auto overflow-hidden">
                  <img 
                    src={selectedArtisan.image} 
                    alt={selectedArtisan.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8 md:p-12 lg:p-16">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="bg-emerald/10 text-emerald px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                      Artisan Certifié
                    </span>
                    <div className="flex items-center gap-1 text-midnight font-bold text-sm">
                      <span className="text-emerald text-lg">★</span> {selectedArtisan.rating}
                    </div>
                  </div>
                  
                  <h1 className="text-4xl md:text-5xl font-serif text-midnight mb-2">{selectedArtisan.name}</h1>
                  <p className="text-xl text-emerald font-medium mb-8">{selectedArtisan.specialty}</p>
                  
                  <div className="grid grid-cols-2 gap-8 mb-12 py-8 border-y border-midnight/5">
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-midnight/40 font-bold mb-1">Localisation</div>
                      <div className="text-midnight font-medium flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-emerald" /> {selectedArtisan.location}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-midnight/40 font-bold mb-1">Expérience</div>
                      <div className="text-midnight font-medium">12 ans d'expertise</div>
                    </div>
                  </div>

                  <div className="space-y-6 mb-12">
                    <h3 className="text-lg font-serif text-midnight">À propos</h3>
                    <p className="text-midnight/60 leading-relaxed font-light">
                      Expert reconnu en {selectedArtisan.specialty.toLowerCase()} en Guadeloupe. 
                      Jean-Pierre et son équipe interviennent sur des chantiers de prestige, 
                      alliant techniques traditionnelles et matériaux de haute qualité.
                    </p>
                  </div>

                  <button 
                    onClick={handleBooking}
                    className="w-full bg-midnight text-white py-5 rounded-2xl font-bold text-sm uppercase tracking-[0.2em] hover:bg-emerald transition-all shadow-xl active:scale-95"
                  >
                    Contacter cet expert
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-midnight/5">
                <div className="text-3xl mb-4">🛡️</div>
                <h4 className="font-serif text-lg mb-2">Garantie Décennale</h4>
                <p className="text-sm text-midnight/40 font-light">Assurance à jour et vérifiée par nos services.</p>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-midnight/5">
                <div className="text-3xl mb-4">⚡</div>
                <h4 className="font-serif text-lg mb-2">Réponse Rapide</h4>
                <p className="text-sm text-midnight/40 font-light">Délai de réponse moyen constaté : 4 heures.</p>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-midnight/5">
                <div className="text-3xl mb-4">💎</div>
                <h4 className="font-serif text-lg mb-2">Qualité Premium</h4>
                <p className="text-sm text-midnight/40 font-light">Utilisation de matériaux haut de gamme uniquement.</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (view === 'booking-success') {
    return (
      <div className="min-h-screen bg-midnight flex items-center justify-center px-4">
        <div className="max-w-xl w-full text-center">
          <Reveal>
            <div className="w-24 h-24 bg-emerald rounded-full flex items-center justify-center mx-auto mb-10 shadow-emerald/20 shadow-2xl">
              <span className="text-white text-5xl">✓</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">Demande envoyée</h1>
            <p className="text-xl text-white/40 mb-12 font-light leading-relaxed">
              Votre demande de mise en relation avec <span className="text-white font-medium">{selectedArtisan?.name}</span> a été transmise avec succès. 
              L'expert vous recontactera sous 24h.
            </p>
            <button 
              onClick={() => setView('home')}
              className="bg-emerald text-white px-12 py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-emerald/90 transition-all"
            >
              Retour à l'accueil
            </button>
          </Reveal>
        </div>
      </div>
    );
  }

  if (view === 'search') {
    return (
      <div className="min-h-screen bg-soft-white selection:bg-emerald selection:text-white">
        {/* NAVBAR SEARCH */}
        <nav className="fixed top-0 left-0 w-full z-50 glass-dark py-4 shadow-2xl px-4 md:px-8">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div onClick={() => setView('home')} className="cursor-pointer shrink-0">
              <Logo light={true} />
            </div>
            
            <div className="hidden md:flex flex-1 max-w-2xl glass p-1 rounded-full border border-white/10 mx-8">
              <div className="flex-1 flex items-center px-6">
                <Search className="text-emerald mr-3 h-4 w-4" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher un artisan..." 
                  className="bg-transparent border-none focus:ring-0 text-midnight placeholder:text-midnight/40 w-full text-sm outline-none"
                />
              </div>
              <button className="bg-midnight text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-emerald transition-colors">
                Filtrer
              </button>
            </div>

            <button 
              onClick={() => setView('home')}
              className="text-white/60 hover:text-white transition-colors text-sm font-medium flex items-center gap-2"
            >
              <span className="text-xl">←</span> Retour
            </button>
          </div>
        </nav>

        <main className="pt-32 pb-20 px-4 md:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div>
                <span className="text-emerald font-bold text-xs uppercase tracking-[0.3em] mb-4 block">Résultats de recherche</span>
                <h1 className="text-4xl md:text-5xl font-serif text-midnight">
                  {mockResults.length} experts trouvés <span className="italic text-emerald">en Guadeloupe</span>
                </h1>
              </div>
              <div className="flex gap-4">
                <select className="bg-white border border-midnight/5 rounded-full px-6 py-3 text-sm font-medium text-midnight outline-none shadow-sm cursor-pointer">
                  <option>Pertinence</option>
                  <option>Note la plus haute</option>
                  <option>Les plus proches</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {mockResults.map((artisan, idx) => (
                <Reveal key={artisan.id} stagger={idx + 1} className="group bg-white rounded-[2rem] overflow-hidden shadow-premium hover:shadow-premium-hover transition-all duration-500 border border-midnight/5">
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={artisan.image} 
                      alt={artisan.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 glass px-3 py-1 rounded-full text-[10px] font-bold text-midnight uppercase tracking-widest flex items-center gap-2">
                      <span className="text-emerald">★</span> {artisan.rating}
                    </div>
                    {artisan.verified && (
                      <div className="absolute top-4 left-4 bg-emerald text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                        Vérifié
                      </div>
                    )}
                  </div>
                  <div className="p-8">
                    <div className="text-emerald font-bold text-[10px] uppercase tracking-[0.2em] mb-2">{artisan.specialty}</div>
                    <h3 className="text-2xl font-serif text-midnight mb-4">{artisan.name}</h3>
                    <div className="flex items-center gap-2 text-midnight/40 text-sm mb-8">
                      <MapPin className="h-4 w-4" /> {artisan.location}
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="text-xs text-midnight/40 font-medium">
                        {artisan.reviews} avis clients
                      </div>
                      <button 
                        onClick={() => handleViewProfile(artisan)}
                        className="bg-midnight text-white px-6 py-3 rounded-full text-xs font-bold hover:bg-emerald transition-all active:scale-95"
                      >
                        Voir le profil
                      </button>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </main>

        <footer className="bg-midnight text-white py-12 px-4 md:px-8">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <Logo light={true} />
            <p className="text-[10px] uppercase tracking-widest text-white/20 font-bold">
              © 2026 Plateforme BTP Guadeloupe — Excellence & Rigueur
            </p>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white selection:bg-emerald selection:text-white">
      {/* 1. NAVBAR */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 px-4 md:px-8 py-4 md:py-6 ${isScrolled ? 'glass-dark py-3 md:py-4 shadow-2xl' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Logo light={true} />
          <div className="hidden lg:flex items-center gap-10 text-white/80 font-medium text-sm uppercase tracking-widest">
            <a href="#concept" className="hover:text-emerald transition-colors">Le Concept</a>
            <a href="#solutions" className="hover:text-emerald transition-colors">Solutions</a>
            <a href="#pricing" className="hover:text-emerald transition-colors">Tarifs</a>
            <a href="#contact" className="hover:text-emerald transition-colors">Contact</a>
          </div>
          <button 
            onClick={() => {
              setView('submit-project');
              setProjectStep(1);
            }}
            className="bg-emerald text-white font-bold px-4 md:px-8 py-2 md:py-3 rounded-full shadow-xl hover:bg-emerald/90 transition-all hover:scale-105 active:scale-95 shimmer-effect text-xs md:text-sm"
          >
            Déposer un projet
          </button>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center px-4 md:px-8 py-20 md:py-0 overflow-hidden">
        <HeroSlideshow />
        
        <div className="relative z-10 max-w-5xl w-full text-center px-4 pt-12 md:pt-0">
          <Reveal>
            <div className="inline-block px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-white text-[9px] md:text-[10px] font-bold uppercase tracking-[0.3em] mb-6 md:mb-8">
              L'excellence du BTP en Guadeloupe
            </div>
          </Reveal>

          <Reveal stagger={1}>
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-serif text-white mb-6 md:mb-8 leading-[1.1] drop-shadow-2xl">
              L'art de bâtir, <br className="hidden sm:block" />
              <span className="italic text-white">la force du réseau.</span>
            </h1>
          </Reveal>

          <Reveal stagger={2}>
            <p className="text-base md:text-xl text-white/90 max-w-2xl mx-auto mb-8 md:mb-12 font-light leading-relaxed drop-shadow-lg">
              La première plateforme de prestige connectant les projets d'exception aux meilleurs artisans qualifiés de l'archipel.
            </p>
          </Reveal>

          {/* PREMIUM SEARCH BAR */}
          <Reveal stagger={3}>
            <div className="glass p-2 rounded-2xl md:rounded-full shadow-2xl max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-2 border border-white/10">
              <div className="w-full md:flex-1 flex items-center gap-4 px-6 border-b md:border-b-0 md:border-r border-midnight/5">
                <span className="text-emerald text-xl">⌖</span>
                <select className="bg-transparent w-full font-medium text-midnight focus:outline-none appearance-none cursor-pointer py-3 text-sm md:text-base">
                  <option>Particulier</option>
                  <option>Professionnel</option>
                  <option>Syndic & Agence</option>
                </select>
              </div>
              <div className="w-full md:flex-1 flex items-center gap-4 px-6 border-b md:border-b-0 md:border-r border-midnight/5">
                <span className="text-emerald text-xl">⚒</span>
                <select className="bg-transparent w-full font-medium text-midnight focus:outline-none appearance-none cursor-pointer py-3 text-sm md:text-base">
                  <option>Rénovation</option>
                  <option>Construction</option>
                  <option>Maintenance</option>
                  <option>Expertise</option>
                </select>
              </div>
              <button 
                onClick={handleSearch}
                className="w-full md:w-auto bg-midnight text-white font-bold px-10 py-4 rounded-xl md:rounded-full hover:bg-emerald transition-all shadow-lg flex items-center justify-center gap-3 active:scale-95"
              >
                Rechercher <span className="text-xl">→</span>
              </button>
            </div>
          </Reveal>

          {/* KPI BAR */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 mt-12 md:mt-20">
            <Reveal stagger={4} className="text-center">
              <div className="kpi-font text-3xl md:text-5xl text-white mb-1 drop-shadow-md"><CountUp end={9000} suffix="€" /></div>
              <div className="text-[8px] md:text-[10px] uppercase tracking-widest font-bold text-white/60">Potentiel mensuel</div>
            </Reveal>
            <Reveal stagger={5} className="text-center">
              <div className="kpi-font text-3xl md:text-5xl text-emerald mb-1 drop-shadow-md"><CountUp end={24} suffix="h" /></div>
              <div className="text-[8px] md:text-[10px] uppercase tracking-widest font-bold text-white/60">Mise en relation</div>
            </Reveal>
            <Reveal stagger={6} className="text-center">
              <div className="kpi-font text-3xl md:text-5xl text-white mb-1 drop-shadow-md"><CountUp end={30} suffix="+" /></div>
              <div className="text-[8px] md:text-[10px] uppercase tracking-widest font-bold text-white/60">Artisans d'élite</div>
            </Reveal>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
          <div className="w-[1px] h-16 bg-gradient-to-b from-white/0 via-white/50 to-white/0" />
          <span className="text-[9px] uppercase tracking-[0.4em] text-white/40 font-bold">Scroll</span>
        </div>
      </section>

      {/* 3. SECTION CONCEPT */}
      <section id="concept" className="py-20 md:py-32 bg-soft-white px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24 items-center">
            <div className="relative order-2 lg:order-1">
              <Reveal>
                <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] sm:aspect-video lg:aspect-[4/5]">
                  <img 
                    src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=1000" 
                    alt="Precision" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-10 -right-10 w-48 md:w-64 h-48 md:h-64 bg-emerald/10 rounded-full blur-3xl -z-10" />
              </Reveal>
              <div className="absolute -top-8 -left-8 md:-top-12 md:-left-12 w-32 md:w-48 h-32 md:h-48 border border-emerald/20 rounded-full flex items-center justify-center">
                <div className="w-20 md:w-32 h-20 md:h-32 border border-emerald/10 rounded-full" />
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <Reveal>
                <span className="text-emerald font-bold text-[10px] md:text-xs uppercase tracking-[0.3em] mb-4 md:mb-6 block">Le Système Lead-Flash</span>
                <h2 className="text-4xl md:text-6xl font-serif text-midnight mb-6 md:mb-8 leading-tight">
                  La technologie au service de <span className="italic">l'artisanat.</span>
                </h2>
                <p className="text-base md:text-lg text-midnight/60 mb-8 md:mb-12 font-light leading-relaxed">
                  Notre algorithme propriétaire identifie, qualifie et connecte les meilleurs prestataires de l'île en un temps record. Une efficacité redoutable pour des résultats d'exception.
                </p>
              </Reveal>

              <div className="space-y-8 md:space-y-10">
                {[
                  { step: "01", title: "Qualification Rigoureuse", desc: "Chaque demande est vérifiée par OTP et analysée pour garantir un lead de haute qualité." },
                  { step: "02", title: "Matching Intelligent", desc: "Nous alertons instantanément les 3 artisans les plus pertinents dans votre zone géographique." },
                  { step: "03", title: "Réponse Express", desc: "Une mise en relation directe en moins de 24 heures pour ne jamais freiner vos projets." }
                ].map((item, idx) => (
                  <Reveal key={idx} stagger={idx + 1} className="flex gap-6 md:gap-8 group">
                    <span className="font-serif text-3xl md:text-4xl text-emerald/20 group-hover:text-emerald transition-colors duration-500">{item.step}</span>
                    <div>
                      <h3 className="font-serif text-lg md:text-xl text-midnight mb-1 md:mb-2">{item.title}</h3>
                      <p className="text-xs md:text-sm text-midnight/40 leading-relaxed">{item.desc}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SECTION SOLUTIONS */}
      <section id="solutions" className="py-20 md:py-32 bg-midnight text-white px-4 md:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-emerald/5 rounded-full blur-[80px] md:blur-[120px]" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 md:mb-24 px-4">
            <Reveal>
              <h2 className="text-4xl md:text-6xl font-serif mb-6">Des solutions sur-mesure</h2>
              <p className="text-white/40 max-w-xl mx-auto font-light text-sm md:text-base">L'excellence n'est pas une option, c'est notre standard pour chaque acteur du BTP.</p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { title: "Immobilier", desc: "Agences et syndics : gérez vos urgences locatives avec une réactivité absolue.", icon: "🏛️" },
              { title: "Entreprises", desc: "Maintenance et rénovation de locaux commerciaux aux normes antillaises.", icon: "🏢" },
              { title: "Résidentiel", desc: "Pour les particuliers exigeants cherchant des artisans certifiés et assurés.", icon: "🏠" },
              { title: "Artisans", desc: "Développez votre carnet de commandes avec des leads exclusifs et qualifiés.", icon: "⚒" }
            ].map((card, idx) => (
              <Reveal key={idx} stagger={idx + 1} className="group glass-dark p-8 md:p-10 rounded-[2rem] hover:bg-emerald/10 transition-all duration-500 cursor-default border border-white/5">
                <div className="text-3xl md:text-4xl mb-6 md:mb-8 group-hover:scale-110 transition-transform duration-500">{card.icon}</div>
                <h3 className="text-xl md:text-2xl font-serif mb-4">{card.title}</h3>
                <p className="text-xs md:text-sm text-white/40 leading-relaxed">{card.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SECTION PRICING */}
      <section id="pricing" className="py-20 md:py-32 bg-white px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 md:mb-24 px-4">
            <Reveal>
              <span className="text-emerald font-bold text-[10px] md:text-xs uppercase tracking-[0.3em] mb-4 md:mb-6 block">Investissement</span>
              <h2 className="text-4xl md:text-6xl font-serif text-midnight mb-6">Packs de Crédits Artisans</h2>
              <p className="text-midnight/40 max-w-xl mx-auto font-light text-sm md:text-base">Une tarification transparente pour une croissance maîtrisée.</p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {[
              { name: "Starter", credits: 10, price: 50, desc: "Pour débuter sereinement" },
              { name: "Professional", credits: 35, price: 150, desc: "Le choix des experts", featured: true },
              { name: "Elite", credits: 120, price: 500, desc: "Domination du marché" }
            ].map((pack, idx) => (
              <Reveal key={idx} stagger={idx + 1} className={`p-8 md:p-12 rounded-[2rem] md:rounded-[2.5rem] transition-all duration-500 ${pack.featured ? 'bg-midnight text-white shadow-2xl md:scale-105' : 'bg-soft-white text-midnight hover:shadow-xl'}`}>
                <h3 className="text-xl md:text-2xl font-serif mb-2">{pack.name}</h3>
                <p className={`text-xs md:text-sm mb-8 md:mb-10 ${pack.featured ? 'text-white/40' : 'text-midnight/40'}`}>{pack.desc}</p>
                <div className="flex items-baseline gap-2 mb-8 md:mb-10">
                  <span className="text-4xl md:text-5xl font-serif">{pack.price}€</span>
                  <span className="text-[10px] md:text-xs uppercase tracking-widest opacity-40">HT</span>
                </div>
                <ul className="space-y-4 md:space-y-5 mb-10 md:mb-12">
                  <li className="flex items-center gap-3 text-xs md:text-sm">
                    <span className="text-emerald">✦</span> {pack.credits} Crédits inclus
                  </li>
                  <li className="flex items-center gap-3 text-xs md:text-sm">
                    <span className="text-emerald">✦</span> Leads qualifiés exclusifs
                  </li>
                  <li className="flex items-center gap-3 text-xs md:text-sm">
                    <span className="text-emerald">✦</span> Support prioritaire
                  </li>
                </ul>
                <button className={`w-full py-4 md:py-5 rounded-full font-bold text-xs md:text-sm uppercase tracking-widest transition-all ${pack.featured ? 'bg-emerald text-white hover:bg-emerald/90' : 'bg-midnight text-white hover:bg-midnight/90'}`}>
                  Sélectionner
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FOOTER */}
      <footer className="bg-midnight text-white pt-20 md:pt-32 pb-12 px-4 md:px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 md:gap-20 mb-16 md:mb-24">
            <div className="col-span-1 sm:col-span-2">
              <Logo light />
              <p className="mt-8 md:mt-10 text-white/30 max-w-sm leading-relaxed font-light text-sm md:text-base">
                L'excellence du BTP en Guadeloupe. Nous redéfinissons les standards de la mise en relation professionnelle pour des chantiers d'exception.
              </p>
            </div>
            <div>
              <h4 className="text-emerald font-bold text-[10px] uppercase tracking-[0.3em] mb-6 md:mb-10">Navigation</h4>
              <ul className="space-y-4 md:space-y-6 text-xs md:text-sm text-white/50 font-light">
                <li><a href="#" className="hover:text-white transition-colors">Le Concept</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Solutions</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Tarifs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-emerald font-bold text-[10px] uppercase tracking-[0.3em] mb-6 md:mb-10">Légal</h4>
              <ul className="space-y-4 md:space-y-6 text-xs md:text-sm text-white/50 font-light">
                <li><a href="#" className="hover:text-white transition-colors">Confidentialité</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Conditions Générales</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Mentions Légales</a></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8 pt-12 border-t border-white/5">
            <p className="text-[9px] md:text-[10px] uppercase tracking-widest text-white/20 font-bold text-center md:text-left">
              © 2026 Plateforme BTP Guadeloupe — Excellence & Rigueur
            </p>
            <div className="flex gap-8 md:gap-10">
              <a href="#" className="text-white/20 hover:text-emerald transition-colors text-[10px] md:text-xs uppercase tracking-widest font-bold">Instagram</a>
              <a href="#" className="text-white/20 hover:text-emerald transition-colors text-[10px] md:text-xs uppercase tracking-widest font-bold">LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
