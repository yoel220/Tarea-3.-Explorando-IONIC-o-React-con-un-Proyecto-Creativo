import React, { useState } from "react";

function TablaMultiplicar() {
  const [num, setNum] = useState("");
  const [tabla, setTabla] = useState([]);

  const generarTabla = (e) => {
    if (e) e.preventDefault();
    if (num === "") return; 
    let t = [];
    for (let i = 1; i <= 13; i++) t.push(`${num} x ${i} = ${num*i}`);
    setTabla(t);
  }

  return (
    <div style={{
      maxWidth: "600px",
      margin: "0 auto",
      background: "#fff",
      padding: "20px",
      borderRadius: "8px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      textAlign: "center"
    }}>
      <h2>Tabla de Multiplicar</h2>
      <form onSubmit={generarTabla}>
        <input 
          type="number" 
          value={num} 
          onChange={(e) => setNum(e.target.value)} 
          style={{
            width: "100px",
            padding: "8px",
            borderRadius: "4px",
            border: "1px solid #ccc",
            marginRight: "10px",
            textAlign: "center"
          }}
        />
        <button 
          type="submit"
          style={{
            padding: "8px 16px",
            backgroundColor: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer"
          }}
        >
          Generar
        </button>
      </form>
      <ul style={{ marginTop: "20px", listStyle: "none", padding: 0 }}>
        {tabla.map((item, idx) => <li key={idx}>{item}</li>)}
      </ul>
    </div>
  );
}

export default TablaMultiplicar;
