import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";

function UpdatePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    price: "",
    amount: "",
    state: "",
  });
  const [editCount, setEditCount] = useState(0);

  const nameRef = useRef(null);
  const priceRef = useRef(null);

  useEffect(() => {
    async function fetchProduct() {
      const res = await fetch(
        `https://6915407184e8bd126af93b79.mockapi.io/products/${id}`
      );
      const data = await res.json();
      setProduct(data);
    }
    fetchProduct();
  }, [id]);

  async function updateAPI(newProduct) {
    await fetch(`https://6915407184e8bd126af93b79.mockapi.io/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newProduct),
    });
  }

  function handleChange(e) {
    const { name, value } = e.target;
    const updated = { ...product, [name]: value };
    setProduct(updated);
    setEditCount((prev) => prev + 1);
    updateAPI(updated);
  }

  function handleSaveClick() {
    if (!product.name.trim()) {
      alert("이름을 입력하세요.");
      nameRef.current?.focus();
      return;
    }
    if (!product.price || Number(product.price) <= 0) {
      alert("가격을 올바르게 입력하세요.");
      priceRef.current?.focus();
      return;
    }
    navigate("/list");
  }

  function handleCancelClick() {
    navigate("/list");
  }

  return (
    <div className="container mt-4">
      <h2>상품 수정</h2>
      <p>수정 횟수: {editCount}번</p>

      <div className="mb-3">
        <label className="form-label">Name</label>
        <input
          ref={nameRef}
          type="text"
          className="form-control"
          name="name"
          value={product.name}
          onChange={handleChange}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Price</label>
        <input
          ref={priceRef}
          type="number"
          className="form-control"
          name="price"
          value={product.price}
          onChange={handleChange}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Amount</label>
        <input
          type="number"
          className="form-control"
          name="amount"
          value={product.amount}
          onChange={handleChange}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">State</label>
        <input
          type="text"
          className="form-control"
          name="state"
          value={product.state}
          onChange={handleChange}
        />
      </div>

      <button className="btn btn-primary me-2" onClick={handleSaveClick}>
        목록으로
      </button>
      <button className="btn btn-secondary" onClick={handleCancelClick}>
        취소
      </button>
    </div>
  );
}

export default UpdatePage;