import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Envelope = ({ content }) => {
  const [phase, setPhase] = useState('closed'); // 'closed', 'opening', 'letter'
  const [hasScrolled, setHasScrolled] = useState(false);
  const paperRef = useRef(null);

  const handleScroll = (e) => {
    if (e.target.scrollTop > 20) {
      setHasScrolled(true);
    }
  };

  const handleOpen = () => {
    if (phase !== 'closed') return;

    // Step 1: Start flap opening
    setPhase('opening');

    // Step 2: After flap opens, transition phase to 'letter' to trigger exit/entry
    setTimeout(() => {
      setPhase('letter');
    }, 700);
  };

  return (
    <div className="envelope-wrapper">
      <AnimatePresence mode="wait">
        {phase !== 'letter' ? (
          <motion.div
            key="envelope-section"
            className="envelope-container"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ y: 800, opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          >
            <div
              className={`envelope ${phase === 'opening' ? 'open' : ''}`}
              onClick={handleOpen}
            >
              <div className="flap-wrapper">
                <div className="flap"></div>
              </div>
              <div className="pocket"></div>
              {phase === 'closed' && <div className="click-me">Click to Open 💌</div>}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="letter-section"
            className="letter-container"
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 120,
              damping: 15,
              delay: 0.1 // Slight overlap with envelope sliding
            }}
          >
            <div className="paper" ref={paperRef} onScroll={handleScroll}>
              <div className="paper-content">
                {content}
              </div>

              <AnimatePresence>
                {!hasScrolled && (
                  <motion.div
                    className="scroll-indicator"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <motion.span
                      animate={{ y: [0, 5, 0] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                    >
                      ↓ Scroll for more
                    </motion.span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .envelope-wrapper {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 450px;
        }

        .envelope-container {
          position: relative;
          z-index: 10;
        }

        .envelope {
          position: relative;
          width: 320px;
          height: 220px;
          background: #f43f5e;
          border-radius: 0 0 10px 10px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.15);
          cursor: pointer;
          transition: transform 0.3s ease;
          perspective: 1000px;
        }
        
        .envelope:hover {
          transform: scale(1.02);
        }

        .flap-wrapper {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 0;
          z-index: 5;
        }

        .flap {
          width: 0;
          height: 0;
          border-left: 160px solid transparent;
          border-right: 160px solid transparent;
          border-top: 110px solid #fb7185;
          transform-origin: top;
          transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .envelope.open .flap {
          transform: rotateX(180deg);
        }

        .pocket {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: #f43f5e;
          border-radius: 0 0 10px 10px;
          z-index: 3;
          clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 0, 50% 50%, 100% 0);
        }

        .click-me {
          position: absolute;
          bottom: 25px;
          width: 100%;
          text-align: center;
          color: white;
          font-weight: 600;
          font-size: 1.1rem;
          z-index: 6;
          pointer-events: none;
        }

        /* Letter Styling */
        .letter-container {
          width: 95%;
          max-width: 500px;
          height: 95%;
          max-height: 700px;
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 100;
        }

        .paper {
          width: 100%;
          height: 100%;
          background: #ffffff; /* pure white */
          box-shadow: 
            0 15px 35px rgba(0,0,0,0.1),
            0 5px 15px rgba(0,0,0,0.05);
          padding: 60px 40px;
          border-radius: 4px;
          border: 1px solid #f3f4f6;
          overflow-y: auto;
          scrollbar-width: none;
          position: relative; /* Added to constrain the absolute scroll indicator */
        }
        
        .paper::-webkit-scrollbar {
          display: none;
        }

        .paper-content {
          font-family: 'Dancing Script', cursive;
          font-size: 1.6rem;
          color: #1f2937;
          white-space: pre-wrap;
          line-height: 1.6;
          text-align: left;
          padding-bottom: 40px;
        }

        .scroll-indicator {
          position: absolute;
          bottom: 20px;
          left: 0;
          right: 0;
          text-align: center;
          color: #db2777;
          font-weight: 600;
          font-size: 0.9rem;
          pointer-events: none;
          display: flex;
          flex-direction: column;
          align-items: center;
          background: linear-gradient(to top, white, transparent);
          padding: 20px 0;
          z-index: 10;
        }

        @media (max-width: 600px) {
          .paper {
            padding: 40px 30px;
          }
          .paper-content {
            font-size: 1.3rem;
          }
          .envelope {
            width: 280px;
            height: 190px;
          }
          .flap {
            border-left-width: 140px;
            border-right-width: 140px;
            border-top-width: 95px;
          }
        }
      `}</style>
    </div>
  );
};

export default Envelope;
