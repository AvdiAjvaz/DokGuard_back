import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUserId } from "./useUserId";
import Menu from "./HeaderMenu";
import Modal from "./modal";
import Cookies from "js-cookie";

const Home = () => {
  const navigate = useNavigate();

  const [userId, setUserId] = useState(null);
  const [ideas, setIdeas] = useState([]);
  const [error, setError] = useState(null);
  const [pdfUrl, setPdfUrl] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const idFromCookies = Cookies.get("user_id");

    if (!idFromCookies) {
      console.error("ID e përdoruesit nuk u gjet në cookies!");
      return;
    }

    setUserId(idFromCookies);
    console.log("ID e përdoruesit nga cookies:", idFromCookies);
  }, []);

  useEffect(() => {
    if (userId) {
      fetch(`http://127.0.0.1:5000/api/ideas/${userId}`)
        .then((response) => {
          if (!response.ok) {
            console.error(`Gabim: ${response.status} ${response.statusText}`);
            throw new Error(
              `Dështoi marrja e ideve. Statusi: ${response.status}`
            );
          }
          return response.json();
        })
        .then((data) => {
          console.log("Idetë e marra:", data);
          setIdeas(data);
        })
        .catch((err) => {
          console.error("Gabim gjatë marrjes së ideve:", err);
          setError("Dështoi marrja e ideve. Ju lutem provoni më vonë.");
        });
    }
  }, [userId]);

  const handleShowPdf = (ideaId) => {
    const pdfUrl = `http://127.0.0.1:5000/generate_pdf/${ideaId}`;
    setPdfUrl(pdfUrl);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setPdfUrl("");
  };

  const handleDownloadPdf = (ideaId) => {
    const pdfUrl = `http://127.0.0.1:5000/generate_pdf/${ideaId}`;

    fetch(pdfUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/pdf",
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Përgjigja e rrjetit nuk ishte në rregull");
        }
        return response.blob();
      })
      .then((blob) => {
        const link = document.createElement("a");
        const url = window.URL.createObjectURL(blob);
        link.href = url;
        link.download = `idea_${ideaId}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      })
      .catch((error) => {
        console.error("Gabim gjatë shkarkimit të PDF:", error);
      });
  };

  const items = [
    {
      title: "Skeno Dokumentin",
      img: "https://th.bing.com/th/id/OIP.yhoaZRcx0Xa_3sDl4VBapgHaE7?rs=1&pid=ImgDetMain",
      route: "/ScanDoc",
    },
    {
      title: "Vulos Dokumentin",
      img: "https://cdn.usegalileo.ai/sdxl10/098a3b9d-16c1-4644-9cf6-cd4b5d5feab0.png",
      route: "/SealDoc",
    },
    {
      title: "Konverto Dokumentin",
      img: "https://cdn.usegalileo.ai/sdxl10/7be0d70d-4696-4d5c-b367-8741ecf305f7.png",
      route: "/ConvertDoc",
    },
    {
      title: "Nënshkruaj Dokumentin",
      img: "https://cdn.usegalileo.ai/sdxl10/157315ba-a33d-4b3d-a1bc-29f296fab5f6.png",
      route: "/SignDoc",
    },
    {
      title: "Patentoni Idenë ose Dokumentin",
      img: "https://cdn.usegalileo.ai/sdxl10/fc2f7f82-0ca4-4826-b343-6b46534e98a6.png",
      route: "/patent-idea",
    },
  ];
  const filteredIdeas = ideas.filter((idea) =>
    idea.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      className="relative flex min-h-screen flex-col bg-white overflow-x-hidden"
      style={{ fontFamily: 'Manrope, "Noto Sans", sans-serif' }}
    >
      <div className="layout-container flex h-full grow flex-col">
        <Menu />

        <div className="px-20 flex flex-1 justify-center py-8">
          <div className="layout-content-container flex flex-col max-w-[980px] flex-1">
            <div className="container">
              <div className="p-4">
                <div
                  className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat items-start justify-end px-4 pb-10 rounded-xl"
                  style={{
                    backgroundImage:
                      'linear-gradient(rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.4) 100%), url("https://cdn.usegalileo.ai/sdxl10/5abf932a-b9e8-4ac2-b16e-9b9843abdaa9.png")',
                  }}
                >
                  <div className="flex flex-col gap-2 text-left">
                    <div></div>
                    <div></div>
                    <h1 className="text-white text-4xl font-black">
                      Mbroni punën tuaj me DokGuard
                    </h1>
                    <h2 className="text-white text-sm font-normal">
                      DokGuard është platforma udhëheqëse për mbrojtjen e
                      dokumenteve që ofron zgjidhje të plota për biznese dhe
                      individë. Është koha të siguroni dokumentet tuaja me
                      DokGuard.
                    </h2>
                  </div>
                </div>
              </div>
            </div>
            <h2 className="text-[#111518] text-[22px] font-bold px-4 pb-3 pt-5">
              Funksionet Kryesore
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
              {items.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col gap-3 cursor-pointer pb-3"
                  onClick={() => navigate(item.route)}
                >
                  <img
                    className="w-full h-full rounded-xl"
                    src={item.img}
                    alt={item.title}
                  />
                  <p className="text-[#111518] text-base font-medium">
                    {item.title}
                  </p>
                </div>
              ))}
            </div>

            <h2 className="text-[#111518] text-[22px] font-bold px-4 pb-3 pt-5">
              Idetë tuaja dhe idetë publike të të tjerëve:
            </h2>
            <div className="px-4 pb-3 pt-5">
              <input
                type="text"
                placeholder="Kërko idetë..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border border-gray-300 rounded-lg p-2 w-full"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
              {filteredIdeas.length > 0 ? (
                filteredIdeas.map((idea, index) => (
                  <div
                    key={index}
                    className="bg-white border border-gray-200 rounded-lg shadow-lg p-4 flex flex-col gap-3"
                  >
                    <p className="text-[#111518] text-base font-medium">
                      <span
                        style={{
                          wordBreak: "break-word",
                          maxWidth: "22ch",
                          display: "inline-block",
                        }}
                      >
                        Titulli i idesë: {idea.title}
                      </span>
                      <br />
                      Ideatori: {idea.creator}
                    </p>

                    <div className="flex gap-2">
                      <button
                        className="text-blue-500 hover:text-blue-700"
                        onClick={() => handleShowPdf(idea.id)}
                        aria-label="Shfaq PDF"
                      >
                        <i className="fa fa-eye" aria-hidden="true"></i>{" "}
                        {/* Ikona për të parë PDF */}
                      </button>
                      <button
                        className="text-blue-500 hover:text-blue-700"
                        onClick={() => handleDownloadPdf(idea.id)}
                        aria-label="Shkarko PDF"
                      >
                        <i className="fa fa-download" aria-hidden="true"></i>{" "}
                        {/* Ikona për të shkarkuar PDF */}
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-red-500">Nuk ka ide të disponueshme.</p>
              )}
            </div>
          </div>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <center>
          <h5>Raporti i certifikimit të idesë</h5>
        </center>
        <iframe
          src={pdfUrl}
          title="Paraqitja e PDF"
          width="100%"
          height="580px"
        />
      </Modal>
    </div>
  );
};

export default Home;
