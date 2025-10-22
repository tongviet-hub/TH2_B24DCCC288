import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom"
import TraCuuThanhPho from "./components/tracuuthanhpho"
import UngDungDanhSachSinhVien from './components/ungdungdanhsachsvien'
import UngDungXemTinTuc from './components/ungdungxemtintuc'
function App() {
  return (
    <BrowserRouter>
      <nav>
        <NavLink to="/Bai1">Tra cứu thời tiết</NavLink>
        <NavLink to="/Bai2">Danh sách sinh viên</NavLink>
        <NavLink to="/Bai3">Xem tin tức</NavLink>
      </nav>
      
      <Routes>
        <Route path="/Bai1" element={<TraCuuThanhPho />} />
        <Route path="/Bai2/*" element={<UngDungDanhSachSinhVien />} />
        <Route path="/Bai3" element={<UngDungXemTinTuc />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
