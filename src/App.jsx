import React, { useState } from "react";

import ShoeViewer from "./ShoeViewer";

import "./App.css";

function App() {

  const shoes = [
    {
      id: 1,
      name: "Nike Air Jordan 1",
      category: "Basketball",
      price: "Demo product",
      model: "/models/air-jordan.glb",
      description:
        "A classic basketball-inspired sneaker design."
    },

    {
      id: 2,
      name: "Nike Air Force 1",
      category: "Lifestyle",
      price: "Demo product",
      model: "/models/air-force.glb",
      description:
        "A versatile sneaker known for its iconic design."
    },

    {
      id: 3,
      name: "Nike Air Max",
      category: "Running",
      price: "Demo product",
      model: "/models/air-max.glb",
      description:
        "A sneaker family featuring visible Air cushioning in selected models."
    }
  ];

  const [selectedShoe, setSelectedShoe] =
    useState(shoes[0]);

  return (

    <div className="app">

      <nav className="navbar">
        <h2>SOLE AI</h2>
        <span>3D FOOTWEAR EXPLORER</span>
      </nav>

      <main className="main-container">

        <div className="shoe-info">

          <p className="tag">
            INTERACTIVE 3D SHOE COLLECTION
          </p>

          <h1>{selectedShoe.name}</h1>

          <p className="category">
            Category: {selectedShoe.category}
          </p>

          <p className="description">
            {selectedShoe.description}
          </p>

          <label htmlFor="shoe-select">
            SELECT YOUR SHOE
          </label>

          <select
            id="shoe-select"
            value={selectedShoe.id}
            onChange={(e) => {

              const shoe = shoes.find(
                (item) =>
                  item.id === Number(e.target.value)
              );

              setSelectedShoe(shoe);

            }}
          >

            {shoes.map((shoe) => (

              <option
                key={shoe.id}
                value={shoe.id}
              >
                {shoe.name}
              </option>

            ))}

          </select>

        </div>

        <div className="viewer-container">

          <ShoeViewer
            key={selectedShoe.model}
            modelPath={selectedShoe.model}
          />

          <p className="viewer-instruction">
            Drag to rotate | Scroll to zoom
          </p>

        </div>

      </main>

      <footer>
        AI POWERED 3D FOOTWEAR EXPLORER
      </footer>

    </div>

  );
}

export default App;
