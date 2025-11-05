import React, { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [cards, setCards] = useState(() => {
    const saved = localStorage.getItem("weatherCards");
    return saved ? JSON.parse(saved) : [];
  });

  const [form, setForm] = useState({
    city: "",
    country: "",
    unit: "°C",
    temp: "",
    feels: "",
    condition: "",
    humidity: "",
    wind: "",
  });

  useEffect(() => {
    localStorage.setItem("weatherCards", JSON.stringify(cards));
  }, [cards]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.city.trim()) return alert("City is required!");
    const newCard = {
      ...form,
      id: Date.now(),
      updated: new Date(),
    };
    setCards([...cards, newCard]);
    setForm({
      city: "",
      country: "",
      unit: "°C",
      temp: "",
      feels: "",
      condition: "",
      humidity: "",
      wind: "",
    });
  };

  const handleRemove = (id) => {
    setCards(cards.filter((c) => c.id !== id));
  };

  const handleClearAll = () => {
    if (window.confirm("Clear all weather cards?")) setCards([]);
  };

  return (
    <div className="app">
      <header>
        <h1>Weather Cards — Manual Entry</h1>
        <p>Type your weather info and click “Add Card”. Data saves locally.</p>
      </header>

      <form onSubmit={handleAdd}>
        <input
          name="city"
          value={form.city}
          onChange={handleChange}
          placeholder="City *"
          required
        />
        <input
          name="country"
          value={form.country}
          onChange={handleChange}
          placeholder="Country"
        />
        <select name="unit" value={form.unit} onChange={handleChange}>
          <option>°C</option>
          <option>°F</option>
        </select>
        <input
          name="temp"
          value={form.temp}
          onChange={handleChange}
          type="number"
          placeholder="Temperature"
        />
        <input
          name="feels"
          value={form.feels}
          onChange={handleChange}
          type="number"
          placeholder="Feels like"
        />
        <input
          name="condition"
          value={form.condition}
          onChange={handleChange}
          placeholder="Condition (e.g. Sunny)"
        />
        <input
          name="humidity"
          value={form.humidity}
          onChange={handleChange}
          type="number"
          placeholder="Humidity %"
        />
        <input
          name="wind"
          value={form.wind}
          onChange={handleChange}
          type="number"
          placeholder="Wind km/h"
        />
        <button type="submit" className="add-btn">Add Card</button>
        {cards.length > 0 && (
          <button
            type="button"
            onClick={handleClearAll}
            className="clear-btn"
          >
            Clear All
          </button>
        )}
      </form>

      {cards.length === 0 ? (
        <div className="empty">
          <h3>No weather cards yet</h3>
          <p>Use the form above to add your first one!</p>
        </div>
      ) : (
        <div className="grid">
          {cards.map((c) => (
            <div key={c.id} className="card">
              <div className="card-header">
                <div>
                  <h2>
                    {c.city}
                    {c.country && <span>, {c.country}</span>}
                  </h2>
                  <p className="condition">{c.condition || "—"}</p>
                </div>
                <button
                  className="remove"
                  onClick={() => handleRemove(c.id)}
                >
                  ✖
                </button>
              </div>
              <div className="temp">
                {c.temp ? `${c.temp}${c.unit}` : "—"}
              </div>
              <div className="details">
                <span>Feels: {c.feels || "—"}</span>
                <span>Humidity: {c.humidity || "—"}%</span>
                <span>Wind: {c.wind || "—"} km/h</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
