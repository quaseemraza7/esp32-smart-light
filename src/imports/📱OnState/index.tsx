import svgPaths from "./svg-i3wd24hjwq";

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
  return (
    <div className="absolute h-[44px] left-0 overflow-clip top-0 w-[390px]" data-name="Status Bar">
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] left-[24px] not-italic text-[15px] text-white top-[14px] whitespace-nowrap">9:41</p>
      <SignalIcons />
    </div>
  );
}

function MenuButton() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.12)] border-solid left-[24px] overflow-clip rounded-[12px] size-[40px] top-[10px]" data-name="Menu Button">
      <div className="absolute bg-white h-[2px] left-[9px] rounded-[1px] top-[7px] w-[20px]" data-name="Rectangle" />
      <div className="absolute bg-white h-[2px] left-[9px] rounded-[1px] top-[13px] w-[20px]" data-name="Rectangle" />
      <div className="absolute bg-white h-[2px] left-[9px] rounded-[1px] top-[19px] w-[12px]" data-name="Rectangle" />
    </div>
  );
}

function TitleGroup() {
  return (
    <div className="[word-break:break-word] absolute h-[52px] leading-[normal] left-[95px] not-italic overflow-clip text-center top-[4px] w-[200px]" data-name="Title Group">
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold left-[100px] text-[28px] text-white top-0 w-[200px]">Smart Home</p>
      <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal h-[18px] left-[100px] opacity-70 text-[#a0a8b5] text-[14px] top-[36px] w-[200px]">Living Room</p>
    </div>
  );
}

function Notification() {
  return (
    <div className="absolute left-[326px] size-[40px] top-[10px]" data-name="Notification">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="Notification">
          <rect fill="var(--fill-0, white)" fillOpacity="0.06" height="40" rx="12" width="40" />
          <rect height="39" rx="11.5" stroke="var(--stroke-0, white)" strokeOpacity="0.12" width="39" x="0.5" y="0.5" />
          <circle cx="20" cy="17" fill="var(--fill-0, white)" id="Ellipse" r="9" />
          <circle cx="26" cy="12" fill="var(--fill-0, #00E5FF)" id="Ellipse_2" r="4" />
        </g>
      </svg>
    </div>
  );
}

function Header() {
  return (
    <div className="absolute h-[60px] left-0 overflow-clip top-[60px] w-[390px]" data-name="Header">
      <MenuButton />
      <TitleGroup />
      <Notification />
    </div>
  );
}

function RoomTag() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.12)] border-solid h-[36px] left-[130px] overflow-clip rounded-[18px] top-[154px] w-[130px]" data-name="Room Tag">
      <div className="absolute left-[13px] size-[8px] top-[13px]" data-name="Ellipse">
        <div className="absolute inset-[-100%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
            <g filter="url(#filter0_d_1_228)" id="Ellipse">
              <circle cx="12" cy="12" fill="var(--fill-0, #00E5FF)" r="4" />
            </g>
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
          </svg>
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[normal] left-[27px] not-italic text-[#00e5ff] text-[13px] top-[8px] whitespace-nowrap">● Active Now</p>
    </div>
  );
}

function BulbIllustration() {
  return (
    <div className="absolute left-[85px] size-[220px] top-[202px]" data-name="Bulb Illustration">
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
    </div>
  );
}

function LightBadge() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid h-[40px] left-[115px] overflow-clip rounded-[20px] top-[8px] w-[160px]" data-name="Light Badge">
      <div className="absolute left-[17px] size-[10px] top-[14px]" data-name="Ellipse">
        <div className="absolute inset-[-70%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
            <g filter="url(#filter0_d_1_201)" id="Ellipse">
              <circle cx="12" cy="12" fill="var(--fill-0, #FFE66D)" r="5" />
            </g>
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
          </svg>
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] left-[calc(50%-39px)] not-italic text-[15px] text-white top-[calc(50%-9px)] whitespace-nowrap">Light is ON</p>
    </div>
  );
}

