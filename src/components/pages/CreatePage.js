import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const API_URL = "https://6915407184e8bd126af93b79.mockapi.io/products";

function CreatePage() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [amount, setAmount] = useState("");
  const [state, setState] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newItem = { name, price, amount, state };

    try {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newItem),
      });
      navigate("/list");
    } catch {
      alert("추가 중 오류가 발생했습니다.");
    }
  };

  return (
    <div>
      <h1>새 상품 추가</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Name:
            <input value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
        </div>

        <div>
          <label>
            Price:
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </label>
        </div>

        <div>
          <label>
            Amount:
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </label>
        </div>

        <div>
          <label>
            State:
            <input value={state} onChange={(e) => setState(e.target.value)} required />
          </label>
        </div>

        <button type="submit">저장</button>
        <Link to="/list" style={{ marginLeft: "8px" }}>
          목록으로
        </Link>
      </form>
    </div>
  );
}

export default CreatePage;