import { useState, useEffect } from "react";

function App() {
  const [time, setTime] = useState("");

  // useEffect dijalankan setelah komponen tampil di layar
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().toLocaleTimeString();
      setTime(now);
    }, 1000);

    // membersihkan interval agar tidak leak
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Jam Sekarang</h1>
      <h2>{time}</h2>
    </div>
  );
}

export default App;
