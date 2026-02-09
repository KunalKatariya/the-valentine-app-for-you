import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Envelope from './Envelope';

const FinalCelebration = () => {
  const [currentPhoto, setCurrentPhoto] = useState(0);

  const photos = useMemo(() => [
    '/photos/WhatsApp Image 2026-02-09 at 22.10.21.jpeg',
    '/photos/WhatsApp Image 2026-02-09 at 22.11.39.jpeg',
    '/photos/WhatsApp Image 2026-02-09 at 22.11.56.jpeg',
    '/photos/WhatsApp Image 2026-02-09 at 22.13.01.jpeg',
    '/photos/WhatsApp Image 2026-02-09 at 22.13.45.jpeg',
    '/photos/WhatsApp Image 2026-02-09 at 22.14.33.jpeg',
  ], []);

  const nextPhoto = () => {
    setCurrentPhoto((prev) => (prev + 1) % photos.length);
  };

  const prevPhoto = () => {
    setCurrentPhoto((prev) => (prev - 1 + photos.length) % photos.length);
  }

  const letterContent = `Hey love,

I know the past few days have been really difficult for us, but we overcame them together and for that, I’m truly grateful. Thank you for your patience, your understanding, and for standing by me, by us, and by this relationship when things weren’t easy.

I know you sometimes feel I’m not the kind of person you want, and that when I say sorry, it feels like just a word. But please trust me when I say this, from the bottom of my heart, every apology I make is genuine. I truly mean it.

Forgetting your birthday was one of the silliest and most careless mistakes I’ve ever made, and I am deeply sorry for hurting you because of it. You never deserved that.

I’ve cared for you since the very first day we met, and that care has only grown stronger with time. Having you in my life is one of the most beautiful things that has ever happened to me, and I can’t imagine my life without you.

I want to be with you today, tomorrow, and for the rest of my life.

I love you, more than words can ever express.

Yours truly,
Samvit`;

  useEffect(() => {
    const audio = new Audio('/Song1.mp3');
    audio.loop = true;
    audio.play().catch(err => console.log('Music play failed:', err));

    return () => {
      audio.pause();
      audio.src = '';
    };
  }, []);

  return (
    <div className="celebration-layout">
      {/* Left Section: Fancy Gallery */}
      <div className="gallery-section">
        <div className="gallery-header">
          <h2>Our Memories</h2>
          <p>Every moment with you is a gift ✨</p>
        </div>

        <div className="gallery-main">
          <div className="framer-stage">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={currentPhoto}
                initial={{ opacity: 0, scale: 0.8, rotate: -10, x: 100 }}
                animate={{ opacity: 1, scale: 1, rotate: 2, x: 0 }}
                exit={{ opacity: 0, scale: 1.1, rotate: 10, x: -100 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="fancy-photo-card"
              >
                <img src={photos[currentPhoto]} alt={`Memory ${currentPhoto + 1}`} />
                <div className="tape"></div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="fancy-controls">
            <button className="nav-btn prev" onClick={prevPhoto}>
              <span>←</span>
            </button>
            <button className="nav-btn next" onClick={nextPhoto}>
              <span>Next</span>
            </button>
          </div>

          <div className="photo-indicator">
            {currentPhoto + 1} / {photos.length}
          </div>
        </div>
      </div>

      {/* Right Section: Letter */}
      <div className="letter-section">
        <div className="letter-inner">
          <Envelope content={letterContent} />
        </div>
      </div>

      <style jsx>{`
        .celebration-layout {
          display: flex;
          width: 100vw;
          height: 100vh;
          background: transparent;
          overflow: hidden;
        }

        /* Gallery Section Styling */
        .gallery-section {
          flex: 1.2;
          display: flex;
          flex-direction: column;
          padding: 3rem;
          background: linear-gradient(to right, rgba(255,255,255,0.4), transparent);
          border-right: 1px solid rgba(244, 114, 182, 0.2);
        }

        .gallery-header {
          margin-bottom: 2rem;
          text-align: left;
        }
        
        .gallery-header h2 {
          font-size: 2.5rem;
          color: #be185d;
          font-weight: 800;
          margin-bottom: 0.5rem;
        }
        
        .gallery-header p {
          color: #db2777;
          font-size: 1.1rem;
          opacity: 0.8;
        }

        .gallery-main {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .framer-stage {
          width: 100%;
          height: 480px; /* Fixed height to stabilize layout and prevent button flickering */
          display: flex;
          justify-content: center;
          align-items: center;
          perspective: 1000px;
        }

        .fancy-photo-card {
           max-width: 320px;
           max-height: 450px;
           padding: 12px 12px 50px 12px;
           background: white;
           box-shadow: 
            0 20px 50px rgba(0,0,0,0.1),
            0 5px 15px rgba(0,0,0,0.05);
           position: relative;
           display: flex;
           flex-direction: column;
        }

        .fancy-photo-card img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
          border: 1px solid #eee;
        }

        .tape {
          position: absolute;
          top: -15px;
          left: 50%;
          transform: translateX(-50%) rotate(-2deg);
          width: 100px;
          height: 35px;
          background: rgba(255, 255, 255, 0.4);
          backdrop-filter: blur(2px);
          box-shadow: 0 2px 5px rgba(0,0,0,0.05);
          z-index: 5;
        }

        .fancy-controls {
          margin-top: 3rem;
          display: flex;
          gap: 1.5rem;
          align-items: center;
        }

        .nav-btn {
          border: 2px solid #f472b6;
          background: white;
          color: #db2777;
          padding: 0.8rem 2.2rem;
          border-radius: 50px;
          font-family: 'Outfit', sans-serif;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1rem;
        }

        .nav-btn:hover {
          background: #f472b6;
          color: white;
          transform: translateY(-3px) scale(1.05);
          box-shadow: 0 10px 20px rgba(244, 114, 182, 0.2);
        }

        .nav-btn.prev {
          padding: 0.8rem 1.2rem;
          min-width: 60px;
        }

        .photo-indicator {
          margin-top: 1.5rem;
          font-size: 0.9rem;
          font-weight: 600;
          color: #db2777;
          opacity: 0.6;
          letter-spacing: 1px;
        }

        /* Letter Section Styling */
        .letter-section {
          flex: 1;
          display: flex;
          justify-content: center;
          align-items: center;
          background: rgba(255,255,255,0.1);
          padding: 2rem;
        }

        .letter-inner {
           width: 100%;
           height: 100%;
           display: flex;
           justify-content: center;
           align-items: center;
        }

        @media (max-width: 900px) {
          .celebration-layout {
            flex-direction: column;
            overflow-y: auto;
          }
          .gallery-section {
            border-right: none;
            padding: 2rem;
            min-height: 100vh;
          }
          .letter-section {
            min-height: 90vh;
            border-top: 2px dashed #f472b6;
          }
          .framer-stage {
            max-width: 85vw;
          }
        }
      `}</style>
    </div>
  );
};

export default FinalCelebration;
