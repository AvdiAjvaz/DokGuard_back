// // import React from "react";
// // import { useNavigate } from "react-router-dom";
// // import Menu from "./HeaderMenu";

// // const Home = () => {
// //   const navigate = useNavigate();

// //   const items = [
// //     {
// //       title: "Scan Document",
// //       img: "https://cdn.usegalileo.ai/sdxl10/dea87fc7-4b7c-4880-af2f-2d6ef00f26ad.png",
// //       route: "/ScanDoc",
// //     },
// //     {
// //       title: "Seal Document",
// //       img: "https://cdn.usegalileo.ai/sdxl10/098a3b9d-16c1-4644-9cf6-cd4b5d5feab0.png",
// //       route: "/SealDoc",
// //     },
// //     {
// //       title: "Convert Doc",
// //       img: "https://cdn.usegalileo.ai/sdxl10/7be0d70d-4696-4d5c-b367-8741ecf305f7.png",
// //       route: "/ConvertDoc",
// //     },
// //     {
// //       title: "Sign Document",
// //       img: "https://cdn.usegalileo.ai/sdxl10/157315ba-a33d-4b3d-a1bc-29f296fab5f6.png",
// //       route: "/SignDoc",
// //     },
// //     {
// //       title: "Patent Idea or Document",
// //       img: "https://cdn.usegalileo.ai/sdxl10/fc2f7f82-0ca4-4826-b343-6b46534e98a6.png",
// //       route: "/patent-idea",
// //     },
// //   ];

// //   return (
// //     <div
// //       className="relative flex min-h-screen flex-col bg-white overflow-x-hidden"
// //       style={{ fontFamily: 'Manrope, "Noto Sans", sans-serif' }}
// //     >
// //       <div className="layout-container flex h-full grow flex-col">
// //         <Menu />

// //         <div className="px-20 flex flex-1 justify-center py-8">
// //           <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
// //             <div className="container">
// //               <div className="p-4">
// //                 <div
// //                   className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat items-start justify-end px-4 pb-10 rounded-xl"
// //                   style={{
// //                     backgroundImage:
// //                       'linear-gradient(rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.4) 100%), url("https://cdn.usegalileo.ai/sdxl10/5abf932a-b9e8-4ac2-b16e-9b9843abdaa9.png")',
// //                   }}
// //                 >
// //                   <div className="flex flex-col gap-2 text-left">
// //                     <br></br>
// //                     <br></br>
// //                     <br></br>
// //                     <br></br>
// //                     <br></br>
// //                     <br></br>
// //                     <br></br>
// //                     <h1 className="text-white text-4xl font-black">
// //                       Protect your work with DokGuard
// //                     </h1>
// //                     <h2 className="text-white text-sm font-normal">
// //                       DokGuard is the leading document protection platform that
// //                       provides end-to-end document protection solutions for
// //                       businesses and individuals. It's time to secure your
// //                       documents with DokGuard.
// //                     </h2>
// //                   </div>
// //                   {/* <label class="flex flex-col min-w-40 h-14 w-lg max-w-[480px] @[480px]:h-16">
// //                     <div class="flex w-full flex-1 items-stretch rounded-xl h-full">
// //                       <div
// //                         class="text-[#60778a] flex border border-[#dbe1e6] bg-white items-center justify-center pl-[15px] rounded-l-xl border-r-0"
// //                         data-icon="MagnifyingGlass"
// //                         data-size="20px"
// //                         data-weight="regular"
// //                       >
// //                         <svg
// //                           xmlns="http://www.w3.org/2000/svg"
// //                           width="20px"
// //                           height="20px"
// //                           fill="currentColor"
// //                           viewBox="0 0 256 256"
// //                         >
// //                           <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"></path>
// //                         </svg>
// //                       </div>
// //                       <input
// //                         placeholder="Kerko"
// //                         class="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#111518] focus:outline-0 focus:ring-0 border border-[#dbe1e6] bg-white focus:border-[#dbe1e6] h-full placeholder:text-[#60778a] px-[15px] rounded-r-none border-r-0 pr-2 rounded-l-none border-l-0 pl-2 text-sm font-normal leading-normal @[480px]:text-base @[480px]:font-normal @[480px]:leading-normal"
// //                         value=""
// //                       />
// //                       <div class="flex items-center justify-center rounded-r-xl border-l-0 border border-[#dbe1e6] bg-white pr-[7px]">
// //                         <button class="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 @[480px]:h-12 @[480px]:px-5 bg-black text-white text-sm font-bold leading-normal tracking-[0.015em] @[480px]:text-base @[480px]:font-bold @[480px]:leading-normal @[480px]:tracking-[0.015em]">
// //                           <span class="truncate">Kerko</span>
// //                         </button>
// //                       </div>
// //                     </div>
// //                   </label> */}
// //                 </div>
// //               </div>
// //             </div>

