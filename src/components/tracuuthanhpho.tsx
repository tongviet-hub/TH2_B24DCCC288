import React, { useState } from "react";
import axios from "axios";

const TraCuuThanhPho: React.FC = () => {
  const [tenThanhPho, setTenThanhPho] = useState<string>("");
  const [duLieu, setDuLieu] = useState<any>(null);
  const [dangTai, setDangTai] = useState<boolean>(false);
  const [loi, setLoi] = useState<string | null>(null);

  const layDuLieuThoiTiet = async () => {
    if (!tenThanhPho.trim()) {
      setLoi("Vui lòng nhập tên thành phố!");
      return;
    }

    setDangTai(true);
    setLoi(null);
    setDuLieu(null);

    try {
      const res = await axios.get(`https://wttr.in/${tenThanhPho}?format=j1`);
      setDuLieu(res.data);
      console.log(res.data);
    } catch (err) {
      setLoi("❌ Không thể lấy dữ liệu. Vui lòng thử lại!");
    } finally {
      setDangTai(false);
    }
  };

  return (
    <div className="app-container">
      <h1 className="title">🔍 Tra cứu thời tiết thành phố</h1>

      <div className="input-group">
        <input
          type="text"
          value={tenThanhPho}
          onChange={(e) => setTenThanhPho(e.target.value)}
          placeholder="Nhập tên thành phố..."
          className="input-text"
        />
        <button onClick={layDuLieuThoiTiet} className="button">
          Tra cứu
        </button>
      </div>

      {dangTai && <p className="loading">⏳ Đang tải dữ liệu...</p>}
      {loi && <p className="error">{loi}</p>}

      {duLieu && (
        <div className="result-card">
          <h2 className="city-name">
            {tenThanhPho.charAt(0).toUpperCase() + tenThanhPho.slice(1)}
          </h2>
          <p>
            🌡️ Nhiệt độ:{" "}
            <span className="highlight">
              {duLieu.current_condition[0].temp_C}°C
            </span>
          </p>
          <p>
            Trạng thái:{" "}
            <span className="highlight">
              {duLieu.current_condition[0].weatherDesc[0].value}
            </span>
          </p>
          <p>
            Gió:{" "}
            <span className="highlight">
              {duLieu.current_condition[0].windspeedKmph} km/h
            </span>
          </p>
          <p>
            Độ ẩm:{" "}
            <span className="highlight">
              {duLieu.current_condition[0].humidity}%
            </span>
          </p>
        </div>
      )}
    </div>
  );
};

export default TraCuuThanhPho;
