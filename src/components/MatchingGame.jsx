import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ITEMS = [
    { id: 1, type: 'chocolate', emoji: '🍫' },
    { id: 2, type: 'chocolate', emoji: '🍫' },
    { id: 3, type: 'chocolate', emoji: '🍫' },
    { id: 4, type: 'chocolate', emoji: '🍫' },
    { id: 5, type: 'cat', emoji: '🐱' },
    { id: 6, type: 'cat', emoji: '🐱' },
    { id: 7, type: 'heart', emoji: '❤️' },
    { id: 8, type: 'heart', emoji: '💖' },
    { id: 9, type: 'flower', emoji: '🌸' },
    { id: 10, type: 'flower', emoji: '🌹' },
    { id: 11, type: 'ring', emoji: '💍' },
    { id: 12, type: 'bear', emoji: '🧸' },
];

const MatchingGame = ({ onWin }) => {
    const [cards, setCards] = useState([]);
    const [flippedIndices, setFlippedIndices] = useState([]);
    const [isResetting, setIsResetting] = useState(false);

    useEffect(() => {
        // Shuffle cards on mount
        const shuffled = [...ITEMS].sort(() => Math.random() - 0.5);
        setCards(shuffled);
    }, []);

    const handleCardClick = (index) => {
        if (isResetting || flippedIndices.includes(index)) return;

        const selectedCard = cards[index];

        if (selectedCard.type === 'chocolate') {
            const newFlipped = [...flippedIndices, index];
            setFlippedIndices(newFlipped);

            // Check if all chocolates found
            if (newFlipped.filter(idx => cards[idx].type === 'chocolate').length === 4) {
                setTimeout(onWin, 1000);
            }
        } else {
            // Hit a non-chocolate, reset everything after a delay
            setFlippedIndices([...flippedIndices, index]);
            setIsResetting(true);
            setTimeout(() => {
                setFlippedIndices([]);
                setIsResetting(false);
            }, 1000);
        }
    };

    return (
        <div className="game-container">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="game-header"
            >
                <img
                    src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif"
                    alt="bear kissing"
                    style={{ maxWidth: '200px', borderRadius: '15px' }}
                />
                <h2 style={{ color: '#be185d', marginTop: '1rem' }}>YAYY! I knew it! ❤️</h2>
                <p style={{ color: '#db2777', fontSize: '1.2rem', marginTop: '0.5rem' }}>
                    ...but before we move ahead,
                </p>
                <h3 style={{ color: '#be185d', margin: '1rem 0' }}>
                    Find all 4 chocolates to proceed! 🍫
                </h3>
            </motion.div>

            <div className="card-grid">
                {cards.map((card, index) => (
                    <motion.div
                        key={index}
                        className={`card ${flippedIndices.includes(index) ? 'flipped' : ''}`}
                        onClick={() => handleCardClick(index)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <div className="card-inner">
                            <div className="card-front">
                                <span>?</span>
                            </div>
                            <div className="card-back">
                                <span>{card.emoji}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <style jsx>{`
        .game-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          max-width: 600px;
          padding: 2rem;
        }
        .game-header {
          text-align: center;
          margin-bottom: 2rem;
        }
        .card-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          grid-template-rows: repeat(2, 1fr);
          gap: 15px;
          perspective: 1000px;
        }
        @media (max-width: 600px) {
          .card-grid {
            grid-template-columns: repeat(3, 1fr);
            grid-template-rows: repeat(4, 1fr);
          }
        }
        .card {
          width: 80px;
          height: 80px;
          cursor: pointer;
          position: relative;
        }
        .card-inner {
          width: 100%;
          height: 100%;
          position: relative;
          transition: transform 0.6s;
          transform-style: preserve-3d;
          border-radius: 12px;
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        }
        .card.flipped .card-inner {
          transform: rotateY(180deg);
        }
        .card-front, .card-back {
          position: absolute;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 2rem;
          border-radius: 12px;
        }
        .card-front {
          background: linear-gradient(135deg, #f472b6, #db2777);
          color: white;
          border: 3px solid white;
        }
        .card-back {
          background: white;
          transform: rotateY(180deg);
          border: 3px solid #f472b6;
        }
      `}</style>
        </div>
    );
};

export default MatchingGame;
