import React, { useState } from "react";

export default function App() {
  // state untuk menyimpan nilai count
  const [count, setCount] = useState(0);

  // fungsi untuk menambah, mengurangi, dan mereset nilai
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "100px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1>Counter menggunakan useState</h1>
      <h2>{count}</h2>
      <div style={{ marginTop: "20px" }}>
        <button
          onClick={decrement}
          style={{
            padding: "10px 20px",
            marginRight: "10px",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          -
        </button>
        <button
          onClick={increment}
          style={{
            padding: "10px 20px",
            marginRight: "10px",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          +
        </button>
        <button
          onClick={reset}
          style={{
            padding: "10px 20px",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