// //             <h2 className="text-[#111518] text-[22px] font-bold px-4 pb-3 pt-5">
// //               Main Functions
// //             </h2>
// //             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
// //               {items.map((item, index) => (
// //                 <div
// //                   key={index}
// //                   className="flex flex-col gap-3 cursor-pointer pb-3"
// //                   onClick={() => navigate(item.route)}
// //                 >
// //                   <img
// //                     className="w-full h-auto rounded-xl"
// //                     src={item.img}
// //                     alt={item.title}
// //                   />
// //                   <p className="text-[#111518] text-base font-medium">
// //                     {item.title}
// //                   </p>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Home;
// // import React, { useEffect, useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import Menu from "./HeaderMenu";

// // const Home = () => {
// //   const navigate = useNavigate();
// //   const [userID, setUserID] = useState(null); // Shto një state për userID

// //   useEffect(() => {
// //     // Tërhiq ID-në nga localStorage
// //     const storedID = localStorage.getItem("userID");
// //     console.log("User ID:", storedID); // Kontrollo nëse ID po merret
// //     setUserID(storedID); // Vendos ID-në në state
// //   }, []);

// //   const items = [
// //     {
// //       title: "Scan Document",
// //       img: "https://cdn.usegalileo.ai/sdxl10/dea87fc7-4b7c-4880-af2f-2d6ef00f26ad.png",
// //       route: "/ScanDoc",
// //     },
// //     {
// //       title: "Seal Document",
// //       img: "https://cdn.usegalileo.ai/sdxl10/098a3b9d-16c1-4644-9cf6-cd4b5d5feab0.png",
// //       route: "/SealDoc",
// //     },
// //     {
// //       title: "Convert Doc",
// //       img: "https://cdn.usegalileo.ai/sdxl10/7be0d70d-4696-4d5c-b367-8741ecf305f7.png",
// //       route: "/ConvertDoc",
// //     },
// //     {
// //       title: "Sign Document",
// //       img: "https://cdn.usegalileo.ai/sdxl10/157315ba-a33d-4b3d-a1bc-29f296fab5f6.png",
// //       route: "/SignDoc",
// //     },
// //     {
// //       title: "Patent Idea or Document",
// //       img: "https://cdn.usegalileo.ai/sdxl10/fc2f7f82-0ca4-4826-b343-6b46534e98a6.png",
// //       route: "/patent-idea",
// //     },
// //   ];

// //   return (
// //     <div
// //       className="relative flex min-h-screen flex-col bg-white overflow-x-hidden"
// //       style={{ fontFamily: 'Manrope, "Noto Sans", sans-serif' }}
// //     >
// //       <div className="layout-container flex h-full grow flex-col">
// //         <Menu />

