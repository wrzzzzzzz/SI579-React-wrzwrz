import { useState } from 'react';
import './App.css';

function App() {
  const [pets, setPets] = useState(0);
  const [isHappy, setIsHappy] = useState(false);

  const handlePet = () => {
    setPets(pets + 1);
    if (pets >= 4) {
      setIsHappy(true);
    }
  };

  const handleReset = () => {
    setPets(0);
    setIsHappy(false);
  };

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <h1>🐱 Cute Cat Petting Game 🐱</h1>
          <p className="author">By Ruizhe Wang (wrzwrz)</p>
        </header>

        <div className="cat-container">
          <div className={`cat ${isHappy ? 'happy' : ''}`}>
            <div className="cat-face">
              <div className="ear ear-left"></div>
              <div className="ear ear-right"></div>
              <div className="eye eye-left">
                <div className="pupil"></div>
              </div>
              <div className="eye eye-right">
                <div className="pupil"></div>
              </div>
              <div className="nose"></div>
              <div className={`mouth ${isHappy ? 'smile' : ''}`}></div>
            </div>
          </div>
        </div>

        <div className="info">
          <p className="instruction">
            {isHappy 
              ? "🎉 Yay! The cat is happy! Keep petting if you want!" 
              : "Click the button below to pet the cat! Pet it 5 times to make it happy!"}
          </p>
          <p className="counter">Pets: {pets}</p>
        </div>

        <div className="buttons">
          <button className="pet-button" onClick={handlePet}>
            🖐️ Pet the Cat
          </button>
          <button className="reset-button" onClick={handleReset}>
            🔄 Reset
          </button>
        </div>

        <footer className="footer">
          <p><strong>Acknowledgement:</strong> This project was developed with assistance from Cursor AI during the development process.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
