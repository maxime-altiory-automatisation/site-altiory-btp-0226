
import React, { useState, useEffect } from 'react';
import { ArrowRight, Users, Briefcase, Calculator, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const WHATSAPP_LINK = "https://wa.me/33743629049";

  const slides = [
    {
      id: 1,
      image: "https://i.postimg.cc/Dz3FTN1W/1_(1).webp",
      title: "Gestion des équipes",
      subtitle: "Vos artisans connectés, sans aucune application à installer."
    },
    {
      id: 2,
      image: "https://i.postimg.cc/vmwMsK5n/2_(1).webp",
      title: "Comptabilité automatisée",
      subtitle: "Calculs automatiques des Heures, Supps, Paniers, Indemnités."
    },
    {
      id: 3,
      image: "https://i.postimg.cc/tgGyjcFx/3_(1).webp",
      title: "Rentabilité nette",
      subtitle: "Analysez vos marges en temps réel sur tous vos chantiers."
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="animate-fade-in overflow-hidden">
      {/* Hero Section */}
      <section className="px-5 md:px-12 pb-12 pt-10 md:pt-20 max-w-[1440px] mx-auto">
        <div className="max-w-5xl mx-auto text-center flex flex-col items-center">
          <h1 className="text-4xl sm:text-5xl md:text-8xl font-black tracking-tighter leading-[1] md:leading-[0.95] mb-6 md:mb-8 text-black">
            Arrêtez de perdre de l'<span className="text-[#34C759]">argent</span> sur vos chantiers.
          </h1>
          <p className="text-lg md:text-2xl text-gray-500 font-medium max-w-2xl leading-relaxed mb-8 md:mb-12">
            La première solution de gestion BTP qui réconcilie le Terrain, le Réseau et la Paie.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto">
             <a 
               href={WHATSAPP_LINK}
               target="_blank"
               rel="noopener noreferrer"
               className="px-8 py-4 bg-black text-white rounded-full font-semibold hover:bg-gray-800 transition-colors text-center shadow-xl shadow-black/10"
             >
              Voir la démo
            </a>
          </div>
        </div>
      </section>

      {/* Modern Responsive Carousel */}
      <section className="px-5 md:px-12 py-4 md:py-10 max-w-[1440px] mx-auto">
        <div className="relative w-full h-auto md:h-[650px] rounded-[2rem] md:rounded-[3.5rem] overflow-hidden group shadow-2xl bg-white border border-gray-100 md:border-none">
            <div 
                className="flex transition-transform duration-700 ease-[0.16,1,0.3,1] h-full" 
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
                {slides.map((slide) => (
                    <div key={slide.id} className="w-full flex-shrink-0 relative h-full flex flex-col md:block">
                        
                        {/* 1. IMAGE CONTAINER */}
                        {/* Mobile: containment for 100% visibility | Desktop: immersive cover */}
                        <div className="h-[250px] sm:h-[400px] md:h-full w-full bg-[#F8FAFC] flex items-center justify-center md:block overflow-hidden p-4 md:p-0">
                            <img 
                                src={slide.image} 
                                alt={slide.title} 
                                className="w-full h-full object-contain md:object-cover transition-transform duration-1000 group-hover:scale-[1.01] md:group-hover:scale-105"
                            />
                        </div>

                        {/* 2. GRADIENT OVERLAY (Desktop Only) */}
                        <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                        
                        {/* 3. TEXT CONTENT BOX */}
                        {/* Mobile: Clean stack below | Desktop: Absolute overlay */}
                        <div className="relative md:absolute md:bottom-0 md:left-0 p-8 md:p-20 bg-white md:bg-transparent z-10 flex-grow">
                            <h3 className="text-2xl sm:text-3xl md:text-7xl font-black tracking-tighter mb-2 md:mb-6 leading-tight md:leading-[0.9] text-black md:text-white">
                              {slide.title}
                            </h3>
                            <p className="text-base md:text-2xl text-gray-500 md:text-gray-200 font-medium leading-snug max-w-xl">
                              {slide.subtitle}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Desktop Navigation Arrows */}
            <button 
                onClick={prevSlide}
                className="absolute left-8 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md p-5 rounded-full text-white hover:bg-white hover:text-black transition-all opacity-0 group-hover:opacity-100 hidden md:flex z-20"
                aria-label="Précédent"
            >
                <ChevronLeft size={32} />
            </button>
            <button 
                onClick={nextSlide}
                className="absolute right-8 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md p-5 rounded-full text-white hover:bg-white hover:text-black transition-all opacity-0 group-hover:opacity-100 hidden md:flex z-20"
                aria-label="Suivant"
            >
                <ChevronRight size={32} />
            </button>

            {/* Pagination Indicators - Positioned at the bottom for all devices */}
            <div className="absolute bottom-8 right-8 md:bottom-12 md:right-12 flex gap-2 md:gap-3 z-20">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`h-1.5 md:h-2 rounded-full transition-all duration-500 ${
                            currentSlide === index 
                              ? 'bg-[#34C759] w-8 md:w-12' 
                              : 'bg-gray-300 md:bg-white/40 w-1.5 md:w-2 hover:bg-gray-400 md:hover:bg-white'
                        }`}
                        aria-label={`Aller au slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
      </section>

      {/* Segmentation Grid */}
      <section className="bg-gray-50 py-20 md:py-32 px-5 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-12 md:mb-20">
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-4">Qui êtes-vous ?</h2>
            <p className="text-gray-500 text-base md:text-lg">Choisissez votre profil pour découvrir votre solution.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <Link to="/artisans" className="group bg-white p-8 md:p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-[#34C759]/20 cursor-pointer relative overflow-hidden">
               <div className="absolute top-0 right-0 bg-[#34C759] text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl">
                 POPULAIRE
               </div>
              <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#34C759] transition-colors">
                <Briefcase className="w-5 h-5 text-black group-hover:text-white" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3">Je suis un Artisan</h3>
              <p className="text-gray-500 mb-6 text-sm md:text-base leading-relaxed">
                "Je veux suivre mes heures et mes marges sans passer mes dimanches au bureau."
              </p>
              <div className="flex items-center text-sm font-bold text-black group-hover:text-[#34C759]">
                Voir la solution Terrain <ArrowRight className="ml-2 w-4 h-4" />
              </div>
            </Link>

            <Link to="/comptables" className="group bg-white p-8 md:p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-[#34C759]/20 cursor-pointer">
              <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#34C759] transition-colors">
                <Calculator className="w-5 h-5 text-black group-hover:text-white" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3">Je suis Comptable</h3>
              <p className="text-gray-500 mb-6 text-sm md:text-base leading-relaxed">
                "Je veux des relevés d'heures propres pour arrêter de courir après les infos."
              </p>
              <div className="flex items-center text-sm font-bold text-black group-hover:text-[#34C759]">
                Espace Prescripteur <ArrowRight className="ml-2 w-4 h-4" />
              </div>
            </Link>

            <Link to="/cooperatives" className="group bg-white p-8 md:p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-[#34C759]/20 cursor-pointer">
              <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#34C759] transition-colors">
                <Users className="w-5 h-5 text-black group-hover:text-white" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3">Je suis une Coopérative</h3>
              <p className="text-gray-500 mb-6 text-sm md:text-base leading-relaxed">
                "Je veux offrir un outil métier performant à mes adhérents et piloter mon réseau."
              </p>
              <div className="flex items-center text-sm font-bold text-black group-hover:text-[#34C759]">
                Découvrir l'Offre Partenaire <ArrowRight className="ml-2 w-4 h-4" />
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
