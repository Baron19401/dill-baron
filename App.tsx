
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import FullMenuList from './components/FullMenuList';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import { soundService } from './soundService';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'menu'>('home');

  useEffect(() => {
    // Inizializza l'audio alla prima interazione
    const initAudio = () => {
      soundService.init();
      window.removeEventListener('click', initAudio);
    };
    window.addEventListener('click', initAudio);
    return () => window.removeEventListener('click', initAudio);
  }, []);

  const navigateTo = (page: 'home' | 'menu') => {
    setView(page);
    window.scrollTo(0, 0);
    
    setTimeout(() => {
      if ((window as any).refreshAnimations) {
        (window as any).refreshAnimations();
      }
    }, 10);
  };

  useEffect(() => {
    const refresh = () => {
      if ((window as any).refreshAnimations) {
        (window as any).refreshAnimations();
      }
    };
    refresh();
  }, [view]);

  return (
    <div className="min-h-screen selection:bg-amber-500 selection:text-white">
      <Navbar onNavigate={navigateTo} currentView={view} />
      <main key={view}>
        {view === 'home' ? (
          <>
            <Hero onNavigate={navigateTo} />
            
            <section id="story" className="py-40 bg-white">
              <div className="max-w-7xl mx-auto px-6 reveal">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
                  <div className="lg:col-span-5 space-y-10 stagger-item">
                    <div>
                      <span className="text-amber-600 font-bold uppercase tracking-[0.6em] text-[10px] mb-6 block">La Nostra Filosofia</span>
                      <h3 className="text-6xl md:text-8xl font-serif font-bold text-stone-950 mb-8 leading-[0.9] tracking-tighter">Inseguendo <br/> la Perfezione.</h3>
                    </div>
                    <p className="text-stone-600 text-xl font-light leading-relaxed">
                      Dillà nasce dal desiderio di elevare la tradizione gastronomica italiana a nuove vette di ricercatezza. Ogni ingrediente è selezionato personalmente dai nostri chef presso produttori d'eccellenza.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 pt-10 border-t border-stone-100">
                      <div className="space-y-4">
                        <div className="w-14 h-14 bg-stone-950 text-amber-500 rounded-2xl flex items-center justify-center font-serif text-2xl italic shadow-xl">M</div>
                        <h4 className="font-bold text-stone-950 uppercase tracking-[0.3em] text-[10px]">Materia Prima</h4>
                        <p className="text-stone-500 text-sm font-light leading-relaxed">Ricerca instancabile del miglior prodotto stagionale.</p>
                      </div>
                      <div className="space-y-4">
                        <div className="w-14 h-14 bg-amber-500 text-stone-950 rounded-2xl flex items-center justify-center font-serif text-2xl italic shadow-xl">T</div>
                        <h4 className="font-bold text-stone-950 uppercase tracking-[0.3em] text-[10px]">Tecnica Moderna</h4>
                        <p className="text-stone-500 text-sm font-light leading-relaxed">Innovazione e rispetto fusi in un'opera d'arte.</p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-7 grid grid-cols-12 gap-4 h-[600px] md:h-[800px] reveal" style={{ animationDelay: '0.2s' }}>
                    <div className="col-span-7 h-full overflow-hidden rounded-[3rem] shadow-2xl hover:-translate-y-2 transition-transform duration-700">
                      <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80" className="w-full h-full object-cover" alt="Restaurant Interior" />
                    </div>
                    <div className="col-span-5 flex flex-col gap-4">
                      <div className="h-1/2 overflow-hidden rounded-[3rem] shadow-xl hover:-translate-y-2 transition-transform duration-700">
                        <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=600&q=80" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" alt="Plating Detail" />
                      </div>
                      <div className="h-1/2 overflow-hidden rounded-[3rem] shadow-xl hover:-translate-y-2 transition-transform duration-700">
                        <img src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=80" className="w-full h-full object-cover" alt="Wine Cellar" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <Reviews />

            <Menu onNavigateToMenu={() => navigateTo('menu')} />
            
            <section className="py-60 bg-stone-950 text-center px-6 relative overflow-hidden">
              <div className="absolute inset-0">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-900/10 rounded-full blur-[180px]"></div>
              </div>
              <div className="max-w-5xl mx-auto relative z-10 reveal">
                <span className="text-[60px] md:text-[120px] font-serif text-amber-500/20 leading-none mb-10 block stagger-item">"</span>
                <h4 className="text-4xl md:text-7xl font-serif font-light text-white leading-[1.2] mb-16 italic tracking-tight stagger-item">
                  La cucina è di per sé scienza, <br className="hidden md:block" />
                  sta al cuoco farla diventare arte.
                </h4>
                <div className="flex items-center justify-center gap-6 stagger-item">
                  <div className="w-16 h-[1px] bg-white/20"></div>
                  <p className="text-amber-500 font-bold uppercase tracking-[0.6em] text-[12px]">Gualtiero Marchesi</p>
                  <div className="w-16 h-[1px] bg-white/20"></div>
                </div>
              </div>
            </section>
          </>
        ) : (
          <FullMenuList />
        )}
      </main>
      <Footer />
    </div>
  );
};

export default App;
