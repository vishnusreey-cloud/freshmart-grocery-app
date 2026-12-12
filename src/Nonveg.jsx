
import React, { useState } from "react";
import "./Nonveg.css";

function NonVeg() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);

  const products = [
    {
      id: 1,
      name: "Fresh Chicken Curry Cut",
      price: 180,
      unit: "500 g",
      category: "Chicken",
      image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500"
    },
    {
      id: 2,
      name: "Chicken Breast",
      price: 220,
      unit: "500 g",
      category: "Chicken",
      image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500"
    },
    {
      id: 3,
      name: "Chicken Drumsticks",
      price: 190,
      unit: "500 g",
      category: "Chicken",
      image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500"
    },
    {
      id: 4,
      name: "Chicken Wings",
      price: 160,
      unit: "500 g",
      category: "Chicken",
      image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500"
    },
    {
      id: 5,
      name: "Fresh Rohu Fish",
      price: 170,
      unit: "500 g",
      category: "Fish",
      image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500"
    },
    {
      id: 6,
      name: "Fresh Salmon",
      price: 450,
      unit: "500 g",
      category: "Fish",
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500"
    },
    {
      id: 7,
      name: "Fresh Prawns",
      price: 280,
      unit: "250 g",
      category: "Seafood",
      image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500"
    },
    {
      id: 8,
      name: "Fresh Crab",
      price: 320,
      unit: "500 g",
      category: "Seafood",
      image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=500"
    },
    {
      id: 9,
      name: "Mutton Curry Cut",
      price: 420,
      unit: "500 g",
      category: "Mutton",
      image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500"
    },
    {
      id: 10,
      name: "Boneless Mutton",
      price: 480,
      unit: "500 g",
      category: "Mutton",
      image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500"
    },
    {
      id: 11,
      name: "Chicken Mince",
      price: 200,
      unit: "500 g",
      category: "Chicken",
      image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500"
    },
    {
      id: 12,
      name: "Fish Fillets",
      price: 240,
      unit: "500 g",
      category: "Fish",
      image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500"
    }
  ];

  const categories = [
    "All",
    "Chicken",
    "Fish",
    "Mutton",
    "Seafood"
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  const addToCart = (product) => {
    setCart((oldCart) => {
      const existing = oldCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return oldCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...oldCart, { ...product, quantity: 1 }];
    });
  };

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="nonveg-page">

      {/* HEADER */}
      <header className="nonveg-header">

        <div className="nonveg-brand">
          Fresh<span>Mart</span>
          <small>Freshness in every basket</small>
        </div>

        <div className="nonveg-search">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search chicken, fish, mutton..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="nonveg-cart">
          🛒 <span>My Cart</span>
          <b>{cartCount}</b>
        </div>

      </header>

      {/* HERO BANNER */}
      <section className="nonveg-hero">

        <div className="nonveg-hero-content">
          <span className="nonveg-tag">
            FRESHNESS YOU CAN TRUST
          </span>

          <h1>
            Fresh Meat.<br />
            Quality Every Day.
          </h1>

          <p>
            Discover fresh chicken, fish, mutton and seafood
            carefully selected for your kitchen.
          </p>

          <button
            onClick={() =>
              document.getElementById("nonveg-products")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            Explore Products →
          </button>
        </div>

      </section>

      {/* BENEFITS */}
      <section className="nonveg-benefits">
        <div>🥩 <span>Quality Selection</span></div>
        <div>❄️ <span>Properly Chilled</span></div>
        <div>🚚 <span>Home Delivery</span></div>
      </section>

      {/* PRODUCTS */}
      <main className="nonveg-main" id="nonveg-products">

        <div className="nonveg-section-heading">

          <div>
            <span>FRESH PICKS FOR YOU</span>
            <h2>Explore Non-Veg</h2>
            <p>
              Fresh selection for delicious everyday meals.
            </p>
          </div>

          <div className="nonveg-count">
            {filteredProducts.length} Products
          </div>

        </div>

        {/* CATEGORY FILTERS */}
        <div className="nonveg-filters">

          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "selected" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}

        </div>

        {/* PRODUCT GRID */}
        <div className="nonveg-grid">

          {filteredProducts.map((product) => (
            <div className="nonveg-card" key={product.id}>

              <div className="nonveg-image-box">

                <img
                  src={product.image}
                  alt={product.name}
                />

                <span className="nonveg-fresh-badge">
                  Fresh
                </span>

              </div>

              <div className="nonveg-card-info">

                <span className="nonveg-category">
                  {product.category}
                </span>

                <h3>{product.name}</h3>

                <p className="nonveg-unit">
                  {product.unit}
                </p>

                <div className="nonveg-card-bottom">

                  <div className="nonveg-price">
                    ₹{product.price}
                  </div>

                  <button onClick={() => addToCart(product)}>
                    + ADD
                  </button>

                </div>

              </div>

            </div>
          ))}

        </div>

        {filteredProducts.length === 0 && (
          <div className="nonveg-empty">
            <h3>No products found!</h3>
            <p>Try searching for another product.</p>
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="nonveg-footer">
        <h2>Fresh<span>Mart</span></h2>
        <p>Good food makes every meal special.</p>
        <small>© 2026 FreshMart. All rights reserved.</small>
      </footer>

    </div>
  );
}

export default NonVeg;
