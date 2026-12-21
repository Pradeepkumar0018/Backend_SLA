import React from 'react';
import { useState } from 'react';

export default function Hoooks() {
  const [count, setCount] = useState(0);

  return (
    <main>
      <section>
        <h1>Counter</h1>
        <p className="count" aria-live="polite">{count}</p>
        <div className="buttons">
          <button onClick={() => setCount(previous => previous + 1)}>Increment</button>
          <button onClick={() => setCount(previous => previous - 1)}>Decrement</button>
          <button onClick={() => setCount(0)}>Reset</button>
        </div>
      </section>
    </main>
  );
}

