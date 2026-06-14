import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { db } from "../firebase";
import { ref, set } from "firebase/database";

const svgPaths = {
  p1b067400: "M51.8081 45.5514C48.9153 49.7797 44.7455 52.9714 39.9085 54.6596C35.0715 56.3477 29.8213 56.4438 24.9258 54.9337C20.0303 53.4236 15.7465 50.3866 12.701 46.267C9.6555 42.1474 8.00819 37.1613 8.00003 32.0382C7.99187 26.9151 9.62329 21.9238 12.6556 17.7945C15.688 13.6652 19.9621 10.6146 24.8528 9.08893C29.7434 7.56326 34.994 7.64261 39.8363 9.31537C44.6786 10.9881 48.8586 14.1665 51.7648 18.3856L32 32L51.8081 45.5514Z",
  p1f1cac00: "M16 2L26.3923 11H5.6077L16 2Z",
  p2eb18bc0: "M12.1962 20.0289C12.6507 17.7682 13.8725 15.7341 15.6548 14.2709C17.437 12.8078 19.6702 12.0055 21.9761 12C24.282 11.9945 26.519 12.7861 28.3082 14.2407C30.0974 15.6953 31.329 17.7236 31.7943 19.9821L22 22L12.1962 20.0289Z",
  p2f14b800: "M230 130.5C268.358 130.5 299.5 163.381 299.5 204C299.5 244.619 268.358 277.5 230 277.5C191.642 277.5 160.5 244.619 160.5 204C160.5 163.381 191.642 130.5 230 130.5Z",
  p378e8700: "M18.0785 21.2116C18.2603 20.3073 18.749 19.4936 19.4619 18.9084C20.1748 18.3231 21.0681 18.0022 21.9904 18C22.9128 17.9978 23.8076 18.3144 24.5233 18.8963C25.239 19.4781 25.7316 20.2894 25.9177 21.1928L22 22L18.0785 21.2116Z",
  p3d972700: "M15.1373 20.6202C15.4555 19.0378 16.3108 17.6139 17.5584 16.5897C18.8059 15.5655 20.3691 15.0039 21.9833 15C23.5974 14.9962 25.1633 15.5503 26.4157 16.5685C27.6682 17.5867 28.5303 19.0065 28.856 20.5875L22 22L15.1373 20.6202Z",
  p35176c00: "M110 10.5C148.358 10.5 179.5 43.3805 179.5 84C179.5 124.619 148.358 157.5 110 157.5C71.642 157.5 40.5 124.619 40.5 84C40.5 43.3805 71.642 10.5 110 10.5Z"
};

function SignalIcons() {
  return (
    <div className="absolute h-[20px] left-[286px] top-[14px] w-[80px]" data-name="Signal Icons">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 80 20">
        <g id="Signal Icons">
          <rect fill="var(--fill-0, white)" fillOpacity="0.5" height="4" id="Rectangle" rx="1" width="3" y="16" />
          <rect fill="var(--fill-0, white)" fillOpacity="0.5" height="8" id="Rectangle_2" rx="1" width="3" x="3" y="12" />
          <rect fill="var(--fill-0, white)" height="12" id="Rectangle_3" rx="1" width="3" x="6" y="8" />
          <rect fill="var(--fill-0, white)" height="16" id="Rectangle_4" rx="1" width="3" x="9" y="4" />
          <circle cx="21.5" cy="15.5" fill="var(--fill-0, white)" id="Ellipse" r="1.5" />
          <rect height="10.5" id="Rectangle_5" rx="2.25" stroke="var(--stroke-0, white)" strokeOpacity="0.6" strokeWidth="1.5" width="20.5" x="48.75" y="4.75" />
          <rect fill="var(--fill-0, white)" height="8" id="Rectangle_6" rx="1.5" width="16" x="51" y="6" />
          <rect fill="var(--fill-0, white)" fillOpacity="0.6" height="6" id="Rectangle_7" rx="1" width="2" x="71" y="7" />
        </g>
      </svg>
    </div>
  );
}

