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
      title: "Comptabilité automatisé",
      subtitle: "Calculs automatiques des Heures, Heures Supp, Paniers repas, Indemnités."
    },
    {
      id: 3,
      image: "https://i.postimg.cc/tgGyjcFx/3_(1).webp",
      title: "Rentabilité nette et interventions",
      subtitle: "Analysez vos marges en temps réel, et suivez les interventions de vos employés."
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
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="px-6 md:px-12 pb-20 pt-20 max-w-[1440px] mx-auto">
        <div className="max-w-5xl mx-auto text-center flex flex-col items-center">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.95] mb-8 text-black">
            Arrêtez de perdre de l'<span className="text-[#34C759]">argent</span> sur vos chantiers.
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 font-medium max-w-2xl leading-relaxed mb-12">
            La première solution de gestion BTP qui réconcilie le Terrain (Artisans), le Réseau (Coopératives) et la Paie (Comptables).
          </p>
          <div className="flex gap-4 justify-center">
             <a 
               href={WHATSAPP_LINK}
               target="_blank"
               rel="noopener noreferrer"
               className="inline-block px-8 py-4 bg-black text-white rounded-full font-semibold hover:bg-gray-800 transition-colors"
             >
              Voir la démo
            </a>
          </div>
        </div>
      </section>

      {/* Carousel Section */}
      <section className="px-6 md:px-12 py-10 max-w-[1440px] mx-auto">
        <div className="relative w-full h-[500px] md:h-[600px] rounded-[3rem] overflow-hidden group shadow-2xl">
            {/* Slides Container */}
            <div 
                className="flex transition-transform duration-700 ease-[0.16,1,0.3,1] h-full" 
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
                {slides.map((slide) => (
                    <div key={slide.id} className="w-full flex-shrink-0 relative h-full">
                        <img 
                            src={slide.image} 
                            alt={slide.title} 
                            className="w-full h-full object-contain bg-[#F8FAFC]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                        
                        <div className="absolute bottom-0 left-0 p-10 md:p-20 text-white max-w-4xl transform transition-all duration-700 translate-y-0">
                            <h3 className="text-4xl md:text-7xl font-black tracking-tighter mb-4">{slide.title}</h3>
                            <p className="text-xl md:text-2xl text-gray-200 font-medium">{slide.subtitle}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Controls */}
            <button 
                onClick={prevSlide}
                className="absolute left-8 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md p-4 rounded-full text-white hover:bg-white hover:text-black transition-all opacity-0 group-hover:opacity-100 transform -translate-x-4 group-hover:translate-x-0"
            >
                <ChevronLeft size={32} />
            </button>
            <button 
                onClick={nextSlide}
                className="absolute right-8 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md p-4 rounded-full text-white hover:bg-white hover:text-black transition-all opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0"
            >
                <ChevronRight size={32} />
            </button>

            {/* Dots */}
            <div className="absolute bottom-10 right-10 flex gap-3 z-20">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`h-2 rounded-full transition-all duration-500 ${
                            currentSlide === index ? 'bg-[#34C759] w-12' : 'bg-white/50 w-2 hover:bg-white'
                        }`}
                    />
                ))}
            </div>
        </div>
      </section>

      {/* Segmentation Grid */}
      <section className="bg-gray-50 py-32 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-20">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">Qui êtes-vous ?</h2>
            <p className="text-gray-500 text-lg">Choisissez votre profil pour découvrir votre solution.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {/* Card 2: Artisan */}
            <Link to="/artisans" className="group bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-[#34C759]/20 cursor-pointer relative overflow-hidden">
               <div className="absolute top-0 right-0 bg-[#34C759] text-white text-xs font-bold px-3 py-1 rounded-bl-xl">
                 POPULAIRE
               </div>
              <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#34C759] transition-colors">
                <Briefcase className="w-6 h-6 text-black group-hover:text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Je suis un Artisan</h3>
              <p className="text-gray-500 mb-8 leading-relaxed">
                "Je veux suivre mes heures et mes marges sans passer mes dimanches au bureau."
              </p>
              <div className="flex items-center text-sm font-bold text-black group-hover:text-[#34C759]">
                Voir la solution Terrain <ArrowRight className="ml-2 w-4 h-4" />
              </div>
            </Link>

            {/* Card 3: Comptable */}
            <Link to="/comptables" className="group bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-[#34C759]/20 cursor-pointer">
              <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#34C759] transition-colors">
                <Calculator className="w-6 h-6 text-black group-hover:text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Je suis Comptable</h3>
              <p className="text-gray-500 mb-8 leading-relaxed">
                "Je veux des relevés d'heures propres pour arrêter de courir après les infos."
              </p>
              <div className="flex items-center text-sm font-bold text-black group-hover:text-[#34C759]">
                Espace Prescripteur <ArrowRight className="ml-2 w-4 h-4" />
              </div>
            </Link>

            {/* Card 1: Coopérative */}
            <Link to="/cooperatives" className="group bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-[#34C759]/20 cursor-pointer">
              <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#34C759] transition-colors">
                <Users className="w-6 h-6 text-black group-hover:text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Je suis une Coopérative</h3>
              <p className="text-gray-500 mb-8 leading-relaxed">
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