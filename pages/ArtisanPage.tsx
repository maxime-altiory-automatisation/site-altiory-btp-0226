
import React from 'react';
import { Smartphone, CheckCircle, TrendingUp, FileCheck, Shield } from 'lucide-react';

const ArtisanPage: React.FC = () => {
  const WHATSAPP_LINK = "https://wa.me/33743629049";

  return (
    <div className="animate-fade-in overflow-hidden">
      {/* Hero */}
      <section className="px-5 md:px-12 pb-20 md:pb-32 pt-10 md:pt-20 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="text-center lg:text-left order-2 lg:order-1">
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter leading-[1] md:leading-[0.95] mb-6 md:mb-8">
              Le dimanche, c'est <span className="text-[#34C759]">sacré.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-500 font-medium leading-relaxed mb-8 md:mb-10 max-w-xl mx-auto lg:mx-0">
              L'outil de gestion le plus simple du marché. Si vos gars savent envoyer un SMS, ils savent utiliser Altiory.
            </p>
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-[#34C759] text-white rounded-full font-semibold hover:bg-[#2dbb50] transition-colors shadow-xl shadow-[#34C759]/30 w-full sm:w-auto text-center"
            >
              Essayer gratuitement
            </a>
          </div>
          <div className="relative order-1 lg:order-2">
            <div className="relative group overflow-hidden rounded-[2rem] md:rounded-[3rem] shadow-2xl aspect-[4/3] sm:aspect-square">
               <img 
                 src="https://i.postimg.cc/Hs7k1XFv/1.webp" 
                 alt="Application Artisan Altiory" 
                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
               />
               <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-[2rem] md:rounded-[3rem]"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid Features */}
      <section className="bg-black text-white py-20 md:py-32 px-5 md:px-12 rounded-t-[2rem] md:rounded-t-[3rem]">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-12 md:mb-24">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4 md:mb-6">Simplicité Radicale.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Feature 1 */}
            <div className="bg-white/10 backdrop-blur-sm p-8 md:p-10 rounded-3xl border border-white/10 hover:border-[#34C759] transition-colors duration-500">
               <div className="w-10 h-10 md:w-12 md:h-12 bg-white/10 rounded-full flex items-center justify-center mb-6">
                 <Smartphone className="text-[#34C759]" size={20} />
               </div>
               <h3 className="text-xl md:text-2xl font-bold mb-4">Zéro App.</h3>
               <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                 Pas de mot de passe. Pas de mise à jour. Vos équipes reçoivent un lien SMS à 18h. Ils valident en 10s.
               </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white/10 backdrop-blur-sm p-8 md:p-10 rounded-3xl border border-white/10 hover:border-[#34C759] transition-colors duration-500 lg:col-span-2">
               <div className="w-10 h-10 md:w-12 md:h-12 bg-white/10 rounded-full flex items-center justify-center mb-6">
                 <TrendingUp className="text-[#34C759]" size={20} />
               </div>
               <h3 className="text-xl md:text-2xl font-bold mb-4">Rentabilité Temps Réel.</h3>
               <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-6">
                 Suivi immédiat : Heures consommées vs Devis. Calcul automatique des marges nettes.
               </p>
               <div className="h-1.5 md:h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                 <div className="h-full w-[70%] bg-[#34C759]"></div>
               </div>
               <div className="mt-2 text-[10px] md:text-xs text-[#34C759] font-mono">Bénéfice Chantier: Sécurisé</div>
            </div>

             {/* Feature 4 */}
            <div className="bg-white/10 backdrop-blur-sm p-8 md:p-10 rounded-3xl border border-white/10 hover:border-[#34C759] transition-colors duration-500 lg:col-span-2">
               <div className="w-10 h-10 md:w-12 md:h-12 bg-white/10 rounded-full flex items-center justify-center mb-6">
                 <Shield className="text-[#34C759]" size={20} />
               </div>
               <h3 className="text-xl md:text-2xl font-bold mb-4">Blindé juridiquement.</h3>
               <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-8">
                 Chaque vendredi, vos employés reçoivent un récapitulatif. Ils valident et signent électroniquement.
               </p>
               
               <div className="bg-white/5 p-4 md:p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 border border-white/5">
                  <div className="flex items-center gap-4">
                     <div className="h-8 w-8 md:h-10 md:w-10 rounded-full bg-gray-700 flex items-center justify-center text-[10px] font-bold border border-white/10">TD</div>
                     <div>
                        <div className="text-white text-sm font-medium">Validation Hebdo - S42</div>
                        <div className="text-gray-500 text-xs">Signé par Thomas D.</div>
                     </div>
                  </div>
                  <div className="px-3 py-1.5 bg-[#34C759]/10 text-[#34C759] rounded-lg border border-[#34C759]/30 text-[10px] font-mono flex items-center gap-2">
                    <CheckCircle size={12} /> CERTIFIÉE
                  </div>
               </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-white/10 backdrop-blur-sm p-8 md:p-10 rounded-3xl border border-white/10 hover:border-[#34C759] transition-colors duration-500">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white/10 rounded-full flex items-center justify-center mb-6">
                  <FileCheck className="text-[#34C759]" size={20} />
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-4">Paie Automatisée.</h3>
                <ul className="space-y-3 text-gray-400 text-sm md:text-base mb-8">
                  <li className="flex items-center gap-3"><CheckCircle size={16} className="text-[#34C759]" /> Heures supp' (25%, 50%)</li>
                  <li className="flex items-center gap-3"><CheckCircle size={16} className="text-[#34C759]" /> Paniers & Zones</li>
                  <li className="flex items-center gap-3"><CheckCircle size={16} className="text-[#34C759]" /> Export Excel propre</li>
                </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className="py-20 md:py-32 px-5 md:px-12 text-center bg-gray-50">
        <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-4 md:mb-6">Abordable et puissant.</h2>
        <p className="text-base md:text-xl text-gray-500 mb-10 max-w-2xl mx-auto">
          Tarif simple. Sans engagement. Installation et paramétrage inclus par nos soins.
        </p>
        <a 
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-base md:text-lg font-bold border-b-2 border-black pb-1 hover:text-[#34C759] hover:border-[#34C759] transition-colors"
        >
          Voir les tarifs
        </a>
      </section>
    </div>
  );
};

export default ArtisanPage;
