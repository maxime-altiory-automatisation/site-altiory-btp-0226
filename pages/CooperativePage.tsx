import React from 'react';
import { Layers, Zap, MessageCircle, Smartphone } from 'lucide-react';

const CooperativePage: React.FC = () => {
  const WHATSAPP_LINK = "https://wa.me/33743629049";

  return (
    <div className="animate-fade-in">
     {/* Hero */}
      <section className="px-6 md:px-12 pb-32 pt-20 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.95] mb-8">
              Votre Réseau. <span className="text-[#34C759]">Unifié.</span>
            </h1>
            <p className="text-xl text-gray-500 font-medium leading-relaxed mb-10">
              Ne laissez pas vos artisans se noyer dans l'administratif. Offrez-leur une solution co-construite avec vous, adaptée à VOS règles métier.
            </p>
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-[#34C759] text-white rounded-full font-semibold hover:bg-[#2dbb50] transition-colors shadow-xl shadow-[#34C759]/30"
            >
              Déployer chez mes adhérents
            </a>
          </div>
          <div className="relative">
             {/* Product Visual */}
            <div className="relative group overflow-hidden rounded-[3rem] shadow-2xl aspect-square">
   <img 
     src="https://i.postimg.cc/8PrzgMxw/3.webp" 
     alt="Application Artisan Altiory sur mobile" 
     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
     style={{ imageRendering: 'auto' }} 
   />
   <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-[3rem]"></div>
            </div>
          </div>
        </div>
      </section>
  

      {/* Problem Statement */}
      <section className="bg-[#F5F5F7] py-24 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold mb-6">Vos adhérents perdent de la marge, vous perdez du volume.</h2>
            <p className="text-gray-500 text-lg leading-relaxed">
              Des artisans mal organisés sont des clients fragiles. Les logiciels standards sont trop complexes pour eux. Ils finissent par ne rien utiliser. Nous ne vous vendons pas une licence. Nous créons votre standard.
            </p>
          </div>
        </div>
      </section>

      {/* The Approach - Design Partner */}
      <section className="py-32 px-6 md:px-12 max-w-[1440px] mx-auto">
         <div className="mb-20">
           <h2 className="text-5xl font-black tracking-tighter mb-4">Le Programme "Design Partner"</h2>
           <p className="text-xl text-gray-500">Une méthodologie unique pour les réseaux.</p>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 border border-gray-100 rounded-3xl bg-white shadow-sm">
               <span className="text-6xl font-black text-gray-100 mb-6 block">01</span>
               <h3 className="text-2xl font-bold mb-4">Socle Robuste</h3>
               <p className="text-gray-500">On part de notre socle Altiory éprouvé. Pas de développement from scratch risqué.</p>
            </div>
            <div className="p-8 border border-[#34C759] rounded-3xl bg-[#34C759]/5 shadow-sm relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10">
                 <Layers size={100} />
               </div>
               <span className="text-6xl font-black text-[#34C759] mb-6 block">02</span>
               <h3 className="text-2xl font-bold mb-4">Vos Règles</h3>
               <p className="text-gray-700">On intègre VOS règles spécifiques : Zones, Primes, Achats, Catalogue.</p>
            </div>
            <div className="p-8 border border-gray-100 rounded-3xl bg-white shadow-sm">
               <span className="text-6xl font-black text-gray-100 mb-6 block">03</span>
               <h3 className="text-2xl font-bold mb-4">Marque Blanche</h3>
               <p className="text-gray-500">Vous déployez une solution à votre image. Vos adhérents utilisent VOTRE outil.</p>
            </div>
         </div>
      </section>

      {/* Security & Zéro Risque */}
      <section className="bg-black text-white py-32 px-6 md:px-12 rounded-t-[3rem]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
           <div>
             <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-8">
               On gère la Tech, <br/>vous gardez la Relation.
             </h2>
             <a 
               href={WHATSAPP_LINK}
               target="_blank"
               rel="noopener noreferrer"
               className="inline-block px-8 py-4 border border-white/20 rounded-full font-bold hover:bg-white hover:text-black transition-all"
             >
               Lancer un Pilote (10 adhérents)
             </a>
           </div>
           
           <div className="space-y-8">
             <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full bg-[#34C759]/20 text-[#34C759] flex items-center justify-center flex-shrink-0">
                  <MessageCircle />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Zéro SAV pour vous</h4>
                  <p className="text-gray-400">Support WhatsApp dédié inclus directement avec vos adhérents.</p>
                </div>
             </div>
             <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full bg-[#34C759]/20 text-[#34C759] flex items-center justify-center flex-shrink-0">
                  <Zap />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Zéro Formation</h4>
                  <p className="text-gray-400">Adoption immédiate grâce au "Zéro App". Simple comme un SMS.</p>
                </div>
             </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default CooperativePage;