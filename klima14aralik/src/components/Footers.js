import React, { useState } from "react";
import "../styles/Footers.css";
import { FaPhoneAlt, FaEnvelope, FaInstagram } from "react-icons/fa";

export const Footers = () => {
  const [openModal, setOpenModal] = useState(null); // "about" | "kvkk" | "privacy" | "refund" | null

  const closeModal = () => setOpenModal(null);

  return (
    <>
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-column">
            <h4>Meridyen İklimlendirme Hakkında</h4>
            <p>
              Meridyen İklimlendirme, kullanıcılarına güvenli, sade ve hızlı klima alışveriş deneyimi sunmayı
              hedefleyen profesyonel bir platformdur.
            </p>
          </div>

          <div className="footer-column">
            <h4>Müşteri Hizmetleri</h4>
            <p><FaPhoneAlt /> 0531 370 7107</p><br/>
            <p><FaPhoneAlt/>0507 206 6687</p>
            <p><FaEnvelope /> info@meridyeniklimlendirme.com</p>
            <p>Hafta içi 09:00 – 19:00</p>
          </div>

          <div className="footer-column">
            <h4>Meridyen İklimlendirme</h4>
            <ul>
              <li>
                <button className="footer-link" onClick={() => setOpenModal("about")}>
                  Hakkımızda
                </button>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Yasal Bilgiler</h4>
            <ul>
              <li>
                <button className="footer-link" onClick={() => setOpenModal("kvkk")}>
                  KVKK Aydınlatma Metni
                </button>
              </li>
              <li>
                <button className="footer-link" onClick={() => setOpenModal("privacy")}>
                  Gizlilik Politikası
                </button>
              </li>
              <li>
                <button className="footer-link" onClick={() => setOpenModal("refund")}>
                  İade ve Teslimat Koşulları
                </button>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Bizi Takip Edin</h4>
            <div className="social-icons">
              {/* Burada gerçekten linkin varsa koy, yoksa button kullan */}
              <a href="https://www.instagram.com/meridyeniklimlendirme/" target="_blank" rel="noreferrer"><FaInstagram /></a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 Meridyen İklimlendirme. Tüm hakları saklıdır.</p>
        </div>
      </footer>

      {/* MODAL */}
      {openModal && (
        <div className="footer-modal-overlay" onClick={closeModal}>
          <div className="footer-modal" onClick={(e) => e.stopPropagation()}>
            {openModal === "about" && (
              <>
                <h3>Hakkında</h3>
                <p>
Günümüzde iklimlendirme çözümleri, yalnızca konforu artırmakla kalmayıp aynı zamanda enerji verimliliği ve çevre dostu teknolojilerle yaşam kalitesini yükseltmektedir. Şirketimiz, klima sektöründe uzun yıllara dayanan deneyimi ve yenilikçi yaklaşımıyla, müşterilerine en uygun çözümleri sunmayı kendine görev edinmiştir.
Müşteri memnuniyetini temel ilke olarak benimseyen firmamız; satış, montaj, bakım ve teknik destek hizmetlerinde kalite standartlarını en üst seviyede tutmaktadır. Modern teknolojilerle donatılmış ürünlerimiz, hem bireysel kullanıcıların hem de kurumsal işletmelerin ihtiyaçlarına cevap vermektedir.
Enerji tasarrufu, sürdürülebilirlik ve güvenilirlik ilkeleri doğrultusunda geliştirdiğimiz her proje, geleceğe yatırım niteliği taşımaktadır. Bizler, iklimlendirme alanında sunduğumuz çözümlerle yaşam alanlarını daha sağlıklı, daha verimli ve daha konforlu hale getirmek için çalışmaya devam ediyoruz.
Bu yolculukta bize güvenen tüm müşterilerimize teşekkür eder, birlikte daha serin, daha ferah ve daha sürdürülebilir bir geleceğe doğru ilerlemeyi dileriz.
                </p>
              </>
            )}

            {openModal === "kvkk" && (
              <>
                <h3>KVKK Aydınlatma Metni</h3>
                <p>
                  6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) kapsamında, Meridyen İklimlendirme olarak kişisel verilerinizin güvenliğine önem veriyoruz.

Bu kapsamda; web sitemiz üzerinden veya iletişim kanallarımız (telefon, e-posta, iletişim formu vb.) aracılığıyla tarafımıza iletilen ad, soyad, telefon numarası, e-posta adresi gibi kişisel verileriniz;
	•	Müşteri iletişiminin sağlanması
	•	Ürün ve hizmetler hakkında bilgi verilmesi
	•	Teklif ve sipariş süreçlerinin yürütülmesi
	•	Talep ve şikâyetlerin değerlendirilmesi

amaçlarıyla, KVKK’nın 5. maddesi kapsamında hukuka uygun şekilde işlenmektedir.

Kişisel verileriniz; yasal yükümlülükler haricinde üçüncü kişilerle paylaşılmaz, yalnızca ilgili mevzuatta öngörülen süreler boyunca saklanır ve gerekli teknik ve idari tedbirler alınarak korunur.

KVKK’nın 11. maddesi uyarınca; kişisel verilerinizin işlenip işlenmediğini öğrenme, eksik veya yanlış işlenmişse düzeltilmesini talep etme, silinmesini veya yok edilmesini isteme haklarına sahipsiniz.

Bu haklarınızı kullanmak veya detaylı bilgi almak için bizimle  info@meridyeniklimlendirme.com adresi üzerinden iletişime geçebilirsiniz.
                </p>
              </>
            )}

            {openModal === "privacy" && (
              <>
                <h3>Gizlilik Politikası</h3>
                <p>
                    Meridyen İklimlendirme, kullanıcılarına güvenli ve şeffaf bir alışveriş deneyimi sunmayı taahhüt eder. 
                    Sitemiz üzerinden toplanan kişisel veriler, KVKK standartlarına uygun olarak korunmakta ve sadece 
                    hizmet süreçlerimizin iyileştirilmesi amacıyla kullanılmaktadır.
              </p>
              </>
            )}

            {openModal === "refund" && (
              <>
                <h3>Teslimat Koşulları</h3>
                <p>
                    Meridyen İklimlendirme olarak konforunuzu önemsiyoruz. Eviniz veya iş yeriniz için 
                      istediğiniz klima ürünü, hızlı teslimat ve montaj planlaması hakkında detaylı bilgi 
                      almak için lütfen bizimle iletişime geçin.
                </p>
              </>
            )}

            <div className="footer-modal-actions">
              <button className="footer-modal-close" onClick={closeModal}>Kapat</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};