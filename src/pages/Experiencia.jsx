import React from "react";

function Experiencia() {
  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", background: "#fff", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
      <h2>Mi Experiencia Personal</h2>
      <div style={{ position: "relative", paddingTop: "56.25%" }}>
        <iframe
          style={{ position: "absolute", top:0, left:0, width:"100%", height:"100%", borderRadius:"8px" }}
          src="https://www.youtube.com/embed/Pft-rBJuIR0"
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}

export default Experiencia;