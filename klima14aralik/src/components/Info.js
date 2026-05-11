import React from "react";
import "../styles/Info.css";


export const Info = () => {
  return (
    <div className="info-card">
      <div className="text">
        <h1>Meridyen İklimlendirme</h1>
        <p>
        İhtiyacınıza özel profesyonel montaj için bize ulaşın.
        </p>
        <div className="cards">
          {/* <span>Kolay Kurulum</span> */}
          {/* <span>256-bit SSL</span> */}
          <span>Yetkili Satıcı</span>
          {/* <span>Kolay İade</span> */}
        </div>
      </div>

    </div>
  );
};