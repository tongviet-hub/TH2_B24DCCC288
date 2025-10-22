import React, { useState, useEffect } from "react";
import axios from "axios";
import './tintuc.css'
interface TinTuc {
  id: number;
  title: string;
  image_url: string;
  summary: string;
  url: string;
  published_at: string;
}

const UngDungXemTinTuc: React.FC = () => {
  const [tinTucs, setTinTucs] = useState<TinTuc[]>([]);
  const [dangTai, setDangTai] = useState(true);
  const [loi, setLoi] = useState<string | null>(null);

  useEffect(() => {
    const layTinTuc = async () => {
      try {
        const response = await axios.get(
          'https://api.spaceflightnewsapi.net/v4/articles?limit=10'
        );
        setTinTucs(response.data.results);
        setDangTai(false);
      } catch (error) {
        setLoi("Không thể tải tin tức. Vui lòng thử lại sau.");
        setDangTai(false);
      }
    };

    layTinTuc();
  }, []);

  if (dangTai) return <div className="loading">Đang tải tin tức...</div>;
  if (loi) return <div className="error">{loi}</div>;

  return (
    <div className="tin-tuc-container">
      <h1>Tin Tức Không Gian</h1>
      <div className="tin-tuc-grid">
        {tinTucs.map((tin) => (
          <div key={tin.id} className="tin-tuc-card">
            <img src={tin.image_url} alt={tin.title} className="tin-tuc-image" />
            <div className="tin-tuc-content">
              <h2>{tin.title}</h2>
              <p className="tin-tuc-summary">{tin.summary}</p>
              <p className="tin-tuc-date">
                Ngày đăng: {new Date(tin.published_at).toLocaleDateString('vi-VN')}
              </p>
              <a 
                href={tin.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="tin-tuc-link"
              >
                Đọc thêm →
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UngDungXemTinTuc;