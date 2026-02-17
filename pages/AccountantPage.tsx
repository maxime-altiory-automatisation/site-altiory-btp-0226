import React from 'react';
import { Database, Clock, ShieldCheck, CheckCircle, Smartphone } from 'lucide-react';

const AccountantPage: React.FC = () => {
  const WHATSAPP_LINK = "https://wa.me/33743629049";

  const softwareLogos = [
    { name: 'Silae', url: 'https://i.postimg.cc/1Xd0nwKk/logo_my_silae_color.webp' },
    { name: 'Sage', url: 'https://i.postimg.cc/mkn3zCwW/Sage_logo_svg_svg.webp' },
    { name: 'Cegid', url: 'https://i.postimg.cc/Fz6bd3Z5/Cegid_logo_20182.webp' },
    { name: 'EBP', url: 'https://i.postimg.cc/8cYdJMHV/te_le_chargement.webp' },
    { name: 'PayFit', url: 'https://i.postimg.cc/8cYdJMH8/Payfit_logo_blue.webp' }
  ];

  return (
    <div className="animate-fade-in">
     {/* Hero */}
      <section className="px-6 md:px-12 pb-32 pt-20 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.95] mb-8">
             La Paie. Juste. <br/><span className="text-[#34C759]">À l'heure.</span>
            </h1>
            <p className="text-xl text-gray-500 font-medium leading-relaxed mb-10">
             Arrêtez de courir après les variables de paie le 5 du mois. Recevez des exports parfaits. Directement exploitables.
            </p>
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-[#34C759] text-white rounded-full font-semibold hover:bg-[#2dbb50] transition-colors shadow-xl shadow-[#34C759]/30"
            >
              Déployer chez mes clients
            </a>
          </div>
          <div className="relative">
             {/* Product Visual */}
            <div className="relative group overflow-hidden rounded-[3rem] shadow-2xl aspect-square">
               <img 
                 src="https://i.postimg.cc/J4BzCZST/2.webp" 
                 alt="Interface Comptable Altiory" 
                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                 style={{ imageRendering: 'auto' }} 
               />
               <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-[3rem]"></div>
            </div>
          </div>
        </div>
      </section>
  

      {/* Pain Point Contrast */}
      <section className="bg-gray-900 text-white py-24 px-6 md:px-12">
         <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <h2 className="text-4xl font-black tracking-tighter text-gray-400 mb-4">AVANT</h2>
              <p className="text-xl leading-relaxed text-gray-500">
                Le cauchemar du 5 du mois. Des photos de feuilles froissées. Des heures illisibles. Des relances interminables.
              </p>
            </div>
            <div className="w-px h-32 bg-gray-800 hidden md:block"></div>
            <div className="flex-1">
              <h2 className="text-4xl font-black tracking-tighter text-white mb-4">MAINTENANT</h2>
              <p className="text-xl leading-relaxed">
                Des données validées par le client. Un fichier structuré. Zéro ressaisie.
              </p>
            </div>
         </div>
      </section>

      {/* Payroll Software Integration Logos */}
      <section className="py-32 bg-white border-b border-gray-100">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="text-center mb-16">
              <p className="text-sm font-bold text-[#34C759] uppercase tracking-widest mb-4">
                Interopérabilité Totale
              </p>
              <h2 className="text-3xl md:text-5xl font-black tracking-tighter">
                Exports natifs pour vos logiciels.
              </h2>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-8">
              {softwareLogos.map((software) => (
                <a 
                  key={software.name}
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block aspect-[3/2] bg-gray-50 rounded-[2rem] overflow-hidden border border-gray-100 transition-all duration-500 hover:shadow-2xl hover:shadow-black/5"
                >
                  <div className="absolute inset-0 flex items-center justify-center p-8 md:p-10">
                    <img 
                      src={software.url} 
                      alt={`Logo ${software.name}`} 
                      className="max-w-full max-h-full object-contain filter grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-110"
                      style={{ imageRendering: 'auto' }} 
                    />
                  </div>
                  <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-[2rem]"></div>
                </a>
              ))}
            </div>
        </div>
      </section>

      {/* Bento Grid Benefits */}
      <section className="py-32 px-6 md:px-12 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {/* Card 1 */}
           <div className="bg-gray-50 p-10 rounded-[2.5rem] hover:shadow-lg transition-shadow">
              <Database className="w-10 h-10 text-[#34C759] mb-6" />
              <h3 className="text-2xl font-bold mb-4">Zéro Ressaisie.</h3>
              <p className="text-gray-500 leading-relaxed">
                Nous générons un fichier structuré (CSV/Excel). Compatible Silae, Sage, Cegid, EBP. Vous importez. C'est fini.
              </p>
           </div>
           
           {/* Card 2 */}
           <div className="bg-gray-50 p-10 rounded-[2.5rem] hover:shadow-lg transition-shadow">
              <Clock className="w-10 h-10 text-[#34C759] mb-6" />
              <h3 className="text-2xl font-bold mb-4">Calculs Natifs.</h3>
              <p className="text-gray-500 leading-relaxed">
                Heures Supp (25%, 50%), Paniers, Zones, Grands Déplacements. Tout est pré-calculé selon la convention du BTP.
              </p>
           </div>

           {/* Card 3 */}
           <div className="bg-gray-50 p-10 rounded-[2.5rem] hover:shadow-lg transition-shadow">
              <ShieldCheck className="w-10 h-10 text-[#34C759] mb-6" />
              <h3 className="text-2xl font-bold mb-4">Données Validées.</h3>
              <p className="text-gray-500 leading-relaxed">
                Le client valide les heures en amont. Vous ne recevez que du "propre". Plus d'aller-retour pour vérifier une absence.
              </p>
           </div>
        </div>
      </section>

      {/* Partnership Program */}
      <section className="bg-[#1D1D1F] text-white py-32 px-6 md:px-12 rounded-t-[3rem]">
         <div className="max-w-[1440px] mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start mb-20">
               <div>
                 <span className="inline-block px-4 py-1 rounded-full border border-[#34C759] text-[#34C759] text-sm font-bold mb-6">PARTENARIAT CERTIFIÉ</span>
                 <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-6">Gagnez plus. Faites moins.</h2>
                 <p className="text-gray-400 text-xl max-w-xl">Devenez Partenaire Prescripteur Altiory.</p>
               </div>
               <a 
                 href={WHATSAPP_LINK}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="mt-8 md:mt-0 px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-gray-200 transition-colors inline-block"
               >
                 Devenir Partenaire
               </a>
            </div>

            <div className="space-y-12">
               <div className="flex items-start gap-6 border-b border-gray-800 pb-12">
                  <span className="text-4xl font-black text-[#34C759]">10%</span>
                  <div>
                    <h4 className="text-2xl font-bold mb-2">Revenu Récurrent</h4>
                    <p className="text-gray-400">De commission sur chaque abonnement client, pendant 1 an.</p>
                  </div>
               </div>
               <div className="flex items-start gap-6 border-b border-gray-800 pb-12">
                  <CheckCircle className="w-10 h-10 text-[#34C759]" />
                  <div>
                    <h4 className="text-2xl font-bold mb-2">Image Innovante</h4>
                    <p className="text-gray-400">Proposez une solution moderne à vos clients BTP. Digitalisez leur dossier social sans effort.</p>
                  </div>
               </div>
               <div className="flex items-start gap-6">
                  <ShieldCheck className="w-10 h-10 text-[#34C759]" />
                  <div>
                    <h4 className="text-2xl font-bold mb-2">Sécurité</h4>
                    <p className="text-gray-400">Moins d'erreurs humaines. Moins de risques URSSAF et Prud'hommes. Des dossiers en béton.</p>
                  </div>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default AccountantPage;