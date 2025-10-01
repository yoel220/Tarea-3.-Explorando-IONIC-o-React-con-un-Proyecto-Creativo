import React from "react";

function Home() {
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
      <h2>Mi Información Personal</h2>
      <img 
        src="yo.jpeg" 
        alt="" 
        style={{ 
          borderRadius: "50%", 
          display: "block", 
          margin: "0 auto 15px auto", 
          width: "170px", 
          height: "170px", 
          objectFit: "cover" 
        }} 
      />
      <p><strong>Nombre:</strong> Yoelmis Manolo</p>
      <p><strong>Apellido:</strong> Espiritusanto Cedano</p>
      <p><strong>Correo:</strong> 20231817@itla.edu.do</p>
    </div>
  );
}

export default Home;
