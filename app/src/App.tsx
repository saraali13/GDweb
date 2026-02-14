import { useState, useEffect, useRef } from 'react';
import { Heart, Sparkles, Flower2, Gift, Stars, Music, Crown } from 'lucide-react';
import './App.css';

function App() {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [saidYes, setSaidYes] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [noButtonFloating, setNoButtonFloating] = useState(false);
  const [noButtonPath, setNoButtonPath] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const floatingHearts = Array.from({ length: 20 });
  const confettiVariants = [
    'confetti-variant-1',
    'confetti-variant-2',
    'confetti-variant-3',
    'confetti-variant-4',
    'confetti-variant-5',
    'confetti-variant-6',
    'confetti-variant-7',
    'confetti-variant-8',
    'confetti-variant-9',
    'confetti-variant-10',
  ];
  const confettiPieces = Array.from({ length: 50 });

  // Cycle through different floating paths for the No button
  useEffect(() => {
    if (!showLetter || saidYes || !noButtonFloating) return;
    
    const interval = setInterval(() => {
      setNoButtonPath((prev) => (prev + 1) % 4);
    }, 2000);
    
    return () => clearInterval(interval);
  }, [showLetter, saidYes, noButtonFloating]);

  // Handle envelope click
  const handleEnvelopeClick = () => {
    setEnvelopeOpened(true);
    setTimeout(() => {
      setShowLetter(true);
    }, 600);
  };

  // Handle "Yes" click
  const handleYesClick = () => {
    setSaidYes(true);
    setShowConfetti(true);
  };

  const handleNoClick = () => {
    setNoButtonFloating(true);
    setNoButtonPath((prev) => (prev + 1) % 4);
  };

  // Get animation class based on current path
  const getNoButtonAnimation = () => {
    const animations = ['float-path-1', 'float-path-2', 'float-path-3', 'float-path-4'];
    return animations[noButtonPath];
  };

  return (
    <div 
      ref={containerRef}
      className="min-h-screen w-full bg-gradient-to-br from-pink-100 via-rose-100 to-pink-200 relative overflow-hidden"
    >
      {/* Floating Background Hearts */}
      <div className="absolute inset-0 pointer-events-none floating-hearts">
        {floatingHearts.map((_, index) => (
          <div
            key={`heart-${index}`}
            className="absolute animate-float-heart floating-heart"
          >
            <Heart 
              className="text-pink-300/40 fill-pink-300/40 floating-heart-icon"
              size={24}
            />
          </div>
        ))}
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 animate-bounce-slow">
        <Flower2 className="text-rose-400" size={40} />
      </div>
      <div className="absolute top-20 right-20 animate-bounce-slow delay-1s">
        <Sparkles className="text-pink-400" size={35} />
      </div>
      <div className="absolute bottom-20 left-20 animate-bounce-slow delay-2s">
        <Stars className="text-rose-300" size={30} />
      </div>
      <div className="absolute bottom-10 right-10 animate-bounce-slow delay-0-5s">
        <Gift className="text-pink-400" size={40} />
      </div>
      <div className="absolute top-1/3 left-5 animate-bounce-slow delay-1-5s">
        <Music className="text-rose-300" size={25} />
      </div>
      <div className="absolute top-1/4 right-10 animate-bounce-slow delay-2-5s">
        <Crown className="text-pink-300" size={30} />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        
        {/* ENVELOPE SCREEN */}
        {!envelopeOpened && (
          <div className="text-center animate-fade-in">
            <p className="text-pink-600 text-lg mb-6 font-medium animate-pulse">
              You got a special letter! 💌
            </p>
            
            {/* Cute Envelope */}
            <div 
              onClick={handleEnvelopeClick}
              className="cursor-pointer transform transition-all duration-300 hover:scale-105"
            >
              <div className="envelope-container">
                {/* Envelope Body */}
                <div className="envelope-body">
                  {/* Envelope Flap */}
                  <div className="envelope-flap">
                    <div className="flap-triangle"></div>
                  </div>
                  
                  {/* Heart Seal */}
                  <div className="heart-seal">
                    <Heart className="text-rose-500 fill-rose-500" size={30} />
                  </div>
                  
                  {/* Envelope Pocket */}
                  <div className="envelope-pocket">
                    <div className="pocket-left"></div>
                    <div className="pocket-right"></div>
                    <div className="pocket-bottom"></div>
                  </div>
                </div>
              </div>
            </div>
            
            <p className="text-rose-500 mt-8 text-lg animate-bounce">
              Click to open! ✨
            </p>
          </div>
        )}

        {/* ENVELOPE OPENING ANIMATION */}
        {envelopeOpened && !showLetter && (
          <div className="text-center">
            <div className="envelope-container opening">
              <div className="envelope-body">
                <div className="envelope-flap open">
                  <div className="flap-triangle"></div>
                </div>
                <div className="heart-seal popping">
                  <Heart className="text-rose-500 fill-rose-500" size={30} />
                </div>
                <div className="envelope-pocket">
                  <div className="pocket-left"></div>
                  <div className="pocket-right"></div>
                  <div className="pocket-bottom"></div>
                </div>
                {/* Letter peeking out */}
                <div className="letter-peek">
                  <div className="letter-paper">
                    <Heart className="text-rose-400 mx-auto" size={24} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* QUESTION CARD (after envelope opens) */}
        {showLetter && !saidYes && (
          <div className="text-center animate-letter-reveal">
            {/* Cute Header with Hearts */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <Heart className="text-rose-500 fill-rose-500 animate-pulse" size={50} />
              <Heart className="text-pink-500 fill-pink-500 animate-pulse" size={70} style={{ animationDelay: '0.2s' }} />
              <Heart className="text-rose-500 fill-rose-500 animate-pulse" size={50} style={{ animationDelay: '0.4s' }} />
            </div>

            {/* Question Card */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 max-w-lg mx-auto border-4 border-pink-200">
              <h1 className="text-3xl md:text-5xl font-bold text-rose-600 mb-4 animate-bounce-in">
                Hey Bestie! 💕
              </h1>
              <p className="text-lg md:text-xl text-pink-600 mb-2">
                You’ve been my ride-or-die since day one😘, and I have a super important question for you...
              </p>
              <p className="text-xl md:text-2xl font-semibold text-rose-500 mb-8">
                Will you be my Galentine? 🌸🥰
              </p>

              {/* Buttons Container */}
              <div className="relative h-40 flex items-center justify-center gap-6">
                {/* Yes Button */}
                <button
                  onClick={handleYesClick}
                  className="bg-gradient-to-r from-rose-400 to-pink-500 hover:from-rose-500 hover:to-pink-600 text-white font-bold py-4 px-10 rounded-full text-xl shadow-lg transform transition-all duration-300 hover:scale-110 hover:shadow-2xl animate-bounce-in z-20"
                >
                  YES! 💖
                </button>

                {/* No Button - floats after click */}
                <div className={`no-button-wrapper ${noButtonFloating ? 'floating-no-button' : ''}`}>
                  <button
                    type="button"
                    onClick={handleNoClick}
                    className={`no-button-inner ${noButtonFloating ? getNoButtonAnimation() : ''}`}
                  >
                    <span className="no-text">No..😞</span>
                    {/* Cute floating particles around No button */}
                    <span className="particle p1">🔐</span>
                    <span className="particle p2">✨</span>
                    <span className="particle p3">💫</span>
                  </button>
                </div>
              </div>

              <p className="text-sm text-pink-400 mt-6 italic">
                *"No" ka toh option hi nh haiii! 😄😚*
              </p>
            </div>
          </div>
        )}

        {/* SUCCESS SCREEN */}
        {saidYes && (
          <div className="text-center animate-fade-in">
            {/* Confetti Effect */}
            {showConfetti && (
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {confettiPieces.map((_, i) => (
                  <div
                    key={i}
                    className={`absolute animate-confetti confetti-piece ${confettiVariants[i % confettiVariants.length]}`}
                  >
                    {['💌', '💖', '🌸', '✨', '💕', '🎀', '💝', '🌺'][Math.floor(Math.random() * 8)]}
                  </div>
                ))}
              </div>
            )}

            <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 max-w-lg mx-auto border-4 border-rose-300 animate-bounce-in">
              <div className="flex justify-center mb-6">
                <Heart className="text-rose-500 fill-rose-500 animate-pulse" size={80} />
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-rose-600 mb-4">
                Good You had no choice! 😄😙
              </h1>
              <p className="text-xl md:text-2xl text-pink-600 mb-4">
                Locked in, Non-refundable! 😄💖
              </p>
              <p className="text-lg text-rose-500 mb-6">
                Okay but actually I love you so much💕😘
                          Muah Muah Muah💋❤🌹
              </p>
              <div className="flex justify-center gap-4 text-4xl">
                <span className="animate-bounce">🌸</span>
                <span className="animate-bounce delay-0-1s">🥰</span>
                <span className="animate-bounce delay-0-2s">💖</span>
                <span className="animate-bounce delay-0-3s">🥰</span>
                <span className="animate-bounce delay-0-4s">🌸</span>
              </div>
              <p className="text-pink-400 mt-6 text-sm">
                Happy Galentine's Day love! 👩‍❤️‍👩
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
