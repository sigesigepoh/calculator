import React, { useState } from 'react';
import './Calculator.css';

function Calculator() {
  const [display, setDisplay] = useState('0');
  const [fullname] = useState('Aaron Ednel Enriquez');
  const [section] = useState('IT3B');
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const handleClick = (value) => {
    if (value === 'C') {
      setDisplay('0');
      setWaitingForOperand(false);
      return;
    }
    if (value === '=') {
      try {
        // Replace ÷ and × with / and *
        // eslint-disable-next-line no-eval
        const result = eval(display.replace(/÷/g, '/').replace(/×/g, '*'));
        setDisplay(String(result));
      } catch {
        setDisplay('Error');
      }
      setWaitingForOperand(true);
      return;
    }
    if (value === 'Enriquez') {
      setDisplay(fullname);
      setWaitingForOperand(true);
      return;
    }
    if (['+', '-', '×', '÷'].includes(value)) {
      if (waitingForOperand) {
        setWaitingForOperand(false);
      }
      setDisplay((prev) => prev + value);
      return;
    }
    if (display === '0' || waitingForOperand) {
      setDisplay(value);
      setWaitingForOperand(false);
    } else {
      setDisplay(display + value);
    }
  };

  const buttons = [
    ['7', '8', '9', '÷'],
    ['4', '5', '6', '×'],
    ['1', '2', '3', '-'],
    ['C', '0', '=', '+'],
  ];

  return (
    <div className="calculator-container">
      <h1>Calculator of {fullname} - {section}</h1>
      <div className="calculator">
        <div
  className={
    "calculator-display" +
    (display === fullname ? " center-text" : "")
  }
>
  {display}
</div>
        <div className="calculator-buttons">
          {buttons.map((row, i) => (
            <div key={i} className="calculator-row">
              {row.map((btn) => (
                <button
                  key={btn}
                  className={`calculator-btn ${btn === 'C' ? 'clear' : ''} ${btn === '=' ? 'equals' : ''}`}
                  onClick={() => handleClick(btn)}
                >
                  {btn}
                </button>
              ))}
            </div>
          ))}
          <button className="surname-btn" onClick={() => handleClick('AARON ENRIQUEZ')}>ENRIQUEZ</button>
        </div>
      </div>
    </div>
  );
}

export default Calculator;