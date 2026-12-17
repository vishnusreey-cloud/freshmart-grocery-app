
import React from "react";
import "./Desserts.css";

import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Desserts() {
  const dispatch = useDispatch();

  const desserts = [
    {
      id: 101,
      name: "Chocolate Cake",
      price: 250,
      quantity: "500 g",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    },
    {
      id: 102,
      name: "Chocolate Ice Cream",
      price: 120,
      quantity: "500 ml",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500"
    },
    {
      id: 103,
      name: "Strawberry Cake",
      price: 280,
      quantity: "500 g",
      image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500"
    },
    {
      id: 104,
      name: "Chocolate Donut",
      price: 60,
      quantity: "1 piece",
      image: "https://images.unsplash.com/photo-1740872569638-0bacd19ed6bc?w=500"
    },
    {
      id: 105,
      name: "Cupcakes",
      price: 90,
      quantity: "2 pieces",
      image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=500"
    },
    {
      id: 106,
      name: "Vanilla Ice Cream",
      price: 100,
      quantity: "500 ml",
      image: "https://www.habibitreatscafe.com/assets/1Scoop-B1rOJBtu.png"
    },
    {
      id: 107,
      name: "Chocolate Brownie",
      price: 80,
      quantity: "2 pieces",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500"
    },
    {
      id: 108,
      name: "Strawberry Donut",
      price: 70,
      quantity: "1 piece",
      image: "https://images.unsplash.com/photo-1649035570096-5f82a395da94?w=500"
    },
    {
      id: 109,
      name: "Red Velvet Cake",
      price: 150,
      quantity: "1 piece",
      image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=500"
    },
    {
      id: 110,
      name: "Black Forest Pastry",
      price: 90,
      quantity: "1 piece",
      image: "https://fshxuimyfqfopmmaevqp.supabase.co/storage/v1/render/image/public/cake-images/pastry-black-forest.webp?height=600&quality=85&width=600"
    },
    {
      id: 111,
      name: "Tiramisu",
      price: 180,
      quantity: "1 piece",
      image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500"
    },
    {
      id: 112,
      name: "Macarons",
      price: 120,
      quantity: "4 pieces",
      image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=500"
    },
    {
      id: 113,
      name: "Blueberry Muffin",
      price: 80,
      quantity: "1 piece",
      image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=500"
    },
    {
      id: 114,
      name: "Cheesecake",
      price: 160,
      quantity: "1 piece",
      image: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=500"
    },
    {
      id: 115,
      name: "Waffles",
      price: 140,
      quantity: "2 pieces",
      image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=500"
    },
    {
      id: 116,
      name: "Pancakes",
      price: 130,
      quantity: "2 pieces",
      image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=500"
    },
    {
      id: 117,
      name: "Strawberry Ice Cream",
      price: 100,
      quantity: "500 ml",
      image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=500"
    },
    {
      id: 118,
      name: "Blueberry Cheesecake",
      price: 160,
      quantity: "1 piece",
      image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500"
    },
    {
      id: 119,
      name: "Chocolate Mousse",
      price: 90,
      quantity: "1 cup",
      image: "https://www.chezjuiliano.nl/assets/beleving-mousse-DXEAvaiI.jpg"
    },
    {
      id: 120,
      name: "Chocolate Lava Cake",
      price: 130,
      quantity: "1 piece",
      image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500"
    }
  ];

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <div className="desserts-container">

      <ToastContainer position="top-right" autoClose={2000} />

      <div className="desserts-hero">
        <p className="desserts-eyebrow">SWEET MOMENTS</p>
        <h1>Delicious Desserts 🍨</h1>
        <p>
          Discover your favourite treats and make every moment sweeter!
        </p>
      </div>

      <div className="desserts-section-heading">
        <h2>Our Desserts Collection</h2>
        <p>Freshly selected sweet treats just for you.</p>
      </div>

      <div className="desserts-grid">
        {desserts.map((item) => (
          <div className="desserts-card" key={item.id}>

            <div className="desserts-image">
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src =
                    "https://placehold.co/500x350?text=Image+Unavailable";
                }}
              />
            </div>

            <div className="desserts-details">
              <h3>{item.name}</h3>
              <p>{item.quantity}</p>
              <h4>₹{item.price}</h4>

              <button onClick={() => handleAddToCart(item)}>
                Add+
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default Desserts;