// //         <div className="px-20 flex flex-1 justify-center py-8">
// //           <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
// //             <div className="container">
// //               <div className="p-4">
// //                 <div
// //                   className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat items-start justify-end px-4 pb-10 rounded-xl"
// //                   style={{
// //                     backgroundImage:
// //                       'linear-gradient(rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.4) 100%), url("https://cdn.usegalileo.ai/sdxl10/5abf932a-b9e8-4ac2-b16e-9b9843abdaa9.png")',
// //                   }}
// //                 >
// //                   <div className="flex flex-col gap-2 text-left">
// //                     <h1 className="text-white text-4xl font-black">
// //                       Protect your work with DokGuard
// //                     </h1>
// //                     <h2 className="text-white text-sm font-normal">
// //                       DokGuard is the leading document protection platform that
// //                       provides end-to-end document protection solutions for
// //                       businesses and individuals. It's time to secure your
// //                       documents with DokGuard.
// //                     </h2>
// //                   </div>
// //                   {/* Shfaq ID-në e përdoruesit */}
// //                   {userID && (
// //                     <div className="text-black">
// //                       <p>User ID: {userID}</p>
// //                     </div>
// //                   )}
// //                 </div>
// //               </div>
// //             </div>
// //             <h2 className="text-[#111518] text-[22px] font-bold px-4 pb-3 pt-5">
// //               Main Functions
// //             </h2>
// //             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
// //               {items.map((item, index) => (
// //                 <div
// //                   key={index}
// //                   className="flex flex-col gap-3 cursor-pointer pb-3"
// //                   onClick={() => navigate(item.route)}
// //                 >
// //                   <img
// //                     className="w-full h-auto rounded-xl"
// //                     src={item.img}
// //                     alt={item.title}
// //                   />
// //                   <p className="text-[#111518] text-base font-medium">
// //                     {item.title}
// //                   </p>
// //                 </div>
// //               ))}
// //             </div>

// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Home;
// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Menu from "./HeaderMenu";

// const Home = () => {
//   const navigate = useNavigate();
//   const [userID, setUserID] = useState(1); // Statically set userID to 1
//   const [ideas, setIdeas] = useState([]); // State to hold fetched ideas
//   const [error, setError] = useState(null); // Error state

//   useEffect(() => {
//     // Static userID = 1
//     const storedID = 1;

//     console.log("Using Static User ID:", storedID); // Debugging info
//     setUserID(storedID);

//     fetch(`http://127.0.0.1:5000/api/ideas/${storedID}`)
//       .then((response) => {
//         if (!response.ok) {
//           // If response is not okay, log status and throw an error
//           console.error(`Error: ${response.status} ${response.statusText}`);
//           throw new Error(`Failed to fetch ideas. Status: ${response.status}`);
//         }
//         return response.json(); // Try to parse the JSON response
//       })
//       .then((data) => {
//         console.log("Fetched Ideas:", data);
//         setIdeas(data); // Store ideas in the state
//       })
//       .catch((err) => {
//         console.error("Error fetching ideas:", err);
//         setError("Failed to fetch ideas. Please try again later.");
//       });
//   }, []);

//   const items = [
//     {
//       title: "Scan Document",
//       img: "https://cdn.usegalileo.ai/sdxl10/dea87fc7-4b7c-4880-af2f-2d6ef00f26ad.png",
//       route: "/ScanDoc",
//     },
//     {
//       title: "Seal Document",
//       img: "https://cdn.usegalileo.ai/sdxl10/098a3b9d-16c1-4644-9cf6-cd4b5d5feab0.png",
//       route: "/SealDoc",
//     },
//     {
//       title: "Convert Doc",
//       img: "https://cdn.usegalileo.ai/sdxl10/7be0d70d-4696-4d5c-b367-8741ecf305f7.png",
//       route: "/ConvertDoc",
//     },
//     {
//       title: "Sign Document",
//       img: "https://cdn.usegalileo.ai/sdxl10/157315ba-a33d-4b3d-a1bc-29f296fab5f6.png",
//       route: "/SignDoc",
//     },
//     {
//       title: "Patent Idea or Document",
//       img: "https://cdn.usegalileo.ai/sdxl10/fc2f7f82-0ca4-4826-b343-6b46534e98a6.png",
//       route: "/patent-idea",
//     },
//   ];

//   return (
//     <div
//       className="relative flex min-h-screen flex-col bg-white overflow-x-hidden"
//       style={{ fontFamily: 'Manrope, "Noto Sans", sans-serif' }}
//     >
//       <div className="layout-container flex h-full grow flex-col">
//         <Menu />

