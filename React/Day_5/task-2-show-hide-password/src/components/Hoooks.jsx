import React from 'react';
import { useState } from 'react';

export default function Hoooks() {
  const [show, setShow] = useState(false);

  return (
    <main>
      <section>
        <h1>Show and Hide Password</h1>
        <label htmlFor="password">Password</label>
        <div className="buttons">
          <input id="password" type={show ? 'text' : 'password'} autoComplete="current-password" />
          <button type="button" onClick={() => setShow(previous => !previous)}>
            {show ? 'Hide' : 'Show'}
          </button>
        </div>
      </section>
    </main>
  );
}

