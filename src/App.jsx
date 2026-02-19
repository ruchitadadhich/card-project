import { useState, useEffect } from "react";

function App() {
  const [cards, setCards] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/carts/1")
      .then((res) => res.json())
      .then((data) => {
        setCards(data.products); 
      });
  }, []);

  return (
    <div>
      <h1>Card Project</h1>

      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {cards.map((card) => (
          <div
            key={card.id}
            style={{
              width: "300px",
              margin: "10px",
              border: "1px solid gray",
              padding: "10px",
            }}
          >
            <h3>{card.title}</h3>
            <p>Price: {card.price}</p>
            <p>Quantity: {card.quantity}</p>

            <img
              src={card.thumbnail}
              alt={card.title}
              width="100"
              height="100"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