function StatusBar() {
  const [time, setTime] = useState("9:41");
  
  React.useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(`${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute h-[44px] left-0 overflow-clip top-0 w-full" data-name="Status Bar">
      <p className="[word-break:break-word] absolute font-['Inter',sans-serif] font-semibold leading-[normal] left-[24px] not-italic text-[15px] text-white top-[14px] whitespace-nowrap">{time}</p>
      <SignalIcons />
    </div>
  );
}

function MenuButton() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.12)] border-solid left-[24px] overflow-clip rounded-[12px] size-[40px] top-[10px] cursor-pointer hover:bg-[rgba(255,255,255,0.1)] transition-colors" data-name="Menu Button">
      <div className="absolute bg-white h-[2px] left-[9px] rounded-[1px] top-[7px] w-[20px]" data-name="Rectangle" />
      <div className="absolute bg-white h-[2px] left-[9px] rounded-[1px] top-[13px] w-[20px]" data-name="Rectangle" />
      <div className="absolute bg-white h-[2px] left-[9px] rounded-[1px] top-[19px] w-[12px]" data-name="Rectangle" />
    </div>
  );
}

function TitleGroup() {
  return (
    <div className="[word-break:break-word] absolute h-[52px] leading-[normal] left-[95px] not-italic overflow-clip text-center top-[4px] w-[200px]" data-name="Title Group">
      <p className="-translate-x-1/2 absolute font-['Inter',sans-serif] font-bold left-[100px] text-[28px] text-white top-0 w-[200px]">Smart Home</p>
      <p className="-translate-x-1/2 absolute font-['Inter',sans-serif] font-normal h-[18px] left-[100px] opacity-70 text-[#a0a8b5] text-[14px] top-[36px] w-[200px]">Living Room</p>
    </div>
  );
}

function Notification({ isOn }: { isOn: boolean }) {
  return (
    <div className="absolute left-[326px] size-[40px] top-[10px] cursor-pointer hover:opacity-80 transition-opacity" data-name="Notification">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="Notification">
          <rect fill="var(--fill-0, white)" fillOpacity="0.06" height="40" rx="12" width="40" />
          <rect height="39" rx="11.5" stroke="var(--stroke-0, white)" strokeOpacity="0.12" width="39" x="0.5" y="0.5" />
          <circle cx="20" cy="17" fill="var(--fill-0, white)" id="Ellipse" r="9" />
          <motion.circle 
            animate={{ fill: isOn ? "#00E5FF" : "#7B61FF" }}
            transition={{ duration: 0.3 }}
            cx="26" cy="12" id="Ellipse_2" r="4" 
          />
        </g>
      </svg>
    </div>
  );
}

function Header({ isOn }: { isOn: boolean }) {
  return (
    <div className="absolute h-[60px] left-0 overflow-clip top-[60px] w-full" data-name="Header">
      <MenuButton />
      <TitleGroup />
      <Notification isOn={isOn} />
    </div>
  );
}

function RoomTag({ isOn }: { isOn: boolean }) {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.12)] border-solid h-[36px] left-[130px] overflow-clip rounded-[18px] top-[154px] w-[130px]" data-name="Room Tag">
      <div className="absolute left-[13px] size-[8px] top-[13px]" data-name="Ellipse">
        <div className="absolute inset-[-100%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
            <g filter={isOn ? "url(#filter0_d_1_228)" : undefined} id="Ellipse">
              <motion.circle 
                animate={{ fill: isOn ? "#00E5FF" : "#A0A8B5" }}
                transition={{ duration: 0.3 }}
                cx="12" cy="12" r="4" 
              />
            </g>
            {isOn && (
              <defs>
                <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="24" id="filter0_d_1_228" width="24" x="0" y="0">
                  <feFlood floodOpacity="0" result="BackgroundImageFix" />
                  <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                  <feMorphology in="SourceAlpha" operator="dilate" radius="2" result="effect1_dropShadow_1_228" />
                  <feOffset />
                  <feGaussianBlur stdDeviation="3" />
                  <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0.898039 0 0 0 0 1 0 0 0 0.6 0" />
                  <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_228" />
                  <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_228" mode="normal" result="shape" />
                </filter>
              </defs>
            )}
          </svg>
        </div>
      </div>
      <motion.p 
        animate={{ color: isOn ? "#00e5ff" : "#a0a8b5" }}
        transition={{ duration: 0.3 }}
        className="[word-break:break-word] absolute font-['Inter',sans-serif] font-medium leading-[normal] left-[27px] not-italic text-[13px] top-[8px] whitespace-nowrap"
      >
        {isOn ? "Active Now" : "Standby"}
      </motion.p>
    </div>
  );
}

function BulbIllustrationOn() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      className="absolute left-[85px] size-[220px] top-[202px]" data-name="Bulb Illustration"
    >
      <div className="absolute inset-[-54.55%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 460 460">
          <g id="Bulb Illustration">
            <g filter="url(#filter0_f_1_203)" id="Ellipse">
              <circle cx="230" cy="230" fill="var(--fill-0, #FFE66D)" fillOpacity="0.08" r="170" />
            </g>
            <g filter="url(#filter1_f_1_203)" id="Ellipse_2">
              <circle cx="230" cy="230" fill="var(--fill-0, #FFE66D)" fillOpacity="0.12" r="120" />
            </g>
            <rect fill="url(#paint0_linear_1_203)" height="30" id="Bulb Base" rx="4" width="60" x="200" y="290" />
            <rect fill="url(#paint1_linear_1_203)" height="24" id="Bulb Neck" rx="2" width="44" x="208" y="268" />
            <rect fill="var(--fill-0, white)" fillOpacity="0.08" height="1" id="Rectangle" width="44" x="208" y="275" />
            <rect fill="var(--fill-0, white)" fillOpacity="0.08" height="1" id="Rectangle_2" width="44" x="208" y="283" />
            <rect fill="var(--fill-0, white)" fillOpacity="0.08" height="1" id="Rectangle_3" width="44" x="208" y="291" />
            <g filter="url(#filter2_dd_1_203)" id="Bulb Globe">
              <ellipse cx="230" cy="204" fill="url(#paint2_radial_1_203)" rx="70" ry="74" />
              <path d={svgPaths.p2f14b800} stroke="var(--stroke-0, white)" strokeOpacity="0.3" />
            </g>
            <g filter="url(#filter3_d_1_203)" id="Rectangle_4">
              <rect fill="var(--fill-0, #FFE08A)" height="40" rx="1" width="2" x="224" y="180" />
            </g>
            <g filter="url(#filter4_d_1_203)" id="Rectangle_5">
              <rect fill="var(--fill-0, #FFE08A)" height="40" rx="1" width="2" x="234" y="180" />
            </g>
            <rect fill="var(--fill-0, #FFE08A)" height="2" id="Rectangle_6" rx="1" width="14" x="224" y="180" />
            <rect fill="var(--fill-0, #FFE08A)" height="2" id="Rectangle_7" rx="1" width="14" x="224" y="218" />
            <g filter="url(#filter5_f_1_203)" id="Ellipse_3">
              <ellipse cx="192" cy="157" fill="var(--fill-0, white)" fillOpacity="0.35" rx="20" ry="15" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="460" id="filter0_f_1_203" width="460" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_1_203" stdDeviation="30" />
            </filter>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="320" id="filter1_f_1_203" width="320" x="70" y="70">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_1_203" stdDeviation="20" />
            </filter>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="348" id="filter2_dd_1_203" width="340" x="60" y="50">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feMorphology in="SourceAlpha" operator="dilate" radius="10" result="effect1_dropShadow_1_203" />
              <feOffset />
              <feGaussianBlur stdDeviation="20" />
              <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 0.901961 0 0 0 0 0.427451 0 0 0 0.5 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_203" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feMorphology in="SourceAlpha" operator="dilate" radius="20" result="effect2_dropShadow_1_203" />
              <feOffset dy="20" />
              <feGaussianBlur stdDeviation="40" />
              <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 0.901961 0 0 0 0 0.427451 0 0 0 0.3 0" />
              <feBlend in2="effect1_dropShadow_1_203" mode="normal" result="effect2_dropShadow_1_203" />
              <feBlend in="SourceGraphic" in2="effect2_dropShadow_1_203" mode="normal" result="shape" />
            </filter>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="54" id="filter3_d_1_203" width="16" x="217" y="173">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feMorphology in="SourceAlpha" operator="dilate" radius="1" result="effect1_dropShadow_1_203" />
              <feOffset />
              <feGaussianBlur stdDeviation="3" />
              <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 0.878431 0 0 0 0 0.4 0 0 0 0.8 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_203" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_203" mode="normal" result="shape" />
            </filter>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="54" id="filter4_d_1_203" width="16" x="227" y="173">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feMorphology in="SourceAlpha" operator="dilate" radius="1" result="effect1_dropShadow_1_203" />
              <feOffset />
              <feGaussianBlur stdDeviation="3" />
              <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 0.878431 0 0 0 0 0.4 0 0 0 0.8 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_203" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_203" mode="normal" result="shape" />
            </filter>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="46" id="filter5_f_1_203" width="56" x="164" y="134">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_1_203" stdDeviation="4" />
            </filter>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_203" x1="230" x2="230" y1="290" y2="320">
              <stop stopColor="#2A2F3A" />
              <stop offset="1" stopColor="#1A1E26" />
            </linearGradient>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_203" x1="230" x2="230" y1="268" y2="292">
              <stop stopColor="#22272F" />
              <stop offset="1" stopColor="#161A21" />
            </linearGradient>
            <radialGradient cx="0" cy="0" gradientTransform="translate(216 189.2) scale(140 148)" gradientUnits="userSpaceOnUse" id="paint2_radial_1_203" r="1">
              <stop stopColor="#FFFDE7" />
              <stop offset="0.4" stopColor="#FFE66D" stopOpacity="0.95" />
              <stop offset="0.8" stopColor="#E6B840" stopOpacity="0.8" />
              <stop offset="1" stopColor="#7A5C20" stopOpacity="0.6" />
            </radialGradient>
          </defs>
        </svg>
      </div>
    </motion.div>
  );
}

function BulbIllustrationOff() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      className="absolute left-[85px] size-[220px] top-[202px]" data-name="Bulb Illustration"
    >
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 220 220">
        <g id="Bulb Illustration">
          <rect fill="url(#paint0_linear_1_256)" height="30" id="Bulb Base" rx="4" width="60" x="80" y="170" />
          <rect fill="url(#paint1_linear_1_256)" height="24" id="Bulb Neck" rx="2" width="44" x="88" y="148" />
          <rect fill="var(--fill-0, white)" fillOpacity="0.08" height="1" id="Rectangle" width="44" x="88" y="155" />
          <rect fill="var(--fill-0, white)" fillOpacity="0.08" height="1" id="Rectangle_2" width="44" x="88" y="163" />
          <rect fill="var(--fill-0, white)" fillOpacity="0.08" height="1" id="Rectangle_3" width="44" x="88" y="171" />
          <g id="Bulb Globe">
            <ellipse cx="110" cy="84" fill="url(#paint2_radial_1_256)" rx="70" ry="74" />
            <path d={svgPaths.p35176c00} stroke="var(--stroke-0, white)" strokeOpacity="0.1" />
          </g>
          <rect fill="var(--fill-0, #444950)" fillOpacity="0.4" height="40" id="Rectangle_4" rx="1" width="2" x="104" y="60" />
          <rect fill="var(--fill-0, #444950)" fillOpacity="0.4" height="40" id="Rectangle_5" rx="1" width="2" x="114" y="60" />
          <rect fill="var(--fill-0, #444950)" fillOpacity="0.4" height="2" id="Rectangle_6" rx="1" width="14" x="104" y="60" />
          <rect fill="var(--fill-0, #444950)" fillOpacity="0.4" height="2" id="Rectangle_7" rx="1" width="14" x="104" y="98" />
          <g filter="url(#filter0_f_1_256)" id="Ellipse">
            <ellipse cx="72" cy="37" fill="var(--fill-0, white)" fillOpacity="0.06" rx="20" ry="15" />
          </g>
        </g>
        <defs>
          <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="46" id="filter0_f_1_256" width="56" x="44" y="14">
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
            <feGaussianBlur result="effect1_foregroundBlur_1_256" stdDeviation="4" />
          </filter>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_256" x1="110" x2="110" y1="170" y2="200">
            <stop stopColor="#2A2F3A" />
            <stop offset="1" stopColor="#1A1E26" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_256" x1="110" x2="110" y1="148" y2="172">
            <stop stopColor="#22272F" />
            <stop offset="1" stopColor="#161A21" />
          </linearGradient>
          <radialGradient cx="0" cy="0" gradientTransform="translate(96 69.2) scale(140 148)" gradientUnits="userSpaceOnUse" id="paint2_radial_1_256" r="1">
            <stop stopColor="#3A3F4B" />
            <stop offset="0.5" stopColor="#252930" />
            <stop offset="1" stopColor="#1A1D22" />
          </radialGradient>
        </defs>
      </svg>
    </motion.div>
  );
}

function StatusText({ isOn, text }: { isOn: boolean, text: string }) {
  return (
    <div className="-translate-x-1/2 absolute h-[56px] left-1/2 overflow-clip top-[434px] w-full" data-name="Status Text">
      <div className="absolute bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid h-[40px] left-[115px] overflow-clip rounded-[20px] top-[8px] w-[160px]" data-name="Light Badge">
        <div className="absolute left-[17px] size-[10px] top-[14px]" data-name="Ellipse">
          <div className="absolute inset-[-70%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <g filter={isOn ? "url(#filter0_d_1_201)" : undefined} id="Ellipse">
                <motion.circle 
                  animate={{ fill: isOn ? "#FFE66D" : "#A0A8B5" }}
                  transition={{ duration: 0.3 }}
                  cx="12" cy="12" r="5" 
                />
              </g>
              {isOn && (
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="24" id="filter0_d_1_201" width="24" x="0" y="0">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                    <feMorphology in="SourceAlpha" operator="dilate" radius="1" result="effect1_dropShadow_1_201" />
                    <feOffset />
                    <feGaussianBlur stdDeviation="3" />
                    <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 0.901961 0 0 0 0 0.427451 0 0 0 0.7 0" />
                    <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_201" />
                    <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_201" mode="normal" result="shape" />
                  </filter>
                </defs>
              )}
            </svg>
          </div>
        </div>
        <p className="[word-break:break-word] absolute w-full pl-[24px] text-center font-['Inter',sans-serif] font-semibold leading-[normal] left-0 not-italic text-[15px] text-white top-[calc(50%-9px)] whitespace-nowrap">
          {text}
        </p>
      </div>
    </div>
  );
}

function PowerIcon() {
  return (
    <div className="absolute left-[78px] size-[64px] top-[78px]" data-name="Power Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 64 64">
        <g id="Power Icon">
          <g id="Ellipse">
            <mask fill="white" id="path-1-inside-1_1_197">
              <path d={svgPaths.p1b067400} />
            </mask>
            <path d={svgPaths.p1b067400} mask="url(#path-1-inside-1_1_197)" stroke="var(--stroke-0, white)" strokeWidth="7" />
          </g>
          <rect fill="var(--fill-0, white)" height="20" id="Rectangle" rx="1.75" width="3.5" x="30" y="4" />
        </g>
      </svg>
    </div>
  );
}

function PowerButton({ isOn, onToggle }: { isOn: boolean, onToggle: () => void }) {
  return (
    <div 
      className="absolute left-[85px] size-[220px] top-[482px] cursor-pointer group" 
      onClick={onToggle}
      data-name="Toggle Button Container"
    >
      <div 
        className="absolute left-[20px] size-[180px] top-[20px] transition-transform duration-300 group-active:scale-95" 
        data-name="Toggle Button"
      >
        <AnimatePresence>
          {isOn ? (
            <motion.div 
              key="on"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-[-33.33%_-44.44%_-55.56%_-44.44%]"
            >
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 340 340">
                <g filter="url(#filter0_ddi_1_230)" id="Toggle Button">
                  <circle cx="170" cy="150" fill="url(#paint0_radial_1_230)" r="90" />
                  <circle cx="170" cy="150" r="89" stroke="var(--stroke-0, #00E5FF)" strokeOpacity="0.5" strokeWidth="2" />
                </g>
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="340" id="filter0_ddi_1_230" width="340" x="0" y="0">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                    <feMorphology in="SourceAlpha" operator="dilate" radius="5" result="effect1_dropShadow_1_230" />
                    <feOffset />
                    <feGaussianBlur stdDeviation="20" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0.898039 0 0 0 0 1 0 0 0 0.4 0" />
                    <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_230" />
                    <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                    <feOffset dy="20" />
                    <feGaussianBlur stdDeviation="40" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0.898039 0 0 0 0 1 0 0 0 0.2 0" />
                    <feBlend in2="effect1_dropShadow_1_230" mode="normal" result="effect2_dropShadow_1_230" />
                    <feBlend in="SourceGraphic" in2="effect2_dropShadow_1_230" mode="normal" result="shape" />
                    <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                    <feOffset dy="2" />
                    <feGaussianBlur stdDeviation="4" />
                    <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                    <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.15 0" />
                    <feBlend in2="shape" mode="normal" result="effect3_innerShadow_1_230" />
                  </filter>
                  <radialGradient cx="0" cy="0" gradientTransform="translate(170 150) scale(180)" gradientUnits="userSpaceOnUse" id="paint0_radial_1_230" r="1">
                    <stop stopColor="#00E5FF" />
                    <stop offset="0.6" stopColor="#4A9EFF" />
                    <stop offset="1" stopColor="#7B61FF" />
                  </radialGradient>
                </defs>
              </svg>
            </motion.div>
          ) : (
            <motion.div 
              key="off"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-[-8.89%_-13.33%_-17.78%_-13.33%]"
            >
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 228 228">
                <g filter="url(#filter0_di_1_254)" id="Toggle Button">
                  <circle cx="114" cy="106" fill="var(--fill-0, #1B1F26)" r="90" />
                  <circle cx="114" cy="106" r="89" stroke="var(--stroke-0, white)" strokeOpacity="0.08" strokeWidth="2" />
                </g>
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="228" id="filter0_di_1_254" width="228" x="0" y="0">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                    <feOffset dy="8" />
                    <feGaussianBlur stdDeviation="12" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.4 0" />
                    <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_254" />
                    <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_254" mode="normal" result="shape" />
                    <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                    <feOffset dy="2" />
                    <feGaussianBlur stdDeviation="2" />
                    <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                    <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.04 0" />
                    <feBlend in2="shape" mode="normal" result="effect2_innerShadow_1_254" />
                  </filter>
                </defs>
              </svg>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <PowerIcon />
    </div>
  );
}

function ConnectionCard() {
  return (
    <div className="-translate-x-1/2 absolute backdrop-blur-[10px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] border-solid h-[80px] left-1/2 overflow-clip rounded-[20px] shadow-[0px_8px_24px_0px_rgba(0,0,0,0.25)] top-[698px] w-[342px]" data-name="Connection Card">
      <div className="absolute left-[17px] size-[44px] top-[17px]" data-name="Frame">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
          <g id="Frame">
            <rect fill="var(--fill-0, #00E5FF)" fillOpacity="0.15" height="44" rx="12" width="44" />
            <g id="Ellipse">
              <mask fill="white" id="path-2-inside-1_1_187">
                <path d={svgPaths.p2eb18bc0} />
              </mask>
              <path d={svgPaths.p2eb18bc0} mask="url(#path-2-inside-1_1_187)" stroke="var(--stroke-0, #00E5FF)" strokeWidth="4" />
            </g>
            <g id="Ellipse_2">
              <mask fill="white" id="path-3-inside-2_1_187">
                <path d={svgPaths.p3d972700} />
              </mask>
              <path d={svgPaths.p3d972700} mask="url(#path-3-inside-2_1_187)" stroke="var(--stroke-0, #00E5FF)" strokeOpacity="0.75" strokeWidth="4" />
            </g>
            <g id="Ellipse_3">
              <mask fill="white" id="path-4-inside-3_1_187">
                <path d={svgPaths.p378e8700} />
              </mask>
              <path d={svgPaths.p378e8700} mask="url(#path-4-inside-3_1_187)" stroke="var(--stroke-0, #00E5FF)" strokeOpacity="0.5" strokeWidth="4" />
            </g>
            <circle cx="22" cy="32.5" fill="var(--fill-0, #00E5FF)" id="Ellipse_4" r="2.5" />
          </g>
        </svg>
      </div>
      <p className="[word-break:break-word] absolute font-['Inter',sans-serif] font-semibold leading-[normal] left-[73px] not-italic text-[15px] text-white top-[17px] whitespace-nowrap">ESP32 Smart Light</p>
      <div className="absolute h-[20px] left-[73px] overflow-clip top-[41px] w-[100px]" data-name="Conn Status">
        <div className="absolute left-0 size-[8px] top-[6px]" data-name="Ellipse">
          <div className="absolute inset-[-87.5%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
              <g filter="url(#filter0_d_1_218)" id="Ellipse">
                <circle cx="11" cy="11" fill="var(--fill-0, #00FF85)" r="4" />
              </g>
              <defs>
                <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="22" id="filter0_d_1_218" width="22" x="0" y="0">
                  <feFlood floodOpacity="0" result="BackgroundImageFix" />
                  <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                  <feMorphology in="SourceAlpha" operator="dilate" radius="1" result="effect1_dropShadow_1_218" />
                  <feOffset />
                  <feGaussianBlur stdDeviation="3" />
                  <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 1 0 0 0 0 0.521569 0 0 0 0.7 0" />
                  <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_218" />
                  <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_218" mode="normal" result="shape" />
                </filter>
              </defs>
            </svg>
          </div>
        </div>
        <p className="[word-break:break-word] absolute font-['Inter',sans-serif] font-normal leading-[normal] left-[14px] not-italic text-[#00ff85] text-[13px] top-[2px] whitespace-nowrap">Connected</p>
      </div>
      <p className="[word-break:break-word] absolute font-['Inter',sans-serif] font-normal leading-[normal] left-[73px] not-italic text-[#a0a8b5] text-[12px] top-[61px] whitespace-nowrap">2.4GHz · Strong Signal</p>
      <div className="absolute h-[20px] left-[299px] overflow-clip top-[29px] w-[30px]" data-name="Frame">
        <div className="absolute bg-[rgba(0,229,255,0.3)] left-0 rounded-[1px] size-[4px] top-[16px]" data-name="Rectangle" />
        <div className="absolute bg-[#00e5ff] h-[8px] left-[6px] rounded-[1px] top-[12px] w-[4px]" data-name="Rectangle" />
        <div className="absolute bg-[#00e5ff] h-[12px] left-[12px] rounded-[1px] top-[8px] w-[4px]" data-name="Rectangle" />
        <div className="absolute bg-[#00e5ff] h-[16px] left-[18px] rounded-[1px] top-[4px] w-[4px]" data-name="Rectangle" />
      </div>
    </div>
  );
}

function BottomNavigation({ isOn }: { isOn: boolean }) {
  const activeColor = isOn ? "#00e5ff" : "#7b61ff";
  
  return (
    <div className="absolute backdrop-blur-[15px] bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)] border-solid h-[68px] left-0 overflow-clip top-[786px] w-[390px]" data-name="Bottom Navigation">
      <div className="absolute h-[60px] left-[44px] overflow-clip top-[7px] w-[100px]" data-name="Nav Home">
        <motion.div 
          animate={{ 
            backgroundColor: activeColor,
            boxShadow: `0px 0px 8px 1px ${activeColor}99`
          }}
          transition={{ duration: 0.3 }}
          className="absolute h-[3px] left-[30px] rounded-[2px] top-0 w-[40px]" 
        />
        <div className="absolute left-[34px] size-[32px] top-[8px]" data-name="Frame">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
            <g id="Frame">
              <motion.path 
                animate={{ fill: activeColor }}
                transition={{ duration: 0.3 }}
                d={svgPaths.p1f1cac00} id="Polygon" 
              />
              <motion.rect 
                animate={{ fill: activeColor }}
                transition={{ duration: 0.3 }}
                height="12" id="Rectangle" rx="1" width="18" x="7" y="14" 
              />
            </g>
          </svg>
        </div>
        <motion.p 
          animate={{ color: activeColor }}
          transition={{ duration: 0.3 }}
          className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter',sans-serif] font-semibold h-[14px] leading-[normal] left-[50px] not-italic text-[11px] text-center top-[46px] w-[100px]"
        >
          Home
        </motion.p>
      </div>

      <div className="absolute h-[60px] left-[144px] overflow-clip top-[7px] w-[100px] cursor-pointer hover:opacity-80 transition-opacity" data-name="Nav Devices">
        <div className="absolute left-[34px] overflow-clip size-[32px] top-[8px]" data-name="Frame">
          <div className="absolute bg-[#a0a8b5] left-0 rounded-[3px] size-[12px] top-0" />
          <div className="absolute bg-[#a0a8b5] left-[16px] rounded-[3px] size-[12px] top-0" />
          <div className="absolute bg-[#a0a8b5] left-0 rounded-[3px] size-[12px] top-[16px]" />
          <div className="absolute bg-[#a0a8b5] left-[16px] rounded-[3px] size-[12px] top-[16px]" />
        </div>
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter',sans-serif] font-normal h-[14px] leading-[normal] left-[50px] not-italic text-[#a0a8b5] text-[11px] text-center top-[46px] w-[100px]">Devices</p>
      </div>

      <div className="absolute h-[60px] left-[244px] overflow-clip top-[7px] w-[100px] cursor-pointer hover:opacity-80 transition-opacity" data-name="Nav Settings">
        <div className="absolute left-[34px] size-[32px] top-[8px]" data-name="Frame">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
            <g id="Frame">
              <circle cx="16" cy="16" id="Ellipse" r="11.75" stroke="var(--stroke-0, #A0A8B5)" strokeWidth="2.5" />
              <circle cx="16" cy="16" fill="var(--fill-0, #A0A8B5)" id="Ellipse_2" r="5" />
            </g>
          </svg>
        </div>
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter',sans-serif] font-normal h-[14px] leading-[normal] left-[50px] not-italic text-[#a0a8b5] text-[11px] text-center top-[46px] w-[100px]">Settings</p>
      </div>
    </div>
  );
}

export default function App() {
  const [isOn, setIsOn] = useState(true);
  const [statusText, setStatusText] = useState("Light ON");

  const handleToggle = async () => {
    const nextState = !isOn;
    setIsOn(nextState);
    setStatusText(nextState ? "Light ON" : "Light OFF");

    try {
      await set(ref(db, "light"), nextState ? 1 : 0);
      // ESP32 usually responds successfully if we don't catch an error
      // The state is already optimistically updated above
    } catch (error) {
      console.error("Failed to fetch from ESP32:", error);
      setStatusText("Connection Error");
      // Optionally revert state here if desired:
      // setIsOn(!nextState);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black w-full overflow-hidden">
      <div className="relative w-[390px] h-[896px] bg-[#0b0f14] sm:rounded-[40px] shadow-[0px_0px_40px_rgba(0,0,0,0.8)] overflow-hidden shrink-0">
        {/* Background glow effects - animate based on state */}
        <AnimatePresence>
          {isOn ? (
            <motion.div
              key="bg-on"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 z-0 pointer-events-none"
            >
              <div className="absolute left-[-5px] size-[400px] top-[140px]" data-name="Ellipse">
                <div className="absolute inset-[-20%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 560 560">
                    <g filter="url(#filter0_f_1_185)" id="Ellipse">
                      <circle cx="280" cy="280" fill="var(--fill-0, #00E5FF)" fillOpacity="0.07" r="200" />
                    </g>
                    <defs>
                      <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="560" id="filter0_f_1_185" width="560" x="0" y="0">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                        <feGaussianBlur result="effect1_foregroundBlur_1_185" stdDeviation="40" />
                      </filter>
                    </defs>
                  </svg>
                </div>
              </div>
              <div className="absolute left-[45px] size-[300px] top-[190px]" data-name="Ellipse">
                <div className="absolute inset-[-26.67%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 460 460">
                    <g filter="url(#filter0_f_1_220)" id="Ellipse">
                      <circle cx="230" cy="230" fill="var(--fill-0, #FFE66D)" fillOpacity="0.06" r="150" />
                    </g>
                    <defs>
                      <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="460" id="filter0_f_1_220" width="460" x="0" y="0">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                        <feGaussianBlur result="effect1_foregroundBlur_1_220" stdDeviation="40" />
                      </filter>
                    </defs>
                  </svg>
                </div>
              </div>
              <div className="absolute left-[-44px] size-[200px] top-[563px]" data-name="Ellipse">
                <div className="absolute inset-[-40%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 360 360">
                    <g filter="url(#filter0_f_1_226)" id="Ellipse">
                      <circle cx="180" cy="180" fill="var(--fill-0, #7B61FF)" fillOpacity="0.05" r="100" />
                    </g>
                    <defs>
                      <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="360" id="filter0_f_1_226" width="360" x="0" y="0">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                        <feGaussianBlur result="effect1_foregroundBlur_1_226" stdDeviation="40" />
                      </filter>
                    </defs>
                  </svg>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="bg-off"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 z-0 pointer-events-none"
            >
              <div className="absolute left-[15px] size-[360px] top-[160px]" data-name="Ellipse">
                <div className="absolute inset-[-22.22%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 520 520">
                    <g filter="url(#filter0_f_1_271)" id="Ellipse">
                      <circle cx="260" cy="260" fill="var(--fill-0, #3A3F4B)" fillOpacity="0.12" r="180" />
                    </g>
                    <defs>
                      <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="520" id="filter0_f_1_271" width="520" x="0" y="0">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                        <feGaussianBlur result="effect1_foregroundBlur_1_271" stdDeviation="40" />
                      </filter>
                    </defs>
                  </svg>
                </div>
              </div>
              <div className="absolute left-[-50px] size-[200px] top-[600px]" data-name="Ellipse">
                <div className="absolute inset-[-40%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 360 360">
                    <g filter="url(#filter0_f_1_252)" id="Ellipse">
                      <circle cx="180" cy="180" fill="var(--fill-0, #7B61FF)" fillOpacity="0.04" r="100" />
                    </g>
                    <defs>
                      <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="360" id="filter0_f_1_252" width="360" x="0" y="0">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                        <feGaussianBlur result="effect1_foregroundBlur_1_252" stdDeviation="40" />
                      </filter>
                    </defs>
                  </svg>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative z-10 w-full h-full">
          <StatusBar />
          <Header isOn={isOn} />
          <RoomTag isOn={isOn} />
          
          <AnimatePresence>
            {isOn ? <BulbIllustrationOn key="bulb-on" /> : <BulbIllustrationOff key="bulb-off" />}
          </AnimatePresence>

          <StatusText isOn={isOn} text={statusText} />
          
          <PowerButton isOn={isOn} onToggle={handleToggle} />
          
          <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter',sans-serif] font-normal leading-[normal] left-1/2 not-italic text-[#a0a8b5] text-[13px] text-center top-[730px] whitespace-nowrap">
            {isOn ? "Tap to turn off" : "Tap to turn on"}
          </p>
          
          <ConnectionCard />
          <BottomNavigation isOn={isOn} />
          
          {/* Home indicator bar */}
          <div className="absolute bg-[rgba(255,255,255,0.3)] h-[4px] left-[135px] rounded-[2px] top-[859px] w-[120px]" data-name="Rectangle" />
        </div>
      </div>
    </div>
  );
}
