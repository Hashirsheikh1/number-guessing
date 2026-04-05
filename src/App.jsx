import React, { useState, useEffect } from "react";

export default function NumberGame() {
  const [target, setTarget] = useState(0);

  const [guess, setGuess] = useState("");

  

  const [message, setMessage] = useState("Start guessing a number 1-100!");

  const [attempts, setAttempts] = useState(0);



  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    generateNumber();
  }, []);

  const generateNumber = () => {
    const num = Math.floor(Math.random() * 100) + 1;
    setTarget(num);
    setMessage("Start guessing a number 1-100!");

    setGuess("");

    setAttempts(0);
    setGameOver(false);
  };

  const handleGuess = () => {
    
    const num = parseInt(guess);
    
    if (!num || num < 1 || num > 100) {
      setMessage("Enter a valid number between 1 and 100!");

      return;
    }

    setAttempts(prev => prev + 1);

    if (num === target) {
      setMessage(`🎉 Correct! The number was ${target}.`);
      setGameOver(true);
      
    } else if (num > target) {
      setMessage("⬆️ Too High!");
    } else {

      setMessage("⬇️ Too Low!");
    }
  };


  const handleKeyPress = (e) => {
    
    if (e.key === "Enter") handleGuess();
  };

  return (
    <div className="game-container">
      <div className="game-card">
    
        <h1>Number Guessing Game</h1>
        <p className="message">{message}</p>
        <input
          type="number"
          placeholder="Enter your guess..."
          
          value={guess}
          onChange={(e) => setGuess(e.target.value)}



          onKeyPress={handleKeyPress}
          disabled={gameOver}
        />
        <button onClick={handleGuess} disabled={gameOver}>Guess</button>
    
    
    
        <button className="restart" onClick={generateNumber}>Restart</button>
        <p className="attempts">Attempts: {attempts}</p>
      </div>
    </div>
  );
}
