import React, { useState } from "react";

function Sumadora() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [resultado, setResultado] = useState("");

  const sumar = (e) => {
    if (e) e.preventDefault();
    if (num1 === "" || num2 === "") return;
    setResultado(Number(num1) + Number(num2));
  };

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
      <h2>Sumadora</h2>
      <form onSubmit={sumar}>
        <input 
          type="number" 
          value={num1} 
          onChange={(e) => setNum1(e.target.value)} 
          style={{
            width: "100px",
            padding: "8px",
            borderRadius: "4px",
            border: "1px solid #ccc",
            marginRight: "10px",
            textAlign: "center"
          }}
        />
        <input 
          type="number" 
          value={num2} 
          onChange={(e) => setNum2(e.target.value)} 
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
          Sumar
        </button>
      </form>
      <p style={{ marginTop: "20px", fontSize: "18px", fontWeight: "bold" }}>
        Resultado: {resultado}
      </p>
    </div>
  );
}

export default Sumadora;