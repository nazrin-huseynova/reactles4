import React from "react";
import "./App.css";

export default function LeftSide({ sortedCars }) {
  return (
    <div className="container">
      <h2>Higher To Lower</h2>
      <h4>A-Z</h4>
      <main>
        <section style={{ display: "flex", gap: "5px", flexWrap: "wrap", flexDirection: "column" }}>
          {sortedCars.map((c) => (
            <section style={{display: "flex", flexDirection:"row"}}>
            <img key={`img-${c.id}`} src={c.imageurl} alt={c.model} width={240} height={260} style={{ objectFit: "cover" }} />
             <div
              key={c.id}
              style={{
                border: "1px solid #ccc",
                marginLeft: "10px",
                padding: "10px",
                width: "160px",
                height: "240px"
              }}
            >
              <p><strong>Id:</strong> {c.id}</p>
              <p><strong>Model:</strong> {c.model}</p>
              <p><strong>Vendor:</strong> {c.vendor}</p>
              <p><strong>Price:</strong> {c.price} $</p>
            </div>
            </section>
          ))}
         
        </section>
       
      </main>
    </div>
  );
}