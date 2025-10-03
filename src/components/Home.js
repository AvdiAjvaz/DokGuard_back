import React from "react";
import { useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";

const Home = () => {
  const navigate = useNavigate();

  const items = [
    {
      title: "Skeno Dokumentin",
      img: "https://tse1.mm.bing.net/th/id/OIP.gTAdNTAEt_0tyON1FwRg_gHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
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
      title: "Patentoni Idetë ose Dokumentet",
      img: "https://cdn.usegalileo.ai/sdxl10/fc2f7f82-0ca4-4826-b343-6b46534e98a6.png",
      route: "/PatentIdea",
    },
  ];

  return (
    <div
      className="relative flex min-h-screen flex-col bg-white overflow-x-hidden"
      style={{ fontFamily: 'Manrope, "Noto Sans", sans-serif' }}
    >
      <div className="layout-container flex h-full grow flex-col">
        <header className="flex items-center justify-between border-b border-solid border-b-[#f0f2f5] px-10 py-5">
          <div className="flex items-center gap-6 text-[#111518]">
            <div className="size-4">{/* Logoja juaj SVG */}</div>
            <h2 className="text-[#111518] text-2xl font-bold">DokGuard</h2>
          </div>
          <div>
            <Button
              variant="outline-secondary"
              onClick={() => navigate("/login")}
            >
              Kyçu
            </Button>{" "}
            <Button variant="secondary" onClick={() => navigate("/signup")}>
              Regjistrohu
            </Button>{" "}
          </div>
        </header>

        <div className="px-20 flex flex-1 justify-center py-8">
          <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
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
                    <br></br>
                    <br></br>
                    <br></br>
                    <br></br>
                    <br></br>
                    <br></br>
                    <br></br>
                    <h1 className="text-white text-4xl font-black">
                      Mbroni idetë tuaja me DokGuard
                    </h1>
                    <h2 className="text-white text-sm font-normal">
                      Skenoni, konvertoni dhe vulosni dokumentet tuaja. Nënshkruani dokumentet me nënshkrim digjital. Patentoni idenë ose dokumentin tuaj me USPTO.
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
                    className="w-full h-auto rounded-xl"
                    src={item.img}
                    alt={item.title}
                  />
                  <p className="text-[#111518] text-base font-medium">
                    {item.title}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col justify-end gap-6 px-4 py-10 text-center">
              <h1 className="text-[#111518] text-[32px] font-bold">
                Filloni të përdorni DokGuard sot
              </h1>
              <p className="text-[#111518] text-base font-normal">
                Filloni me planin falas për të skanuar, konvertuar dhe vulosur dokumentet tuaja. Kaloni në planin e paguar për veçori dhe përdorim shtesë.
              </p>
              <div className="d-grid gap-2">
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => navigate("/signup")}
                >
                  Filloni
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
