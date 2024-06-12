// import Button from "../../Components/Button/button";
// import { useEffect, useState } from "react";
// import { Outlet, Link } from "react-router-dom";
// import Reveal from "../../Components/Animation/reveal";
// import useToggle from "../../Hooks/useToggle/toggle";
// import "./landingPage.css";
// // SVG images
// import credenceLogoBlackLarge from "../../assets/svgs/credenceLogoBlackLarge.svg";
// import credenceEstateManagerSvgImage from "../../assets/svgs/credenceEstateManager.svg";
// import credencePropertyOwnerSvgImage from "../../assets/svgs/credencePropertyOwner.svg";
// import credenceTenantResidentSvgImage from "../../assets/svgs/credenceTenantResident.svg";
// // SVG icons
// import credenceReliableSvgIcon from "../../assets/svgs/svgIcons/credenceReliableIcon.svg";
// import credenceInvestmentOffer from "../../assets/svgs/svgIcons/credenceInvesmentOfferIcon.svg";
// import credenceAvailableSvgIcon from "../../assets/svgs/svgIcons/credenceAvailableIcon.svg";
// import credenceExperienceSvgIcon from "../../assets/svgs/svgIcons/credenceExperienceIcon.svg";
// import credenceInstagramSvgIcon from "../../assets/svgs/svgIcons/credenceInstagramIcon.svg";
// import credenceDribbleSvgIcon from "../../assets/svgs/svgIcons/credenceDribbleIcon.svg";
// import credenceTwitterSvgIcon from "../../assets/svgs/svgIcons/credenceTwitterIcon.svg";
// import credenceYoutubeSvgIcon from "../../assets/svgs/svgIcons/credenceYoutubeIcon.svg";

// const LandingPage = () => {
//   const [open, setOpen] = useToggle();
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [text, setText] = useState("Estates");

//   useEffect(() => {
//     const words = [
//       "Plaza",
//       "mall",
//       "hostel",
//       "apartment",
//       "offices",
//       "gated community",
//       "Estates",
//     ];
//     const intervalId = setInterval(() => {
//       setText(words[currentIndex]);
//       setCurrentIndex((prevIndex) => (prevIndex + 1) % words.length);
//     }, 3000);

//     // Clear the interval when the component unmounts
//     return () => clearInterval(intervalId);
//   }, [currentIndex]);

//   return (
//     <>
//       {/* Navbar */}
//       <nav className="flex justify-between transition-all z-10 sticky top-0 bg-white items-baseline sm:px-5 px-[40px] py-[15px] border-b">
//         <img src={credenceLogoBlackLarge} alt="Credence Logo" />

//         {/* nav items */}
//         <div
//           className={`flex ${
//             open ? "sm:flex" : "sm:hidden"
//           } sm:shadow-lg justify-between w-[400px] sm:flex-col sm:items-center sm:text-center sm:py-12 sm:px-14 sm:rounded-bl-md sm:bg-white sm:border-l sm:border-b sm:fixed sm:top-[71px] sm:right-0 sm:w-[auto] gap-7 items-end`}
//         >
//           <Button text={"AboutUs"} />
//           <Button text={"Estates"} />
//           <Link to={"/login"}>
//             <Button text={"Login"} />
//           </Link>
//           <Link to={"/signup"}>
//             <Button text={"Create Account"} />
//           </Link>
//         </div>

//         {/* Toggle nav items button for mobile  */}
//         <label
//           className="menuButton sm:flex hidden absolute right-4"
//           htmlFor="navMenuCheckBox"
//         >
//           <input
//             type="checkbox"
//             id="navMenuCheckBox"
//             onChange={() => {
//               setOpen(!open);
//             }}
//           />
//           <span className="top"></span>
//           <span className="mid"></span>
//           <span className="bot"></span>
//         </label>
//       </nav>

//       <main className="w-[85vw] m-auto space-y-20">
//         {/* first section */}
//         <section className="flex items-center sm:text-center h-[calc(100vh-71px)]">
//           <Reveal>
//             <div className="space-y-16">
//               <div className="space-y-5 w-[85vw]">
//                 <p className="font-bold font-Abyssinica sm:text-[30px] text-[48px]">
//                   Ease of Payment for Residents
//                 </p>
//                 <h1
//                   className={`text-[#DB004F] sm:m-auto sm:text-[9vw] sm:text-5xl text-center w-max uppercase font-Abyssinica text-[8vw] font-bold transition ease-in duration-300`}
//                 >
//                   {text}
//                 </h1>

