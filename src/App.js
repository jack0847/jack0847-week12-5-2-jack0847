import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ListPage from "./components/pages/ListPage";
import DetailPage from "./components/pages/DetailPage";
import UpdatePage from "./components/pages/UpdatePage";
import CreatePage from "./components/pages/CreatePage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/list" replace />} />

        <Route path="/list" element={<ListPage />} />

        <Route path="/detail/:id" element={<DetailPage />} />

        <Route path="/update/:id" element={<UpdatePage />} />
        
         <Route path="/create" element={<CreatePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;