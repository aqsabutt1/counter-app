import React, { useState } from 'react';
import './Counter.css';
import Button from './Button';

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div className='counter-container'>
      <h1>Counter APP</h1>
      <p id='para'>{count}</p>
      <div className='btn-group'> 
        <Button
          text="-"
          className="decrement"
          onClick={() => setCount(count => (count > 0 ? count - 1 : 0))}
        />
        <Button
          text="Reset"
          className="reset"
          onClick={() => setCount(0)}
        />
        <Button
          text="+"
          className="increment"
          onClick={() => setCount(count => count + 1)}
        />
      </div>
    </div>
  );
};

export default Counter;