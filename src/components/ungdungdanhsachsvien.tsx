import React, { useState, useEffect } from "react";
import axios from "axios";
import { Routes, Route, Link, useParams } from "react-router-dom";

interface SinhVien {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
  company: {
    name: string;
  };
}
const ChiTietSinhVien = () => {
  const { id } = useParams();
  const [sinhVien, setSinhVien] = useState<SinhVien | null>(null);

  useEffect(() => {
    const laySinhVien = async () => {
        const response = await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`);
        setSinhVien(response.data);
        console.log(response.data);
    };
    laySinhVien();
  }, [id]);

  if (!sinhVien) return <div>Đang tải...</div>;

  return (
    <div className="chi-tiet-sinh-vien">
      <h2>Chi tiết sinh viên</h2>
      <div className="thong-tin">
        <p><strong>Họ tên:</strong> {sinhVien.name}</p>
        <p><strong>Email:</strong> {sinhVien.email}</p>
        <p><strong>Số điện thoại:</strong> {sinhVien.phone}</p>
        <p><strong>Website:</strong> {sinhVien.website}</p>
        <p><strong>Công ty:</strong> {sinhVien.company.name}</p>
      </div>
      <Link to=".." className="nut-quay-lai">Quay lại danh sách</Link>
    </div>
  );
};
const DanhSachSinhVien = () => {
  const [danhSach, setDanhSach] = useState<SinhVien[]>([]);

  useEffect(() => {
    const layDanhSach = async () => {
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        setDanhSach(response.data);
        console.log(response.data);
    };
    layDanhSach();
  }, []);

  return (
    <div className="danh-sach-sinh-vien">
      <h2>Danh sách sinh viên</h2>
      <div className="danh-sach">
        {danhSach.map((sinhVien) => (
          <div key={sinhVien.id} className="sinh-vien-item">
            <h3>{sinhVien.name}</h3>
            <p>{sinhVien.email}</p>
            <Link to={`${sinhVien.id}`}>Xem chi tiết</Link>
          </div>
        ))}
      </div>
    </div>
  );
};
const UngDungDanhSachSinhVien = () => {
  return (
    <div className="ung-dung">
      <Routes>
        <Route path="" element={<DanhSachSinhVien />} />
        <Route path=":id" element={<ChiTietSinhVien />} />
      </Routes>
    </div>
  );
};

export default UngDungDanhSachSinhVien;