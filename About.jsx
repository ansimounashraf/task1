import { useState } from 'react';

function About() {
  const [randomNum, setRandomNum] = useState(null);

  const generateRandom = () => {
    const num = Math.floor(Math.random() * 100) + 1;
    setRandomNum(num);
  };

  return (
    <div>
      <h2>About Component</h2>
      <button onClick={generateRandom}>Generate Random Number</button>
      {randomNum !== null && <p>Random Number: {randomNum}</p>}
    </div>
  );
}

export default About;