//         <div className="px-20 flex flex-1 justify-center py-8">
//           <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
//             <div className="container">
//               <div className="p-4">
//                 <div
//                   className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat items-start justify-end px-4 pb-10 rounded-xl"
//                   style={{
//                     backgroundImage:
//                       'linear-gradient(rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.4) 100%), url("https://cdn.usegalileo.ai/sdxl10/5abf932a-b9e8-4ac2-b16e-9b9843abdaa9.png")',
//                   }}
//                 >
//                   <div className="flex flex-col gap-2 text-left">
//                     <h1 className="text-white text-4xl font-black">
//                       Protect your work with DokGuard
//                     </h1>
//                     <h2 className="text-white text-sm font-normal">
//                       DokGuard is the leading document protection platform that
//                       provides end-to-end document protection solutions for
//                       businesses and individuals. It's time to secure your
//                       documents with DokGuard.
//                     </h2>
//                   </div>
//                   {/* Display static user ID */}
//                   <div className="text-black">
//                     <p>User ID: {userID}</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//             <h2 className="text-[#111518] text-[22px] font-bold px-4 pb-3 pt-5">
//               Main Functions
//             </h2>
//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
//               {items.map((item, index) => (
//                 <div
//                   key={index}
//                   className="flex flex-col gap-3 cursor-pointer pb-3"
//                   onClick={() => navigate(item.route)}
//                 >
//                   <img
//                     className="w-full h-auto rounded-xl"
//                     src={item.img}
//                     alt={item.title}
//                   />
//                   <p className="text-[#111518] text-base font-medium">
//                     {item.title}
//                   </p>
//                 </div>
//               ))}
//             </div>
//             {/* Display ideas fetched */}
//             <h2 className="text-[#111518] text-[22px] font-bold px-4 pb-3 pt-5">
//               User Ideas
//             </h2>
//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
//               {ideas.length > 0 ? (
//                 ideas.map((idea, index) => (
//                   <div key={index} className="flex flex-col gap-3">
//                     <p className="text-[#111518] text-base font-medium">
//                       Idea ID: {idea}
//                     </p>
//                   </div>
//                 ))
//               ) : (
//                 <p>No ideas found</p>
//               )}
//             </div>
//             {error && <p className="text-red-500">{error}</p>}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Home;
// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Menu from "./HeaderMenu";
// import Modal from "./modal"; // Import the Modal component

// const Home = () => {
//   const navigate = useNavigate();
//   const [userID, setUserID] = useState(1); // Statically set userID to 1
//   const [ideas, setIdeas] = useState([]); // State to hold fetched ideas
//   const [error, setError] = useState(null); // Error state
//   const [pdfUrl, setPdfUrl] = useState(""); // State to hold PDF URL
//   const [isModalOpen, setIsModalOpen] = useState(false); // State to manage modal visibility

//   useEffect(() => {
//     const storedID = 1; // Static User ID
//     console.log("Using Static User ID:", storedID);
//     setUserID(storedID);

//     fetch(`http://127.0.0.1:5000/api/ideas/${storedID}`)
//       .then((response) => {
//         if (!response.ok) {
//           console.error(`Error: ${response.status} ${response.statusText}`);
//           throw new Error(`Failed to fetch ideas. Status: ${response.status}`);
//         }
//         return response.json();
//       })
//       .then((data) => {
//         console.log("Fetched Ideas:", data);
//         setIdeas(data);
//       })
//       .catch((err) => {
//         console.error("Error fetching ideas:", err);
//         setError("Failed to fetch ideas. Please try again later.");
//       });
//   }, []);

//   const handleShowPdf = (ideaId) => {
//     // Generate the PDF URL for the specific idea ID
//     const pdfUrl = `http://127.0.0.1:5000/generate_pdf/${ideaId}`;
//     setPdfUrl(pdfUrl);
//     setIsModalOpen(true); // Open the modal
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setPdfUrl(""); // Clear the PDF URL when closing
//   };
//   const handleDownloadPdf = (ideaId) => {
//     const pdfUrl = `http://127.0.0.1:5000/generate_pdf/${ideaId}`;