function StatusText() {
  return (
    <div className="-translate-x-1/2 absolute h-[56px] left-1/2 overflow-clip top-[434px] w-[390px]" data-name="Status Text">
      <LightBadge />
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

function OnButton() {
  return (
    <div className="absolute left-[85px] size-[220px] top-[482px]" data-name="On Button">
      <div className="absolute left-[20px] size-[180px] top-[20px]" data-name="Toggle Button">
        <div className="absolute inset-[-33.33%_-44.44%_-55.56%_-44.44%]">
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
        </div>
      </div>
      <PowerIcon />
    </div>
  );
}

function Frame() {
  return (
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
  );
}

function ConnStatus() {
  return (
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
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[14px] not-italic text-[#00ff85] text-[13px] top-[2px] whitespace-nowrap">Connected</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute h-[20px] left-[299px] overflow-clip top-[29px] w-[30px]" data-name="Frame">
      <div className="absolute bg-[rgba(0,229,255,0.3)] left-0 rounded-[1px] size-[4px] top-[16px]" data-name="Rectangle" />
      <div className="absolute bg-[#00e5ff] h-[8px] left-[6px] rounded-[1px] top-[12px] w-[4px]" data-name="Rectangle" />
      <div className="absolute bg-[#00e5ff] h-[12px] left-[12px] rounded-[1px] top-[8px] w-[4px]" data-name="Rectangle" />
      <div className="absolute bg-[#00e5ff] h-[16px] left-[18px] rounded-[1px] top-[4px] w-[4px]" data-name="Rectangle" />
    </div>
  );
}

function ConnectionCard() {
  return (
    <div className="-translate-x-1/2 absolute backdrop-blur-[10px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] border-solid h-[80px] left-1/2 overflow-clip rounded-[20px] shadow-[0px_8px_24px_0px_rgba(0,0,0,0.25)] top-[698px] w-[342px]" data-name="Connection Card">
      <Frame />
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] left-[73px] not-italic text-[15px] text-white top-[17px] whitespace-nowrap">ESP32 Smart Light</p>
      <ConnStatus />
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[73px] not-italic text-[#a0a8b5] text-[12px] top-[61px] whitespace-nowrap">2.4GHz · Strong Signal</p>
      <Frame1 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute left-[34px] size-[32px] top-[8px]" data-name="Frame">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Frame">
          <path d={svgPaths.p1f1cac00} fill="var(--fill-0, #00E5FF)" id="Polygon" />
          <rect fill="var(--fill-0, #00E5FF)" height="12" id="Rectangle" rx="1" width="18" x="7" y="14" />
        </g>
      </svg>
    </div>
  );
}

function NavHome() {
  return (
    <div className="absolute h-[60px] left-[44px] overflow-clip top-[7px] w-[100px]" data-name="Nav Home">
      <div className="absolute bg-[#00e5ff] h-[3px] left-[30px] rounded-[2px] shadow-[0px_0px_8px_1px_rgba(0,229,255,0.6)] top-0 w-[40px]" data-name="Rectangle" />
      <Frame2 />
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[14px] leading-[normal] left-[50px] not-italic text-[#00e5ff] text-[11px] text-center top-[46px] w-[100px]">Home</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute left-[34px] overflow-clip size-[32px] top-[8px]" data-name="Frame">
      <div className="absolute bg-[#a0a8b5] left-0 rounded-[3px] size-[12px] top-0" data-name="Rectangle" />
      <div className="absolute bg-[#a0a8b5] left-[16px] rounded-[3px] size-[12px] top-0" data-name="Rectangle" />
      <div className="absolute bg-[#a0a8b5] left-0 rounded-[3px] size-[12px] top-[16px]" data-name="Rectangle" />
      <div className="absolute bg-[#a0a8b5] left-[16px] rounded-[3px] size-[12px] top-[16px]" data-name="Rectangle" />
    </div>
  );
}

function NavDevices() {
  return (
    <div className="absolute h-[60px] left-[144px] overflow-clip top-[7px] w-[100px]" data-name="Nav Devices">
      <Frame3 />
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal h-[14px] leading-[normal] left-[50px] not-italic text-[#a0a8b5] text-[11px] text-center top-[46px] w-[100px]">Devices</p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="absolute left-[34px] size-[32px] top-[8px]" data-name="Frame">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Frame">
          <circle cx="16" cy="16" id="Ellipse" r="11.75" stroke="var(--stroke-0, #A0A8B5)" strokeWidth="2.5" />
          <circle cx="16" cy="16" fill="var(--fill-0, #A0A8B5)" id="Ellipse_2" r="5" />
        </g>
      </svg>
    </div>
  );
}

function NavSettings() {
  return (
    <div className="absolute h-[60px] left-[244px] overflow-clip top-[7px] w-[100px]" data-name="Nav Settings">
      <Frame4 />
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal h-[14px] leading-[normal] left-[50px] not-italic text-[#a0a8b5] text-[11px] text-center top-[46px] w-[100px]">Settings</p>
    </div>
  );
}

function BottomNavigation() {
  return (
    <div className="absolute backdrop-blur-[15px] bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)] border-solid h-[68px] left-0 overflow-clip top-[786px] w-[390px]" data-name="Bottom Navigation">
      <NavHome />
      <NavDevices />
      <NavSettings />
    </div>
  );
}

export default function OnState() {
  return (
    <div className="bg-[#0b0f14] relative size-full" data-name="📱 ON State">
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
      <StatusBar />
      <Header />
      <RoomTag />
      <BulbIllustration />
      <StatusText />
      <OnButton />
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[179px] not-italic text-[#a0a8b5] text-[13px] text-center top-[730px] whitespace-nowrap">Tap to turn off</p>
      <ConnectionCard />
      <BottomNavigation />
      <div className="absolute bg-[rgba(255,255,255,0.3)] h-[4px] left-[135px] rounded-[2px] top-[859px] w-[120px]" data-name="Rectangle" />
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
    </div>
  );
}