import React, { useState } from "react";

const unidades = ["", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve"];
const decenas = ["", "diez", "veinte", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"];
const especiales = ["once","doce","trece","catorce","quince","dieciséis","diecisiete","dieciocho","diecinueve"];

function Traductor() {
  const [numero, setNumero] = useState("");
  const [texto, setTexto] = useState("");

  const convertir = (e) => {
    if(e) e.preventDefault(); // evita que la página recargue al presionar Enter
    let n = Number(numero);
    if (n <= 0 || n > 1000) {
      setTexto("Número fuera de rango");
      return;
    }
    if (n === 1000) {
      setTexto("mil");
      return;
    }

    let centenas = Math.floor(n / 100);
    let resto = n % 100;
    let resultado = "";

    if (centenas > 0) {
      if (centenas === 1 && resto === 0) {
        resultado += "cien";
      } else if (centenas === 1) {
        resultado += "ciento";
      } else if (centenas === 5) {
        resultado += "quinientos";
      } else if (centenas === 7) {
        resultado += "setecientos";
      } else if (centenas === 9) {
        resultado += "novecientos";
      } else {
        resultado += unidades[centenas] + "cientos";
      }
    }

    if (resto > 0) {
      if (resultado) resultado += " ";
      if (resto > 10 && resto < 20) {
        resultado += especiales[resto - 11];
      } else {
        let d = Math.floor(resto / 10);
        let u = resto % 10;
        if (d > 0) {
          resultado += decenas[d];
          if (d > 1 && u > 0) resultado += " y ";
        }
        if (u > 0) resultado += unidades[u];
      }
    }

    setTexto(resultado);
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
      <h2>Traductor de Números a Letras</h2>
      <form onSubmit={convertir}>
        <input 
          type="number" 
          value={numero} 
          onChange={(e) => setNumero(e.target.value)} 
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
          Convertir
        </button>
      </form>
      <p style={{ marginTop: "20px", fontSize: "18px", fontWeight: "bold" }}>{texto}</p>
    </div>
  );
}

export default Traductor;