//     fetch(pdfUrl, {
//       method: "GET",
//       headers: {
//         "Content-Type": "application/pdf", // Sigurohu që serveri e kthen si PDF
//       },
//     })
//       .then((response) => {
//         if (!response.ok) {
//           throw new Error("Network response was not ok");
//         }
//         return response.blob(); // Merrni përgjigjen si blob
//       })
//       .then((blob) => {
//         const link = document.createElement("a");
//         const url = window.URL.createObjectURL(blob); // Krijo një URL për blob
//         link.href = url;
//         link.download = `idea_${ideaId}.pdf`; // Emri i skedarit që do të shkarkohet
//         document.body.appendChild(link);
//         link.click();
//         document.body.removeChild(link);
//         window.URL.revokeObjectURL(url); // Çliro URL-në pas përdorimit
//       })
//       .catch((error) => {
//         console.error("Error downloading PDF:", error);
//       });
//   };

//   const items = [
//     {
//       title: "Scan Document",
//       img: "https://cdn.usegalileo.ai/sdxl10/dea87fc7-4b7c-4880-af2f-2d6ef00f26ad.png",
//       route: "/ScanDoc",
//     },
//     {
//       title: "Seal Document",
//       img: "https://cdn.usegalileo.ai/sdxl10/098a3b9d-16c1-4644-9cf6-cd4b5d5feab0.png",
//       route: "/SealDoc",
//     },
//     {
//       title: "Convert Doc",
//       img: "https://cdn.usegalileo.ai/sdxl10/7be0d70d-4696-4d5c-b367-8741ecf305f7.png",
//       route: "/ConvertDoc",
//     },
//     {
//       title: "Sign Document",
//       img: "https://cdn.usegalileo.ai/sdxl10/157315ba-a33d-4b3d-a1bc-29f296fab5f6.png",
//       route: "/SignDoc",
//     },
//     {
//       title: "Patent Idea or Document",
//       img: "https://cdn.usegalileo.ai/sdxl10/fc2f7f82-0ca4-4826-b343-6b46534e98a6.png",
//       route: "/patent-idea",
//     },
//   ];

//   return (
//     <div
//       className="relative flex min-h-screen flex-col bg-white overflow-x-hidden"
//       style={{ fontFamily: 'Manrope, "Noto Sans", sans-serif' }}
//     >
//       <div className="layout-container flex h-full grow flex-col">
//         <Menu />

//         <div className="px-20 flex flex-1 justify-center py-8">
//           <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
//             <div className="container">
//               <div className="p-4">
//                 <div
//                   className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat items-start justify-end px-4 pb-10 rounded-xl"
//                   style={{
//                     backgroundImage:
//                       'linear-gradient(rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.4) 100%), url("https://cdn.usegalileo.ai/sdxl10/5abf932a-b9e8-4ac2-b16e-9b9843abdaa9.png")',
//                   }}
//                 >
//                   <div className="flex flex-col gap-2 text-left">
//                     <h1 className="text-white text-4xl font-black">
//                       Protect your work with DokGuard
//                     </h1>
//                     <h2 className="text-white text-sm font-normal">
//                       DokGuard is the leading document protection platform that
//                       provides end-to-end document protection solutions for
//                       businesses and individuals. It's time to secure your
//                       documents with DokGuard.
//                     </h2>
//                   </div>
//                   <div className="text-black">
//                     <p>User ID: {userID}</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//             <h2 className="text-[#111518] text-[22px] font-bold px-4 pb-3 pt-5">
//               Main Functions
//             </h2>
//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
//               {items.map((item, index) => (
//                 <div
//                   key={index}
//                   className="flex flex-col gap-3 cursor-pointer pb-3"
//                   onClick={() => navigate(item.route)}
//                 >
//                   <img
//                     className="w-full h-auto rounded-xl"
//                     src={item.img}
//                     alt={item.title}
//                   />
//                   <p className="text-[#111518] text-base font-medium">
//                     {item.title}
//                   </p>
//                 </div>
//               ))}
//             </div>

