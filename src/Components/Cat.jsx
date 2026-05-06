import React, { useEffect, useState } from "react";
import "./Cat.css";

const Cat = () => {
  const [cat, setCat] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchCat = () => {
    setLoading(true);
    fetch("https://api.freeapi.app/api/v1/public/cats/cat/random")
      .then((res) => res.json())
      .then((data) => {
        setCat(data.data.image);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching cat:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchCat();
  }, []);

  return (
    <div className="cat-page-wrapper">
      <div className="cat-card">
        <h1 className="cat-title">Discover Feline Magic</h1>
        <p className="cat-subtitle">Your daily dose of cuteness</p>

        <div className="cat-image-container">
          {loading ? (
            <div className="loader">
              <div className="spinner"></div>
            </div>
          ) : (
            <img src={cat} alt="Random Cat" className="cat-image" />
          )}
        </div>

        <button className="fetch-btn" onClick={fetchCat} disabled={loading}>
          Show me another Cat
        </button>
      </div>
    </div>
  );
};

export default Cat;
