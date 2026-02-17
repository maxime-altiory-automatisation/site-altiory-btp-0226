import React from 'react';
import { Smartphone, CheckCircle, TrendingUp, FileCheck, Shield } from 'lucide-react';

const ArtisanPage: React.FC = () => {
  const WHATSAPP_LINK = "https://wa.me/33743629049";

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="px-6 md:px-12 pb-32 pt-20 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.95] mb-8">
              Le dimanche, c'est <span className="text-[#34C759]">sacré.</span>
            </h1>
            <p className="text-xl text-gray-500 font-medium leading-relaxed mb-10">
              L'outil de gestion le plus simple du marché. Si vos gars savent envoyer un SMS, ils savent utiliser Altiory.
            </p>
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-[#34C759] text-white rounded-full font-semibold hover:bg-[#2dbb50] transition-colors shadow-xl shadow-[#34C759]/30"
            >
              Essayer gratuitement
            </a>
          </div>
          <div className="relative">
             {/* Product Visual */}
            <div className="relative group overflow-hidden rounded-[3rem] shadow-2xl aspect-square">
   <img 
     src="https://i.postimg.cc/Hs7k1XFv/1.webp" 
     alt="Application Artisan Altiory sur mobile" 
     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
     style={{ imageRendering: 'auto' }} 
   />
   <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-[3rem]"></div>
</div>
          </div>
        </div>
      </section>

      {/* Bento Grid Features */}
      <section className="bg-black text-white py-32 px-6 md:px-12 rounded-t-[3rem]">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-24">
            <h2 className="text-5xl font-black tracking-tighter mb-6">Simplicité Radicale.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1: Simplicity */}
            <div className="bg-white/10 backdrop-blur-sm p-10 rounded-3xl border border-white/10 hover:border-[#34C759] transition-colors duration-500">
               <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-6">
                 <Smartphone className="text-[#34C759]" />
               </div>
               <h3 className="text-2xl font-bold mb-4">Zéro App.</h3>
               <p className="text-gray-400 leading-relaxed">
                 Pas de mot de passe. Pas de mise à jour. Vos équipes reçoivent un lien SMS à 18h. Ils valident en 10s.
               </p>
            </div>

            {/* Feature 2: ROI */}
            <div className="bg-white/10 backdrop-blur-sm p-10 rounded-3xl border border-white/10 hover:border-[#34C759] transition-colors duration-500 lg:col-span-2">
               <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-6">
                 <TrendingUp className="text-[#34C759]" />
               </div>
               <h3 className="text-2xl font-bold mb-4">Rentabilité Temps Réel.</h3>
               <p className="text-gray-400 leading-relaxed mb-6">
                 Suivi immédiat : Heures consommées vs Devis. Calcul automatique des marges nettes. N'attendez pas la fin du chantier pour savoir si vous avez gagné de l'argent.
               </p>
               <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                 <div className="h-full w-[70%] bg-[#34C759]"></div>
               </div>
               <div className="mt-2 text-xs text-[#34C759] font-mono">Bénéfice Chantier: Sécurisé</div>
            </div>

             {/* Feature 4: Conformité Juridique (NEW) */}
            <div className="bg-white/10 backdrop-blur-sm p-10 rounded-3xl border border-white/10 hover:border-[#34C759] transition-colors duration-500 lg:col-span-2">
               <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-6">
                 <Shield className="text-[#34C759]" />
               </div>
               <h3 className="text-2xl font-bold mb-4">Blindé contre les Prud'hommes.</h3>
               <p className="text-gray-400 leading-relaxed mb-8">
                 Chaque vendredi, vos employés reçoivent un récapitulatif de leurs heures. Ils valident et signent électroniquement sur leur mobile. 
                 <br/><br/>
                 <span className="text-white font-medium">Le résultat ?</span> En cas de contrôle URSSAF ou de litige, vous présentez un PDF horodaté, géolocalisé et signé. Incontestable.
               </p>
               
               {/* Visual Mockup of Signature */}
               <div className="bg-white/5 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 border border-white/5">
                  <div className="flex items-center gap-4">
                     <div className="h-10 w-10 rounded-full bg-gray-700 flex items-center justify-center text-xs font-bold border border-white/10">TD</div>
                     <div>
                        <div className="text-white font-medium">Validation Hebdo - S42</div>
                        <div className="text-gray-500 text-sm">Signé le 20 Oct à 17:45 par Thomas D.</div>
                     </div>
                  </div>
                  <div className="px-4 py-2 bg-[#34C759]/10 text-[#34C759] rounded-lg border border-[#34C759]/30 text-xs font-mono flex items-center gap-2">
                    <CheckCircle size={14} /> SIGNATURE CERTIFIÉE
                  </div>
               </div>
            </div>

            {/* Feature 3: Paie (Resized to 1 col) */}
            <div className="bg-white/10 backdrop-blur-sm p-10 rounded-3xl border border-white/10 hover:border-[#34C759] transition-colors duration-500">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-6">
                  <FileCheck className="text-[#34C759]" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Paie Automatisée.</h3>
                <ul className="space-y-4 text-gray-400 mb-8">
                  <li className="flex items-center gap-3"><CheckCircle size={20} className="text-[#34C759]" /> Heures supp' (25%, 50%)</li>
                  <li className="flex items-center gap-3"><CheckCircle size={20} className="text-[#34C759]" /> Paniers & Zones</li>
                  <li className="flex items-center gap-3"><CheckCircle size={20} className="text-[#34C759]" /> Export Excel propre</li>
                </ul>
                <a 
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 border border-[#34C759] text-[#34C759] rounded-lg font-mono text-sm hover:bg-[#34C759] hover:text-white transition-colors block text-center"
                >
                  Télécharger l'export
                </a>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className="py-32 px-6 md:px-12 text-center bg-gray-50">
        <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6">Moins cher qu'une seule erreur de chantier.</h2>
        <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto">
          Tarif simple. Sans engagement. Installation et paramétrage inclus par nos soins.
        </p>
        <a 
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-lg font-bold border-b-2 border-black pb-1 hover:text-[#34C759] hover:border-[#34C759] transition-colors"
        >
          Voir les tarifs
        </a>
      </section>
    </div>
  );
};

export default ArtisanPage;