//             {/* Display ideas fetched */}
//             <h2 className="text-[#111518] text-[22px] font-bold px-4 pb-3 pt-5">
//               Idete e Juaja dhe idete publike te tjerve:
//             </h2>
//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
//               {ideas.length > 0 ? (
//                 ideas.map((idea, index) => (
//                   <div key={index} className="flex flex-col gap-3">
//                     <p className="text-[#111518] text-base font-medium">
//                       Idea ID: {idea}
//                     </p>
//                     <div className="flex gap-2">
//                       <button
//                         className="text-blue-500 hover:text-blue-700"
//                         onClick={() => handleShowPdf(idea)}
//                         aria-label="Show PDF"
//                       >
//                         <i className="fa fa-eye" aria-hidden="true"></i>{" "}
//                         {/* Ikona për shikimin */}
//                       </button>
//                       <a
//                         href="#"
//                         onClick={() => handleDownloadPdf(idea)}
//                         className="text-blue-500 hover:text-blue-700"
//                         aria-label="Download PDF"
//                       >
//                         <i className="fa fa-download" aria-hidden="true"></i>{" "}
//                         {/* Ikona për shkarkimin */}
//                       </a>
//                     </div>
//                   </div>
//                 ))
//               ) : (
//                 <p>No ideas found</p>
//               )}
//             </div>

//             {error && <p className="text-red-500">{error}</p>}

//             {/* Modal for displaying PDF */}
//             <Modal isOpen={isModalOpen} onClose={closeModal}>
//               <h2 className="text-[#111518] text-[22px] font-bold">
//                 PDF i Gjeneruar:
//               </h2>
//               {pdfUrl && (
//                 <iframe
//                   src={pdfUrl}
//                   width="100%"
//                   height="600px"
//                   title="PDF Viewer"
//                 />
//               )}
//             </Modal>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Home;
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUserId } from "./useUserId";
import Menu from "./HeaderMenu";
import Modal from "./modal"; // Import the Modal component
import Cookies from "js-cookie"; // Import js-cookie to manage cookies

// const Home = () => {
//   const navigate = useNavigate();

//   // const [userID, setUserID] = useState(1);
//   const [userId, setUserId] = useState(null); // Get user ID from local storage
//   const [ideas, setIdeas] = useState([]); // State to hold fetched ideas
//   const [error, setError] = useState(null); // Error state
//   const [pdfUrl, setPdfUrl] = useState(""); // State to hold PDF URL
//   const [isModalOpen, setIsModalOpen] = useState(false); // State to manage modal visibility
//   const [searchQuery, setSearchQuery] = useState("");

//   useEffect(() => {
//     const idFromCookies = Cookies.get("user_id");

//     if (!idFromCookies) {
//       console.error("User ID not found in cookies!");
//       return;
//     }

//     setUserId(idFromCookies); // Ruaje në state
//     console.log("User ID from cookies:", idFromCookies);
//     // console.log("Using  User ID:", storedID);
//     const storedID = userId;