//                 <p className="text-[25px] sm:text-[20px] tracking-tighter font-medium">
//                   Unlocking a world of stress-free payments of property bills
//                 </p>
//               </div>

//               <div>
//                 <Link to={"/waitlist"} className="inline">
//                   <Button
//                     text={"Get Started"}
//                     className={"bg-[#000000] text-[#fff] py-3 w-[200px]"}
//                   />
//                 </Link>
//               </div>
//             </div>
//           </Reveal>
//         </section>

//         {/* second section */}
//         <section className="flex lg_940:flex-col m-auto lg_940:text-center justify-between items-center w-[80vw] space-y-5">
//           <Reveal>
//             <div className="font-Jakarta space-y-2">
//               <p className="text-[30px]">Dear</p>
//               <p className="sm:text-[9vw] w-auto font-bold text-[50px]">
//                 Estate Manager
//               </p>
//               <div className="leading-8 md:text-[16px] sm:text-[15px]">
//                 <p>
//                   Ever wondered how to track payment of estate dues and ensure
//                   speedy Payments
//                 </p>
//                 <p>Now you can achieve this easily from your dashboard</p>
//               </div>
//             </div>

//             <Link to={"/waitlist"}>
//               <Button
//                 text={"Get Started"}
//                 className={"bg-[#000000] text-[#fff] mt-4 py-3 w-[200px]"}
//               />
//             </Link>
//           </Reveal>

//           <Reveal>
//             <img
//               src={credenceEstateManagerSvgImage}
//               className="h-[40vw] lg_940:m-auto lg_940:h-[85vw]"
//               alt="Estate Manager Image"
//               loading="lazy"
//             />
//           </Reveal>
//         </section>

//         {/* third section */}
//         <section className="flex lg_940:flex-col-reverse lg_940:m-auto space-y-reverse space-y-5 lg_940:text-center justify-between items-center w-[80vw] m-auto">
//           <Reveal>
//             <img
//               src={credencePropertyOwnerSvgImage}
//               className="h-[40vw] lg_940:m-auto lg_940:h-[85vw]"
//               alt="Property manager Image"
//               loading="lazy"
//             />
//           </Reveal>

//           <Reveal>
//             <div className="font-Jakarta space-y-2">
//               <p className="text-[30px]">Dear</p>
//               <p className="sm:text-[9vw]  w-max font-bold text-[50px]">
//                 Property Manager
//               </p>
//               <div className="leading-8 md:text-[16px] lg_940:text-[15px]">
//                 <p>
//                   Ensuring tenants pay up for utility bills can be daunting and
//                   difficult.
//                 </p>
//                 <p>Now you can achieve this easily from your dashboard</p>
//               </div>

//               <Link to={"/waitlist"}>
//                 <Button
//                   text={"Get Started"}
//                   className={"bg-[#000000] text-[#fff] mt-4 py-3 w-[200px]"}
//                 />
//               </Link>
//             </div>
//           </Reveal>
//         </section>

//         {/* Fourth section */}
//         <section className="flex flex-col space-y-6 items-center">
//           <Reveal>
//             <div className="font-Jakarta space-y-2 text-center">
//               <p className="text-[30px]">Dear</p>
//               <p className="sm:text-[9vw] w-max m-auto sm935_and_md673:text-[6vw] font-bold text-[50px]">
//                 Tenants & Residents
//               </p>
//               <div className="leading-8 md:text-[16px] sm:text-[15px]">
//                 <p>
//                   Paying bills for you home, office and business location can be
//                   hard to track
//                 </p>
//                 <p>Now you can manage this on your dashboard</p>
//               </div>

//               <div>
//                 <Link to={"/waitlist"}>
//                   <Button
//                     text={"Get Started"}
//                     className={"bg-[#000000] text-[#fff] py-3 w-[200px]"}
//                   />
//                 </Link>
//               </div>
//             </div>
//           </Reveal>

