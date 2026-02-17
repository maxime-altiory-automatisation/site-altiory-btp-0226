
import React from 'react';
import { Layers, Zap, MessageCircle } from 'lucide-react';

const CooperativePage: React.FC = () => {
  const WHATSAPP_LINK = "https://wa.me/33743629049";

  return (
    <div className="animate-fade-in overflow-hidden">
     {/* Hero */}
      <section className="px-5 md:px-12 pb-20 md:pb-32 pt-10 md:pt-20 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="text-center lg:text-left order-2 lg:order-1">
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter leading-[1] md:leading-[0.95] mb-6 md:mb-8">
              Votre Réseau. <span className="text-[#34C759]">Unifié.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-500 font-medium leading-relaxed mb-8 md:mb-10 max-w-xl mx-auto lg:mx-0">
              Ne laissez pas vos artisans se noyer dans l'administratif. Offrez-leur une solution adaptée à vos règles métier.
            </p>
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-[#34C759] text-white rounded-full font-semibold hover:bg-[#2dbb50] transition-colors shadow-xl shadow-[#34C759]/30 w-full sm:w-auto text-center"
            >
              Déployer dans mon réseau
            </a>
          </div>
          <div className="relative order-1 lg:order-2">
            <div className="relative group overflow-hidden rounded-[2rem] md:rounded-[3rem] shadow-2xl aspect-[4/3] sm:aspect-square">
               <img 
                 src="https://i.postimg.cc/8PrzgMxw/3.webp" 
                 alt="Application Artisan Altiory" 
                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
               />
               <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-[2rem] md:rounded-[3rem]"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="bg-[#F5F5F7] py-16 md:py-24 px-5 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">Vos adhérents perdent de la marge.</h2>
            <p className="text-gray-500 text-base md:text-lg leading-relaxed">
              Des artisans mal organisés sont des clients fragiles. Les logiciels standards sont trop complexes pour eux. Nous créons votre standard métier.
            </p>
          </div>
        </div>
      </section>

      {/* Design Partner */}
      <section className="py-20 md:py-32 px-5 md:px-12 max-w-[1440px] mx-auto">
         <div className="mb-12 md:mb-20">
           <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">Programme "Design Partner"</h2>
           <p className="text-lg md:text-xl text-gray-500">Une méthodologie unique pour les réseaux.</p>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="p-8 border border-gray-100 rounded-3xl bg-white shadow-sm">
               <span className="text-5xl md:text-6xl font-black text-gray-100 mb-6 block">01</span>
               <h3 className="text-xl md:text-2xl font-bold mb-4">Socle Robuste</h3>
               <p className="text-gray-500 text-sm md:text-base leading-relaxed">Socle Altiory éprouvé. Pas de développement risqué.</p>
            </div>
            <div className="p-8 border border-[#34C759] rounded-3xl bg-[#34C759]/5 shadow-sm relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-5">
                 <Layers size={80} />
               </div>
               <span className="text-5xl md:text-6xl font-black text-[#34C759] mb-6 block">02</span>
               <h3 className="text-xl md:text-2xl font-bold mb-4">Vos Règles</h3>
               <p className="text-gray-700 text-sm md:text-base leading-relaxed">Intégration de VOS spécificités : Zones, Primes, Catalogue.</p>
            </div>
            <div className="p-8 border border-gray-100 rounded-3xl bg-white shadow-sm">
               <span className="text-5xl md:text-6xl font-black text-gray-100 mb-6 block">03</span>
               <h3 className="text-xl md:text-2xl font-bold mb-4">Marque Blanche</h3>
               <p className="text-gray-500 text-sm md:text-base leading-relaxed">Une solution à votre image. Vos adhérents utilisent VOTRE outil.</p>
            </div>
         </div>
      </section>

      {/* Security */}
      <section className="bg-black text-white py-20 md:py-32 px-5 md:px-12 rounded-t-[2rem] md:rounded-t-[3rem]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
           <div>
             <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-8 text-center md:text-left">
               On gère la Tech, <br/>vous gardez la Relation.
             </h2>
             <a 
               href={WHATSAPP_LINK}
               target="_blank"
               rel="noopener noreferrer"
               className="w-full md:w-auto px-8 py-4 border border-white/20 rounded-full font-bold hover:bg-white hover:text-black transition-all block text-center"
             >
               Lancer un Pilote
             </a>
           </div>
           
           <div className="space-y-6 md:space-y-8">
             <div className="flex gap-4 md:gap-6">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#34C759]/20 text-[#34C759] flex items-center justify-center flex-shrink-0">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <h4 className="text-lg md:text-xl font-bold mb-2">Zéro SAV pour vous</h4>
                  <p className="text-gray-400 text-sm md:text-base">Support WhatsApp dédié inclus directement.</p>
                </div>
             </div>
             <div className="flex gap-4 md:gap-6">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#34C759]/20 text-[#34C759] flex items-center justify-center flex-shrink-0">
                  <Zap size={20} />
                </div>
                <div>
                  <h4 className="text-lg md:text-xl font-bold mb-2">Zéro Formation</h4>
                  <p className="text-gray-400 text-sm md:text-base">Adoption immédiate. Simple comme un SMS.</p>
                </div>
             </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default CooperativePage;
