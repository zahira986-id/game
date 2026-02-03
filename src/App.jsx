import React, { useState, useEffect } from 'react';
import './index.css';

const animals = [
  { id: 1, emoji: '🦁', type: 'lion' },
  { id: 2, emoji: '🦁', type: 'lion' },
  { id: 3, emoji: '🐘', type: 'elephant' },
  { id: 4, emoji: '🐘', type: 'elephant' },
  { id: 5, emoji: '🦒', type: 'giraffe' },
  { id: 6, emoji: '🦒', type: 'giraffe' },
  { id: 7, emoji: '🐼', type: 'panda' },
  { id: 8, emoji: '🐼', type: 'panda' },
  { id: 9, emoji: '🐯', type: 'tiger' },
  { id: 10, emoji: '🐯', type: 'tiger' },
  { id: 11, emoji: '🐵', type: 'monkey' },
  { id: 12, emoji: '🐵', type: 'monkey' },
  { id: 13, emoji: '🦓', type: 'zebra' },
  { id: 14, emoji: '🦓', type: 'zebra' },
  { id: 15, emoji: '🦘', type: 'kangaroo' },
  { id: 16, emoji: '🦘', type: 'kangaroo' },
];

const shuffleArray = (array) => {
  return [...array].sort(() => Math.random() - 0.5);
};

function App() {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedPairs, setMatchedPairs] = useState([]);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    setCards(shuffleArray(animals));
    setFlippedCards([]);
    setMatchedPairs([]);
    setMoves(0);
  };

  const handleCardClick = (index) => {
    if (flippedCards.length === 2 || flippedCards.includes(index) || matchedPairs.includes(cards[index].type)) {
      return;
    }

    const newFlipped = [...flippedCards, index];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      const [first, second] = newFlipped;
      if (cards[first].type === cards[second].type) {
        setMatchedPairs([...matchedPairs, cards[first].type]);
        setFlippedCards([]);
      } else {
        setTimeout(() => {
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  const isWon = matchedPairs.length === animals.length / 2;

  return (
    <div className="game-container">
      <h1>Mémoire des Animaux 🐾</h1>
      
      <div className="stats">
        <span>Coups: {moves}</span>
        <span>Paires: {matchedPairs.length} / 8</span>
      </div>

      <div className="grid">
        {cards.map((card, index) => {
          const isFlipped = flippedCards.includes(index) || matchedPairs.includes(card.type);
          const isMatched = matchedPairs.includes(card.type);

          return (
            <div 
              key={index} 
              className={`card ${isFlipped ? 'flipped' : ''} ${isMatched ? 'matched' : ''}`}
              onClick={() => handleCardClick(index)}
            >
              <div className="card-face card-front">
                {card.emoji}
              </div>
              <div className="card-face card-back"></div>
            </div>
          );
        })}
      </div>

      {isWon && (
        <div className="win-message">
          Bravo ! Tu as gagné ! 🎉
        </div>
      )}

      <button className="btn" onClick={initializeGame}>
        Rejouer 🔄
      </button>
    </div>
  );
}

export default App;