//           <Reveal>
//             <img
//               className="w-[800px]"
//               src={credenceTenantResidentSvgImage}
//               alt="Estate Manager Image"
//               loading="lazy"
//             />
//           </Reveal>
//         </section>

//         {/* Fifth section */}
//         <section className="space-y-7 w-[85vw] m-auto">
//           <p className="text-[40px] sm:text-left sm:text-[30px] font-Aclonica">
//             Why Choose <span className="text-[#DB004F]">Us</span>
//           </p>

//           <section className="flex items-center gap-[50px] sm:text-[9vw] sm:block sm825:space-y-4">
//             {/* fifth section first layer */}
//             <div className="sm:block justify-between space-y-5 m-0 sm:space-y-4 items-center">
//               <div className="flex gap-x-[25px] items-center">
//                 <img
//                   className="max-w-[50px] sm:max-w-[45px]"
//                   src={credenceReliableSvgIcon}
//                   alt="credence"
//                 />

//                 <div>
//                   <p className="text-[24px] sm500:text-[4.5vw] sm:text-[20px] font-bold">
//                     We are Reliable
//                   </p>
//                   <p className="text-[16px] sm500:text-[15px] leading-7">
//                     Property owners can be rest assured their money will be in
//                     their preferred account as at when due.
//                   </p>
//                 </div>
//               </div>

//               <div className="flex  gap-x-[25px] items-center">
//                 <img
//                   className="max-w-[50px] sm:max-w-[45px]"
//                   src={credenceInvestmentOffer}
//                   alt="credence"
//                 />

//                 <div>
//                   <p className="text-[24px] sm500:text-[4.5vw] sm:text-[20px] font-bold">
//                     We create trust
//                   </p>
//                   <p className="text-[16px]  sm500:text-[15px] leading-7">
//                     Our wallet system ensure we are able to bring trust in the
//                     industry, for both artisans, construction workers, property
//                     owners and tenants.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* fifth section second layer */}
//             <div className="space-y-4">
//               <div className="flex  gap-x-[25px] m-0 justify-center items-center">
//                 <div>
//                   <img
//                     className="max-w-[50px] sm:max-w-[45px]"
//                     src={credenceExperienceSvgIcon}
//                     alt="credence"
//                   />
//                 </div>

//                 <div>
//                   <p className="text-[24px] sm500:text-[4.5vw] sm:text-[20px] font-bold">
//                     Experience in this industry
//                   </p>
//                   <p className="text-[16px] sm500:text-[15px] leading-7">
//                     We pride ourselves with decades of experience within the
//                     Real Estate industry, this have been critically coined to
//                     provide best in-line solutions to suit your needs.
//                   </p>
//                 </div>
//               </div>

//               <div className="flex gap-x-[25px] items-center">
//                 <div>
//                   <img
//                     className="sm:max-w-[45px] max-w-[50px]"
//                     src={credenceAvailableSvgIcon}
//                     alt="credence"
//                   />
//                 </div>

//                 <div>
//                   <p className="text-[24px] sm500:text-[4.5vw] sm:text-[20px] font-bold">
//                     Available 24/7
//                   </p>
//                   <p className="text-[16px] sm500:text-[15px] leading-7">
//                     We provide round the clock assistance to our customers to
//                     ensure a secure and convenient service for all.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </section>
//         </section>
//       </main>

//       {/* Navbar */}
//       <footer className="flex justify-between bg-black text-white mt-10 items-center sm:px-5  py-[20px]">
//         <div className="w-[85%] m-auto flex gap-4 sm:flex-col-reverse sm:text-center justify-between">
//           <p className="text-[15px]">
//             © 2024 Credence Pay. All rights reserved
//           </p>

//           <div className="flex w-[200px] justify-between sm:m-auto items-center">
//             <img
//               src={credenceInstagramSvgIcon}
//               className="cursor-pointer"
//               alt="instagram icon"
//             />
//             <img
//               src={credenceDribbleSvgIcon}
//               className="cursor-pointer"
//               alt="Dribble icon"
//             />
//             <img
//               src={credenceTwitterSvgIcon}
//               className="cursor-pointer"
//               alt="Twitter icon"
//             />
//             <img
//               src={credenceYoutubeSvgIcon}
//               className="cursor-pointer"
//               alt="Youtube icon"
//             />
//           </div>
//         </div>
//       </footer>
//       <Outlet />
//     </>
//   );
// };

