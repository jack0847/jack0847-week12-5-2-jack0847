import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

const API_URL = "https://6915407184e8bd126af93b79.mockapi.io/products";

function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchItem() {
      try {
        const res = await fetch(`${API_URL}/${id}`);
        const data = await res.json();
        setItem(data);
      } finally {
        setLoading(false);
      }
    }
    fetchItem();
  }, [id]);

  const handleDelete = async () => {
    const ok = window.confirm(`정말로 ID ${id} 상품을 삭제할까요?`);
    if (!ok) return;

    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      navigate("/list");
    } catch {
      alert("삭제 중 오류가 발생했습니다.");
    }
  };

  if (loading) return <p>로딩 중...</p>;
  if (!item) return <p>해당 상품을 찾을 수 없습니다.</p>;

  return (
    <div>
      <h1>상품 상세</h1>

      <ul>
        <li>ID: {item.id}</li>
        <li>Name: {item.name}</li>
        <li>Price: {item.price}</li>
        <li>Amount: {item.amount}</li>
        <li>State: {item.state}</li>
      </ul>

      <p>
        <Link to="/list">&lt; 목록으로</Link>{" | "}
        <Link to={`/update/${item.id}`}>이 상품 수정하기</Link>{" | "}
        <button onClick={handleDelete}>이 상품 삭제하기</button>
      </p>
    </div>
  );
}

export default DetailPage;