//     fetch(`http://127.0.0.1:5000/api/ideas/${storedID}`)
//       .then((response) => {
//         if (!response.ok) {
//           console.error(`Error: ${response.status} ${response.statusText}`);
//           throw new Error(`Failed to fetch ideas. Status: ${response.status}`);
//         }
//         return response.json();
//       })
//       .then((data) => {
//         console.log("Fetched Ideas:", data);
//         setIdeas(data); // Set ideas as the response data
//       })
//       .catch((err) => {
//         console.error("Error fetching ideas:", err);
//         setError("Failed to fetch ideas. Please try again later.");
//       });
//   }, []);
const Home = () => {
  const navigate = useNavigate();

  const [userId, setUserId] = useState(null); // Get user ID from local storage
  const [ideas, setIdeas] = useState([]); // State to hold fetched ideas
  const [error, setError] = useState(null); // Error state
  const [pdfUrl, setPdfUrl] = useState(""); // State to hold PDF URL
  const [isModalOpen, setIsModalOpen] = useState(false); // State to manage modal visibility
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const idFromCookies = Cookies.get("user_id");

    if (!idFromCookies) {
      console.error("User ID not found in cookies!");
      return;
    }

    setUserId(idFromCookies); // Save user ID to state
    console.log("User ID from cookies:", idFromCookies);
  }, []); // This will run only once when the component mounts

  useEffect(() => {
    if (userId) {
      fetch(`http://127.0.0.1:5000/api/ideas/${userId}`)
        .then((response) => {
          if (!response.ok) {
            console.error(`Error: ${response.status} ${response.statusText}`);
            throw new Error(
              `Failed to fetch ideas. Status: ${response.status}`
            );
          }
          return response.json();
        })
        .then((data) => {
          console.log("Fetched Ideas:", data);
          setIdeas(data); // Set ideas as the response data
        })
        .catch((err) => {
          console.error("Error fetching ideas:", err);
          setError("Failed to fetch ideas. Please try again later.");
        });
    }
  }, [userId]); // This effect runs when userId changes
  const handleShowPdf = (ideaId) => {
    const pdfUrl = `http://127.0.0.1:5000/generate_pdf/${ideaId}`;
    console.log(pdfUrl); // Check if the URL is correct
    setPdfUrl(pdfUrl);
    setIsModalOpen(true); // Open the modal
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setPdfUrl(""); // Clear the PDF URL when closing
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
          throw new Error("Network response was not ok");
        }
        return response.blob(); // Get response as a blob
      })
      .then((blob) => {
        const link = document.createElement("a");
        const url = window.URL.createObjectURL(blob); // Create a URL for the blob
        link.href = url;
        link.download = `idea_${ideaId}.pdf`; // File name for download
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url); // Revoke the blob URL
      })
      .catch((error) => {
        console.error("Error downloading PDF:", error);
      });
  };

  const items = [
    {
      title: "Scan Document",
      img: "https://th.bing.com/th/id/OIP.yhoaZRcx0Xa_3sDl4VBapgHaE7?rs=1&pid=ImgDetMain",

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
                    <h1 className="text-white text-4xl font-black">
                      Protect your work with DokGuard
                    </h1>
                    <h2 className="text-white text-sm font-normal">
                      DokGuard is the leading document protection platform that
                      provides end-to-end document protection solutions for
                      businesses and individuals. It's time to secure your
                      documents with DokGuard.
                    </h2>
                  </div>
                  <div className="text-black">
                    <p>User ID: {userId}</p>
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

            {/* Display ideas fetched */}
            <h2 className="text-[#111518] text-[22px] font-bold px-4 pb-3 pt-5">
              Idete e juaja dhe idete publike te te tjerve:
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
                        Titulli i idese: {idea.title}
                      </span>
                      <br />
                      Ideator: {idea.creator}
                    </p>

                    <div className="flex gap-2">
                      <button
                        className="text-blue-500 hover:text-blue-700"
                        onClick={() => handleShowPdf(idea.id)}
                        aria-label="Show PDF"
                      >
                        <i className="fa fa-eye" aria-hidden="true"></i>{" "}
                        {/* Ikona për të parë PDF */}
                      </button>
                      <button
                        className="text-blue-500 hover:text-blue-700"
                        onClick={() => handleDownloadPdf(idea.id)}
                        aria-label="Download PDF"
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

      {/* Modal for displaying PDF */}
      {/* {isModalOpen && (
        <Modal onClose={closeModal}>
          <h2>PDF Document</h2>
          <iframe
            src={pdfUrl}
            title="PDF Preview"
            width="100%"
            height="600px"
          />
          <button onClick={closeModal}>Close</button>
        </Modal>
      )} */}
      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <center>
          <h5>Raporti i certifikimit te idese</h5>
        </center>
        <iframe src={pdfUrl} title="PDF Preview" width="100%" height="580px" />
        {/* <button onClick={closeModal}>Close</button> */}
      </Modal>
    </div>
  );
};

export default Home;