// export default LandingPage;

import Button from "../../Components/Button/button";
import { useEffect, useState } from "react";
import { Outlet, Link } from "react-router-dom";
import Reveal from "../../Components/Animation/reveal";
import useToggle from "../../Hooks/useToggle/toggle";
import "./landingPage.css";
// SVG images
import credenceLogoBlackLarge from "../../assets/svgs/credenceLogoBlackLarge.svg";
import credenceEstateManagerSvgImage from "../../assets/svgs/credenceEstateManager.svg";
import credencePropertyOwnerSvgImage from "../../assets/svgs/credencePropertyOwner.svg";
import credenceTenantResidentSvgImage from "../../assets/svgs/credenceTenantResident.svg";
// SVG icons
import credenceReliableSvgIcon from "../../assets/svgs/svgIcons/credenceReliableIcon.svg";
import credenceInvestmentOffer from "../../assets/svgs/svgIcons/credenceInvesmentOfferIcon.svg";
import credenceAvailableSvgIcon from "../../assets/svgs/svgIcons/credenceAvailableIcon.svg";
import credenceExperienceSvgIcon from "../../assets/svgs/svgIcons/credenceExperienceIcon.svg";
import credenceInstagramSvgIcon from "../../assets/svgs/svgIcons/credenceInstagramIcon.svg";
import credenceDribbleSvgIcon from "../../assets/svgs/svgIcons/credenceDribbleIcon.svg";
import credenceTwitterSvgIcon from "../../assets/svgs/svgIcons/credenceTwitterIcon.svg";
import credenceYoutubeSvgIcon from "../../assets/svgs/svgIcons/credenceYoutubeIcon.svg";

