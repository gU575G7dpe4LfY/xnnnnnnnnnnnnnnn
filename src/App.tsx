import React, { useEffect, useRef } from 'react';
import { VideoBackground } from './components/VideoBackground';
import { MatrixText } from './components/MatrixText';
import { AuthModal } from './components/AuthModal';
import { ServicesPage } from './components/ServicesPage';
import { PaymentPage } from './components/PaymentPage';
import { AccountsPage } from './components/AccountsPage';

function App() {
  const appRef = useRef<HTMLDivElement>(null);
  const [showServices, setShowServices] = React.useState(false);
  const [isTransitioningToServices, setIsTransitioningToServices] = React.useState(false);
  const [showJailbreak, setShowJailbreak] = React.useState(false);
  const [isTransitioningToAccounts, setIsTransitioningToAccounts] = React.useState(false);
  const [showPayment, setShowPayment] = React.useState(false);
  const [isTransitioningToPayment, setIsTransitioningToPayment] = React.useState(false);
  const [showAuthModal, setShowAuthModal] = React.useState(false);
  const [orderData, setOrderData] = React.useState<{
    service: string;
    platform: string;
    quantity: number;
    price: number;
  } | null>(null);

  useEffect(() => {
    // Activation optimisée du son
    const enableAudio = async () => {
      try {
        const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioContext) {
          const audioContext = new AudioContext();
          if (audioContext.state === 'suspended') {
            await audioContext.resume();
          }
        }
      } catch (error) {
        console.log('Audio setup:', error);
      }
    };

    enableAudio();
  }, []);

  const handleServicesClick = () => {
    setIsTransitioningToServices(true);
    setTimeout(() => {
      setShowServices(true);
      setIsTransitioningToServices(false);
    }, 400);
  };

  const handleBackToMain = () => {
    setIsTransitioningToServices(true);
    setTimeout(() => {
      setShowServices(false);
      setIsTransitioningToServices(false);
    }, 400);
  };

  const handleJailbreakClick = () => {
    setIsTransitioningToAccounts(true);
    setTimeout(() => {
      setShowJailbreak(true);
      setIsTransitioningToAccounts(false);
    }, 400);
  };

  const handleBackFromAccounts = () => {
    setIsTransitioningToAccounts(true);
    setTimeout(() => {
      setShowJailbreak(false);
      setIsTransitioningToAccounts(false);
    }, 400);
  };

  const handleOrderClick = (service: string, platform: string, quantity: number, price: number) => {
    setOrderData({ service, platform, quantity, price });
    setIsTransitioningToPayment(true);
    
    setTimeout(() => {
      setShowServices(false);
      setShowPayment(true);
      setIsTransitioningToPayment(false);
    }, 400);
  };

  const handleBackFromPayment = () => {
    setIsTransitioningToPayment(true);
    
    setTimeout(() => {
      setShowPayment(false);
      setShowServices(true);
      setIsTransitioningToPayment(false);
      setOrderData(null);
    }, 400);
  };

  // Utiliser le bon chemin pour la vidéo
  const videoUrl = "/unwatermark_ssstik.io_@qwack.___1755266962391.mp4";

  if (showJailbreak) {
    return (
      <>
        <div className={`transition-all duration-400 ease-out ${
          isTransitioningToAccounts 
            ? 'opacity-0 scale-95 blur-sm' 
            : 'opacity-100 scale-100'
        }`}>
          <AccountsPage 
            onBack={handleBackFromAccounts} 
            onOrderClick={handleOrderClick} 
          />
        </div>
        
        {/* Overlay de transition simple */}
        <div className={`
          fixed inset-0 z-40 pointer-events-none
          transition-all duration-400 ease-out
          ${isTransitioningToAccounts 
            ? 'bg-gradient-to-br from-black via-gray-900 to-black opacity-100' 
            : 'bg-transparent opacity-0'}
        `} />
      </>
    );
  }

  if (showPayment && orderData) {
    return (
      <>
        <div className={`transition-all duration-400 ease-out ${
          isTransitioningToPayment 
            ? 'opacity-0 scale-95 blur-sm' 
            : 'opacity-100 scale-100'
        }`}>
          <PaymentPage onBack={handleBackFromPayment} orderData={orderData} />
        </div>
        
        {/* Overlay de transition simple */}
        <div className={`
          fixed inset-0 z-40 pointer-events-none
          transition-all duration-400 ease-out
          ${isTransitioningToPayment 
            ? 'bg-gradient-to-br from-black via-cyan-900/20 to-black opacity-100' 
            : 'bg-transparent opacity-0'}
        `} />
      </>
    );
  }

  if (showServices) {
    return (
      <>
        <div className={`transition-all duration-400 ease-out ${
          isTransitioningToServices || isTransitioningToPayment
            ? 'opacity-0 scale-95 blur-sm' 
            : 'opacity-100 scale-100'
        }`}>
          <ServicesPage onBack={handleBackToMain} onOrderClick={handleOrderClick} />
        </div>
        
        {/* Overlay de transition simple */}
        <div className={`
          fixed inset-0 z-40 pointer-events-none
          transition-all duration-400 ease-out
          ${isTransitioningToServices || isTransitioningToPayment
            ? `bg-gradient-to-br from-black via-${isTransitioningToPayment ? 'cyan' : 'red'}-900/20 to-black opacity-100`
            : 'bg-transparent opacity-0'}
        `} />
      </>
    );
  }

  return (
    <>
      <div 
        ref={appRef}
        className={`
          min-h-screen bg-black overflow-hidden relative antialiased professional-shadow gpu-accelerated
          transition-all duration-400 ease-out
          ${isTransitioningToServices 
            ? 'opacity-0 scale-95 blur-sm' 
            : 'opacity-100 scale-100'}
        `}
      >
        <VideoBackground videoUrl={videoUrl} />
        
        {/* Overlay optimisé pour le contraste */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/30 pointer-events-none z-5" />
        
        {/* Indicateur de statut des services - compact en haut à droite */}
        <div className="absolute top-2 right-2 sm:top-4 sm:right-4 z-30">
          {/* Bouton de connexion/inscription */}
          <div className="mb-3 sm:mb-4">
            <button
              onClick={() => setShowAuthModal(true)}
              className="group relative px-3 sm:px-4 py-2 sm:py-3 bg-black/80 backdrop-blur-sm
                        border border-cyan-400/40 rounded-lg overflow-hidden
                        text-cyan-400 font-mono font-bold text-xs sm:text-sm tracking-[0.1em]
                        transition-all duration-300 ease-out
                        hover:text-white hover:scale-105 hover:border-cyan-400/70
                        active:scale-95 transform-gpu cursor-pointer
                        shadow-[0_0_20px_rgba(0,255,255,0.3)] hover:shadow-[0_0_30px_rgba(0,255,255,0.5)]"
              style={{
                fontFamily: "'Audiowide', 'Share Tech Mono', 'Orbitron', monospace",
                textShadow: '0 0 10px #00FFFF',
                boxShadow: '0 0 20px rgba(0,255,255,0.3), inset 0 0 20px rgba(0,255,255,0.1)'
              }}
            >
              {/* Effet lumineux externe */}
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400/20 via-cyan-400/30 to-cyan-400/20 
                             opacity-0 group-hover:opacity-100 transition-all duration-300 blur-sm -z-10" />
              
              {/* Fond subtil au hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/5 via-cyan-400/10 to-cyan-400/5 
                             opacity-0 group-hover:opacity-100 transition-all duration-300" />
              
              {/* Ligne de scan minimaliste */}
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent
                             opacity-0 group-hover:opacity-100 transition-all duration-300" />
              <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent
                             opacity-0 group-hover:opacity-100 transition-all duration-300" />
              
              {/* Texte avec icône */}
              <div className="relative z-10 flex items-center gap-1.5 sm:gap-2">
                <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span className="transition-all duration-300 group-hover:text-white">
                  COMPTE
                </span>
              </div>
            </button>
          </div>
          
          <div className="bg-black/80 backdrop-blur-sm border border-cyan-400/40 rounded-lg p-2 sm:p-3
                          shadow-[0_0_20px_rgba(0,255,255,0.2)] hover:shadow-[0_0_30px_rgba(0,255,255,0.3)]
                          transition-all duration-500 animate-float-gentle">
            <div className="flex items-center gap-1 sm:gap-1.5 mb-1.5 sm:mb-2">
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" 
                   style={{ boxShadow: '0 0 10px #00FFFF' }} />
              <h3 className="text-cyan-400 font-mono font-bold text-[10px] sm:text-sm tracking-[0.05em] sm:tracking-[0.1em]"
                  style={{ 
                    textShadow: '0 0 10px #00FFFF',
                    fontFamily: "'Audiowide', 'Share Tech Mono', 'Orbitron', monospace"
                  }}>
                STATUT SERVICES
              </h3>
            </div>
            
            <div className="space-y-1 sm:space-y-1.5">
              {/* Service Vues/Followers */}
              <div className="flex items-center justify-between gap-1.5 sm:gap-3 bg-black/40 rounded px-1.5 sm:px-2 py-1 sm:py-1.5 border border-cyan-400/20">
                <div className="flex items-center gap-1 sm:gap-1.5">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" 
                       style={{ boxShadow: '0 0 8px #22C55E' }} />
                  <span className="text-cyan-400/80 font-mono text-[9px] sm:text-xs font-bold">
                    Vues/Followers
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-green-400 font-mono text-[9px] sm:text-xs font-bold animate-pulse"
                        style={{ textShadow: '0 0 8px #22C55E' }}>
                    ONLINE
                  </span>
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                </div>
              </div>
              
              {/* Service Comptes/Tokens */}
              <div className="flex items-center justify-between gap-1.5 sm:gap-3 bg-black/40 rounded px-1.5 sm:px-2 py-1 sm:py-1.5 border border-red-400/20">
                <div className="flex items-center gap-1 sm:gap-1.5">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" 
                       style={{ boxShadow: '0 0 8px #22C55E' }} />
                  <span className="text-red-400/80 font-mono text-[9px] sm:text-xs font-bold">
                    Comptes/Tokens
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-green-400 font-mono text-[9px] sm:text-xs font-bold animate-pulse"
                        style={{ textShadow: '0 0 8px #22C55E' }}>
                    ONLINE
                  </span>
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                </div>
              </div>
            </div>
            
            {/* Ligne de scan décorative */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent
                           opacity-0 hover:opacity-100 transition-all duration-300" />
          </div>
        </div>
        
        {/* Particules Matrix réduites */}
        <div className="absolute inset-0 pointer-events-none z-5">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="absolute text-cyan-400/60 font-mono text-sm animate-matrix-rain"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 4}s`,
                animationDuration: `${4 + Math.random() * 2}s`
              }}
            >
              {['0', '1', 'X', '#'][Math.floor(Math.random() * 4)]}
            </div>
          ))}
        </div>
        
        <div className="absolute inset-0 flex items-center justify-center z-10 p-4 gpu-accelerated">
          <MatrixText />
        </div>
        
        {/* Bouton Matrix avancé pour la boutique */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30 px-4">
          {/* Onglet Services */}
          <div className="mb-4 sm:mb-6 text-center">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold font-mono text-white tracking-[0.1em] sm:tracking-[0.2em] mb-2"
                style={{
                  fontFamily: "'Orbitron', monospace",
                  textShadow: '0 0 20px rgba(255,255,255,0.8), 0 0 40px rgba(255,255,255,0.6), 0 0 60px rgba(255,255,255,0.4)'
                }}>
              SERVICES
            </h2>
          </div>
          
          <div className="flex justify-center">
            <div className="flex flex-col gap-3 sm:gap-4 w-full max-w-xs sm:max-w-none">
              <button 
                onClick={handleServicesClick}
                disabled={isTransitioningToServices}
                className="group relative px-4 sm:px-8 py-3 sm:py-4 bg-black/80 backdrop-blur-sm
                          border border-cyan-400/40 overflow-hidden rounded-xl
                          text-cyan-400 font-bold text-sm sm:text-base md:text-lg tracking-[0.1em] sm:tracking-[0.15em]
                          transition-all duration-300 ease-out
                          hover:text-white hover:scale-[1.02] hover:border-cyan-400/70
                          active:scale-[0.98] transform-gpu cursor-pointer
                          disabled:opacity-50 disabled:cursor-not-allowed
                          w-full sm:min-w-[280px] md:min-w-[320px] font-mono
                          hover:shadow-lg hover:shadow-cyan-400/20
                          shadow-[0_0_20px_rgba(0,255,255,0.3)] hover:shadow-[0_0_30px_rgba(0,255,255,0.5)]"
                style={{
                  fontFamily: "'Audiowide', 'Share Tech Mono', 'Orbitron', monospace",
                  textShadow: '0 0 10px #00FFFF',
                  boxShadow: '0 0 20px rgba(0,255,255,0.3), inset 0 0 20px rgba(0,255,255,0.1)'
                }}
              >
                {/* Effet lumineux externe */}
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400/20 via-cyan-400/30 to-cyan-400/20 
                               opacity-0 group-hover:opacity-100 transition-all duration-300 blur-sm -z-10" />
                
                {/* Fond subtil au hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/5 via-cyan-400/10 to-cyan-400/5 
                               opacity-0 group-hover:opacity-100 transition-all duration-300" />
                
                {/* Ligne de scan minimaliste */}
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent
                               opacity-0 group-hover:opacity-100 transition-all duration-300" />
                <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent
                               opacity-0 group-hover:opacity-100 transition-all duration-300" />
                
                {/* Texte principal épuré */}
                <span className="relative z-10 transition-all duration-300 group-hover:text-white text-center
                                block font-bold"
                      style={{
                        fontFamily: "'Audiowide', 'Share Tech Mono', 'Orbitron', monospace",
                        letterSpacing: '0.1em'
                      }}>
                  VUES, FOLLOWERS HQ
                </span>
              </button>

              {/* Bouton COMPTES, TOKENS */}
              <button 
                onClick={handleJailbreakClick}
                disabled={isTransitioningToAccounts}
                className="group relative px-4 sm:px-8 py-3 sm:py-4 bg-black/80 backdrop-blur-sm
                          border border-red-400/40 overflow-hidden rounded-xl
                          text-red-400 font-bold text-sm sm:text-base md:text-lg tracking-[0.1em] sm:tracking-[0.15em]
                          transition-all duration-300 ease-out
                          hover:text-white hover:scale-[1.02] hover:border-red-400/70
                          active:scale-[0.98] transform-gpu cursor-pointer
                          disabled:opacity-50 disabled:cursor-not-allowed
                          w-full sm:min-w-[280px] md:min-w-[320px] font-mono
                          hover:shadow-lg hover:shadow-red-400/20
                          shadow-[0_0_20px_rgba(255,0,65,0.3)] hover:shadow-[0_0_30px_rgba(255,0,65,0.5)]"
                style={{
                  fontFamily: "'Audiowide', 'Share Tech Mono', 'Orbitron', monospace",
                  textShadow: '0 0 10px #FF0041',
                  boxShadow: '0 0 20px rgba(255,0,65,0.3), inset 0 0 20px rgba(255,0,65,0.1)'
                }}
              >
                {/* Effet lumineux externe */}
                <div className="absolute -inset-1 bg-gradient-to-r from-red-400/20 via-red-400/30 to-red-400/20 
                               opacity-0 group-hover:opacity-100 transition-all duration-300 blur-sm -z-10" />
                
                {/* Fond subtil au hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-red-400/5 via-red-400/10 to-red-400/5 
                               opacity-0 group-hover:opacity-100 transition-all duration-300" />
                
                {/* Ligne de scan minimaliste */}
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-red-400/60 to-transparent
                               opacity-0 group-hover:opacity-100 transition-all duration-300" />
                <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-red-400/60 to-transparent
                               opacity-0 group-hover:opacity-100 transition-all duration-300" />
                
                {/* Texte principal épuré */}
                <span className="relative z-10 transition-all duration-300 group-hover:text-white text-center
                                block font-bold"
                      style={{
                        fontFamily: "'Audiowide', 'Share Tech Mono', 'Orbitron', monospace",
                        letterSpacing: '0.1em'
                      }}>
                  COMPTES, TOKENS
                </span>
              </button>
            </div>
          </div>
        </div>
        
        {/* Overlay de transition simple pour la page principale */}
        <div className={`
          fixed inset-0 z-40 pointer-events-none
          transition-all duration-400 ease-out
          ${isTransitioningToServices || isTransitioningToAccounts
            ? 'bg-gradient-to-br from-black via-gray-900 to-black opacity-100' 
            : 'bg-transparent opacity-0'}
        `} />
        
        {/* Texte Arasaka optimisé */}
        <div className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 select-none z-20">
          <div className="relative will-change-transform">
            <div className="relative z-10">
              <p className="relative text-xs sm:text-base md:text-lg font-bold font-mono text-red-400
                             tracking-[0.1em] sm:tracking-[0.2em] transition-all duration-300 ease-out
                             hover:text-red-300 will-change-transform"
                 style={{
                   textShadow: '0 0 10px #FF0041, 0 0 20px #FF0041, 0 0 30px #FF0041'
                 }}>
                discord : arasaka.exe
              </p>
            </div>
          </div>
        </div>
        
        {/* Indicateur optimisé */}
        <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 z-20 opacity-70 hover:opacity-100 transition-all duration-500"
             style={{ marginTop: '120px' }}>
          <div className="relative bg-black/30 backdrop-blur-sm rounded px-1.5 sm:px-2 py-0.5 sm:py-1 border border-pink-400/30
                          text-pink-300 text-[10px] sm:text-xs font-mono tracking-wider font-bold
                          hover:text-pink-100 hover:border-pink-400/60 transition-all duration-300"
               style={{
                 textShadow: '0 0 8px #FF1493, 0 0 16px #FF1493'
               }}>
            matrix services v0.8
          </div>
        </div>
      </div>
      
      {/* Modal d'authentification */}
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </>
  );
}

export default App;