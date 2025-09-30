import React from "react";
import { useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";

const Home = () => {
  const navigate = useNavigate();

  const items = [
    {
      title: "Scan Document",
      img: "https://cdn.usegalileo.ai/sdxl10/dea87fc7-4b7c-4880-af2f-2d6ef00f26ad.png",
      route: "/ScanDoc",
    },
    {
      title: "Seal Document",
      img: "https://cdn.usegalileo.ai/sdxl10/098a3b9d-16c1-4644-9cf6-cd4b5d5feab0.png",
      route: "/SealDoc",
    },
    {
      title: "Convert Doc",
      img: "https://cdn.usegalileo.ai/sdxl10/7be0d70d-4696-4d5c-b367-8741ecf305f7.png",
      route: "/ConvertDoc",
    },
    {
      title: "Sign Document",
      img: "https://cdn.usegalileo.ai/sdxl10/157315ba-a33d-4b3d-a1bc-29f296fab5f6.png",
      route: "/SignDoc",
    },
    {
      title: "Patent Idea or Document",
      img: "https://cdn.usegalileo.ai/sdxl10/fc2f7f82-0ca4-4826-b343-6b46534e98a6.png",
      route: "/PatentIdea",
    },
    {
      title: "Convert your photo to Text",
      img: "https://th.bing.com/th/id/OIP.5FChPXQMkOQC4ot5JuoVgQAAAA?rs=1&pid=ImgDetMain",
      route: "/PhotoToText",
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
            <div className="size-4">{/* Your SVG logo */}</div>
            <h2 className="text-[#111518] text-2xl font-bold">DokGuard</h2>
          </div>
          <div>
            <Button
              variant="outline-secondary"
              onClick={() => navigate("/login")}
            >
              Login
            </Button>{" "}
            <Button variant="secondary" onClick={() => navigate("/signup")}>
              Sign up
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
                      Protect your ideas with DokGuard
                    </h1>
                    <h2 className="text-white text-sm font-normal">
                      Scan, convert, and seal your documents. Sign your
                      documents with a digital signature. Patent your idea or
                      document with the USPTO.
                    </h2>
                  </div>
                </div>
              </div>
            </div>

            <h2 className="text-[#111518] text-[22px] font-bold px-4 pb-3 pt-5">
              Main Functions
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
                Start using DokGuard today
              </h1>
              <p className="text-[#111518] text-base font-normal">
                Get started with a free plan to start scanning, converting, and
                sealing your documents. Upgrade to a paid plan for additional
                features and usage.
              </p>
              <div className="d-grid gap-2">
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => navigate("/signup")}
                >
                  Get Started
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