const LandingPage = () => {
  const [open, setOpen] = useToggle();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [text, setText] = useState("Estates");

  useEffect(() => {
    const words = [
      "Plaza",
      "mall",
      "hostel",
      "apartment",
      "offices",
      "gated community",
      "Estates",
    ];
    const intervalId = setInterval(() => {
      setText(words[currentIndex]);
      setCurrentIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 3000);

    // Clear the interval when the component unmounts
    return () => clearInterval(intervalId);
  }, [currentIndex]);

  return (
    <div>
      {/* Navbar */}
      <nav className="flex justify-between transition-all z-10 sticky top-0 bg-white items-center sm:px-5 px-[40px] py-[15px] border-b">
        <img src={credenceLogoBlackLarge} alt="credence Logo" />

        <div
          className={`flex ${
            open ? "sm:flex" : "sm:hidden"
          } sm:shadow-lg justify-between sm:flex-col sm:items-center sm:text-center sm:py-12 sm:px-14 sm:rounded-bl-md sm:bg-white sm:border-l sm:border-b sm:fixed sm:top-[71px] sm:right-0 sm:w-[auto]  w-[400px] gap-7 items-end`}
        >
          <Button text={"AboutUs"} />
          <Button text={"Estates"} />
          <Link to={"/login"}>
            <Button text={"Login"} />
          </Link>
          <Link to={"/signup"}>
            <Button text={"Create Account"} />
          </Link>
        </div>

        <label className="menuButton sm:flex hidden" htmlFor="navMenuCheckBox">
          <input
            type="checkbox"
            id="navMenuCheckBox"
            onChange={() => {
              setOpen(!open);
            }}
          />
          <span className="top"></span>
          <span className="mid"></span>
          <span className="bot"></span>
        </label>
      </nav>

      {/* first section */}
      <section className="text-black flex justify-evenly flex-col items-start m-auto w-[80vw] sm:w-[100%] sm:items-center sm:flex-col sm:text-center h-[calc(100vh-71px)]">
        <div className="space-y-6 sm:w-[100%]">
          <Reveal>
            <p className="font-bold font-Abyssinica text-[48px] sm:w-[350] sm:m-auto sm:text-[6vw]">
              Ease of Payment for Residents
            </p>
          </Reveal>
          <Reveal>
            <h1
              className={`text-[#DB004F] w-max sm500:text-[14vw] sm:m-auto sm:w-full sm:break-words uppercase font-Abyssinica text-[8vw] sm:text-[10vw] sm320:text-[45px] font-bold transition ease-in duration-300`}
            >
              {text}
            </h1>
          </Reveal>
          <Reveal>
            <p className="text-[25px] sm:px-4 sm:text-[19px] tracking-tight  m-auto font-medium">
              Unlocking a world of stress-free payments of property bills
            </p>
          </Reveal>
        </div>

        <Reveal>
          <Link to={"/waitlist"} className="inline">
            <Button
              text={"Get Started"}
              className={"bg-[#000000] text-[#fff] py-[16px] h-[64] w-[208px]"}
            />
          </Link>
        </Reveal>
      </section>

      <main className="space-y-20 w-[80vw] mb-20 m-auto">
        {/* second section */}
        <section className="sm:text-center mt-10 sm:block space-y-7 flex justify-around items-center m-auto">
          <div className="w-[50vw] space-y-2 sm:w-[100%]">
            <Reveal>
              <div className="font-Jakarta">
                <p className="text-[32px]">Dear</p>
                <p className="sm:text-[9vw] w-auto sm935_and_md673:text-[6vw] font-bold text-[54px]">
                  Estate Manager
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="leading-8 font-Jakarta md:text-[16px] sm:text-[15px]">
                <p>
                  Ever wondered how to track payment of estate dues and ensure
                  speedy Payments
                </p>
                <p>Now you can achieve this easily from your dashboard</p>
              </div>

              <Link to={"/waitlist"}>
                <Button
                  text={"Get Started"}
                  className={
                    "bg-[#000000] text-[#fff] mt-4 py-[16px] h-[64] w-[208px]"
                  }
                />
              </Link>
            </Reveal>
          </div>

          <Reveal>
            <img
              src={credenceEstateManagerSvgImage}
              className="h-[40vw] sm:m-auto sm:h-[100vw]"
              alt="Estate Manager Image"
            />
          </Reveal>
        </section>

        {/* third section */}
        <section className="sm935_and_md673:gap-7 sm:text-center sm:block space-y-7 flex flex-row-reverse justify-around items-center sm935_and_md673:items-end m-auto">
          <div className="w-[50vw] space-y-2 pl-8 sm:pl-0 sm:w-[100%]">
            <Reveal>
              <div className="font-Jakarta">
                <p className="text-[32px]">Dear</p>
                <p className="sm:text-[9vw] sm935_and_md673:text-[6vw] w-auto font-bold text-[54px]">
                  Property Manager
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="leading-8 font-Jakarta md:text-[16px] sm:text-[15px]">
                <p>
                  Ensuring tenants pay up for utility bills can be daunting and
                  difficult.
                </p>
                <p>Now you can achieve this easily from your dashboard</p>
              </div>

              <Link to={"/waitlist"}>
                <Button
                  text={"Get Started"}
                  className={
                    "bg-[#000000] text-[#fff] mt-4 py-[16px] h-[64] w-[208px]"
                  }
                />
              </Link>
            </Reveal>
          </div>

          <Reveal>
            <img
              src={credencePropertyOwnerSvgImage}
              className="h-[40vw] sm:m-auto sm:h-[100vw]"
              alt="Property manager Image"
            />
          </Reveal>
        </section>

        {/* Fourth section */}
        <section className="flex flex-col space-y-7 items-center justify-center m-auto ">
          <div className="text-center space-y-2">
            <Reveal>
              <div className="font-Jakarta">
                <p className="text-[32px]">Dear</p>
                <p className="sm:text-[9vw] w-max m-auto sm935_and_md673:text-[6vw] font-bold text-[54px]">
                  Tenants & Residents
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="leading-8 font-Jakarta md:text-[16px] sm:text-[15px]">
                <p>
                  Paying bills for you home, office and business location can be
                  hard to track
                </p>
                <p>Now you can manage this on your dashboard</p>
              </div>

              <Link to={"/waitlist"}>
                <Button
                  text={"Get Started"}
                  className={
                    "bg-[#000000] text-[#fff] mt-4 py-[16px] h-[64] w-[208px]"
                  }
                />
              </Link>
            </Reveal>
          </div>

          <Reveal>
            <img
              className="w-[850px]"
              src={credenceTenantResidentSvgImage}
              alt="Estate Manager Image"
            />
          </Reveal>
        </section>
      </main>

      {/* Fifth section */}
      <section className="space-y-7 w-[85vw] m-auto">
        <p className="text-[40px] sm:text-left sm:text-[30px] font-Aclonica">
          Why Choose <span className="text-[#DB004F]">Us</span>
        </p>

        <section className="flex items-center gap-[50px] sm:text-[9vw] sm825:block sm825:space-y-4">
          {/* fifth section first layer */}
          <div className="sm:block justify-between space-y-5 m-0 sm:space-y-4 items-center">
            <div className="flex gap-x-[25px] items-center">
              <img
                className="max-w-[50px] sm:max-w-[45px]"
                src={credenceReliableSvgIcon}
                alt="credence"
              />

              <div>
                <p className="text-[24px] sm500:text-[4.5vw] sm:text-[20px] font-bold">
                  We are Reliable
                </p>
                <p className="text-[16px] sm500:text-[15px] leading-7">
                  Property owners can be rest assured their money will be in
                  their preferred account as at when due.
                </p>
              </div>
            </div>

            <div className="flex  gap-x-[25px] items-center">
              <img
                className="max-w-[50px] sm:max-w-[45px]"
                src={credenceInvestmentOffer}
                alt="credence"
              />

              <div>
                <p className="text-[24px] sm500:text-[4.5vw] sm:text-[20px] font-bold">
                  We create trust
                </p>
                <p className="text-[16px]  sm500:text-[15px] leading-7">
                  Our wallet system ensure we are able to bring trust in the
                  industry, for both artisans, construction workers, property
                  owners and tenants.
                </p>
              </div>
            </div>
          </div>

          {/* fifth section second layer */}
          <div className="space-y-4">
            <div className="flex  gap-x-[25px] m-0 justify-center items-center">
              <div>
                <img
                  className="max-w-[50px] sm:max-w-[45px]"
                  src={credenceExperienceSvgIcon}
                  alt="credence"
                />
              </div>

              <div>
                <p className="text-[24px] sm500:text-[4.5vw] sm:text-[20px] font-bold">
                  Experience in this industry
                </p>
                <p className="text-[16px] sm500:text-[15px] leading-7">
                  We pride ourselves with decades of experience within the Real
                  Estate industry, this have been critically coined to provide
                  best in-line solutions to suit your needs.
                </p>
              </div>
            </div>

            <div className="flex gap-x-[25px] items-center">
              <div>
                <img
                  className="sm:max-w-[45px] max-w-[50px]"
                  src={credenceAvailableSvgIcon}
                  alt="credence"
                />
              </div>

              <div>
                <p className="text-[24px] sm500:text-[4.5vw] sm:text-[20px] font-bold">
                  Available 24/7
                </p>
                <p className="text-[16px] sm500:text-[15px] leading-7">
                  We provide round the clock assistance to our customers to
                  ensure a secure and convenient service for all.
                </p>
              </div>
            </div>
          </div>
        </section>
      </section>

      {/* Navbar */}
      <footer className="flex justify-between bg-black text-white mt-10 items-center sm:px-5  py-[20px]">
        <div className="w-[85%] m-auto flex gap-4 sm:flex-col-reverse sm:text-center justify-between">
          <p className="text-[15px]">
            © 2024 Credence Pay. All rights reserved
          </p>

          <div className="flex w-[200px] justify-between sm:m-auto items-center">
            <img
              src={credenceInstagramSvgIcon}
              className="cursor-pointer"
              alt="instagram icon"
            />
            <img
              src={credenceDribbleSvgIcon}
              className="cursor-pointer"
              alt="Dribble icon"
            />
            <img
              src={credenceTwitterSvgIcon}
              className="cursor-pointer"
              alt="Twitter icon"
            />
            <img
              src={credenceYoutubeSvgIcon}
              className="cursor-pointer"
              alt="Youtube icon"
            />
          </div>
        </div>
      </footer>
      <Outlet />
    </div>
  );
};

export default LandingPage;
