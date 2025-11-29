import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function ListPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function fetchList() {
      const res = await fetch(
        "https://6915407184e8bd126af93b79.mockapi.io/products"
      );
      const data = await res.json();
      setProducts(data);
    }
    fetchList();
  }, []);

  async function handleDelete(id) {
    if (!window.confirm("정말 삭제할까요?")) return;
    await fetch(
      `https://6915407184e8bd126af93b79.mockapi.io/products/${id}`,
      { method: "DELETE" }
    );
    setProducts((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-3">상품 리스트</h2>

      <div className="mb-3">
        <Link to="/create" className="btn btn-primary">
          + 새 상품 추가
        </Link>
      </div>

      <table className="table table-bordered table-striped">
        <thead className="table-light">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price</th>
            <th>Amount</th>
            <th>State</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.price}</td>
              <td>{item.amount}</td>
              <td>{item.state}</td>
              <td>
                <Link
                  to={`/detail/${item.id}`}
                  className="btn btn-sm btn-outline-secondary me-2"
                >
                  Detail
                </Link>
                <Link
                  to={`/update/${item.id}`}
                  className="btn btn-sm btn-outline-warning me-2"
                >
                  Update
                </Link>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => handleDelete(item.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ListPage;