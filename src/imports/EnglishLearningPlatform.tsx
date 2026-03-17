import clsx from "clsx";
import svgPaths from "./svg-11i0ftsdve";
import imgEnglishLearningPlatform from "figma:asset/a4fa072e8e76e0f3e4408219e532d28b425ed0cc.png";
import imgFolder from "figma:asset/96056b359ab11650c5eda1f00f8dc449ce1a51db.png";
import imgSubtract from "figma:asset/4941c8d96dbe2434f95948d1075f0708c7e30978.png";
import imgRocketDynamicColor from "figma:asset/379f774e4b65e95c68fd4f4ccdf11b7fc63f1820.png";
import imgFrame231 from "figma:asset/55384f39ec59d24126a68ced50c224beb4767f5b.png";
import imgFrame15 from "figma:asset/afccbb322710203dc62174522009d28ae64f1597.png";
import imgFrame16 from "figma:asset/0bcc4d0a08dd79ebd671821439ca248ebe723006.png";
import imgCard from "figma:asset/119f6f02059f20b26f08b3174a6f2394907b4e86.png";
import imgFrame17 from "figma:asset/0593ca9eec1fd8693fd357167a2e507bc8e8b53f.png";
import imgFrame18 from "figma:asset/b3aae9c2ca05cde4f051af19d7f58e17bd15956b.png";
import imgFrame19 from "figma:asset/e7ca54343d3a3ff970c127db7a4c8b24fc8275b2.png";
import imgSubtract1 from "figma:asset/c74271c7af0aea0cccf46eab41cd3c2b311ae155.png";
import imgAvatar from "figma:asset/52a7f5c3c9fae7631c46edfa69b573dcd13972bc.png";
import imgAvatar1 from "figma:asset/ce623c01331e494656939cd5e490202dd312c2f1.png";

function Wrapper2({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex items-start left-0 pb-[16px] pt-[8px] px-[16px] top-[calc(50%+65.5px)] w-[240px]">
      <p className="font-['Poppins:Bold',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[18px] text-white whitespace-nowrap">{children}</p>
    </div>
  );
}

function Wrapper1({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[24px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        {children}
      </svg>
    </div>
  );
}

function Wrapper({ children }: React.PropsWithChildren<{}>) {
  return (
    <Wrapper1>
      <g id="icon/ arrow-left">{children}</g>
    </Wrapper1>
  );
}
type Helper1Props = {
  text: string;
  text1: string;
  additionalClassNames?: string;
};

function Helper1({ text, text1, additionalClassNames = "" }: Helper1Props) {
  return (
    <div className={clsx("absolute content-stretch flex flex-col gap-[5.228px] h-[98.032px] items-center justify-center leading-[1.4] not-italic pb-[26.142px] pt-[13.071px] px-[26.142px] top-[230.05px] w-[156.851px] whitespace-nowrap", additionalClassNames)}>
      <p className="font-['Poppins:Regular',sans-serif] relative shrink-0 text-[#959ba5] text-[15.685px]">{text}</p>
      <p className="font-['Poppins:Bold',sans-serif] relative shrink-0 text-[#242730] text-[28.756px]">{text1}</p>
    </div>
  );
}
type HelperProps = {
  text: string;
  text1: string;
};

function Helper({ text, text1 }: HelperProps) {
  return (
    <div className="content-stretch flex flex-col font-['Poppins:Regular',sans-serif] gap-[4px] items-start leading-[1.4] not-italic relative shrink-0 whitespace-nowrap">
      <p className="relative shrink-0 text-[#242730] text-[14px]">{text}</p>
      <p className="relative shrink-0 text-[#959ba5] text-[12px]">{text1}</p>
    </div>
  );
}

function IconHeart() {
  return (
    <Wrapper1>
      <g id="icon/heart">
        <path d={svgPaths.p1ee91170} fill="var(--fill-0, white)" id="Vector 15" />
      </g>
    </Wrapper1>
  );
}
type TextProps = {
  text: string;
};

function Text({ text }: TextProps) {
  return <Wrapper2>{text}</Wrapper2>;
}

function IconArrowRight() {
  return (
    <Wrapper1>
      <g id="icon/ arrow-right">
        <path d="M9 6L15 12L9 18" id="Vector 9" stroke="var(--stroke-0, #242730)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
      </g>
    </Wrapper1>
  );
}

function IconArrowLeft() {
  return (
    <Wrapper>
      <path d="M15 6L9 12L15 18" id="Vector 9" stroke="var(--stroke-0, #959BA5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </Wrapper>
  );
}

export default function EnglishLearningPlatform() {
  return (
    <div className="relative size-full" data-name="English Learning Platform">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <img alt="" className="absolute max-w-none object-cover size-full" src={imgEnglishLearningPlatform} />
        <div className="absolute bg-[rgba(223,225,238,0.8)] inset-0" />
      </div>
      <div className="absolute flex inset-[61.42%_-11.17%_-4.67%_78.73%] items-center justify-center">
        <div className="flex-none rotate-30 size-[380px]">
          <div className="relative shadow-[0px_8.908px_89.078px_0px_rgba(63,39,102,0.1)] size-full" data-name="folder">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgFolder} />
          </div>
        </div>
      </div>
      <div className="absolute h-[931px] left-[100px] overflow-clip top-[155px] w-[1400px]" data-name="screen">
        <div className="absolute backdrop-blur-[25px] bg-[rgba(255,255,255,0.2)] h-[600px] left-[200px] rounded-[34.344px] shadow-[0px_8px_100px_0px_rgba(73,28,100,0.04)] top-[331px] w-[1000px]" />
        <div className="absolute backdrop-blur-[35px] bg-[rgba(255,255,255,0.3)] h-[700px] left-[150px] rounded-[34.344px] shadow-[0px_10px_100px_0px_rgba(63,39,102,0.04)] top-[183px] w-[1100px]" />
        <div className="absolute backdrop-blur-[30px] bg-[rgba(255,255,255,0.6)] h-[826px] left-0 overflow-clip rounded-[24px] shadow-[0px_10px_100px_0px_rgba(63,39,102,0.15)] top-0 w-[1400px]" data-name="Learning">
          <div className="absolute h-[112px] left-[272px] overflow-clip top-0 w-[1128px]" data-name="header">
            <div className="-translate-y-1/2 absolute content-stretch flex gap-[16px] items-start left-[48px] top-1/2">
              <IconArrowLeft />
              <IconArrowRight />
            </div>
            <div className="-translate-y-1/2 absolute bg-white content-stretch flex gap-[8px] items-center left-[136px] px-[20px] py-[10px] rounded-[22px] top-1/2 w-[504px]">
              <div className="relative shrink-0 size-[20px]" data-name="icon/search">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                  <g id="icon/search">
                    <path d={svgPaths.p35c33a80} fill="var(--stroke-0, #959BA5)" id="Subtract" />
                    <path d="M18.3333 18.3333L15 15" id="Vector 109" stroke="var(--stroke-0, #959BA5)" strokeLinecap="round" strokeWidth="2" />
                  </g>
                </svg>
              </div>
              <p className="font-['Poppins:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#959ba5] text-[14px] whitespace-nowrap">Search...</p>
            </div>
            <div className="-translate-y-1/2 absolute bg-white content-stretch flex items-start p-[10px] right-[312px] rounded-[24px] shadow-[10px_10px_80px_0px_rgba(63,39,102,0.1)] top-1/2" data-name="btn-round">
              <Wrapper1>
                <g id="icon/notif">
                  <path d={svgPaths.p238e1200} fill="var(--fill-0, #242730)" id="Subtract" />
                  <path d={svgPaths.p373cc200} fill="var(--fill-0, #242730)" id="Ellipse 45" />
                  <circle cx="18" cy="6" fill="var(--fill-0, #738DFE)" id="Ellipse 6" r="2.5" stroke="var(--stroke-0, #738DFE)" />
                </g>
              </Wrapper1>
            </div>
            <div className="-translate-y-1/2 absolute bg-white content-stretch flex items-start p-[10px] right-[372px] rounded-[24px] shadow-[10px_10px_80px_0px_rgba(63,39,102,0.1)] top-1/2" data-name="btn-round">
              <Wrapper1>
                <g id="icon/chat">
                  <path d={svgPaths.pecddc00} fill="var(--fill-0, #242730)" id="Subtract" />
                </g>
              </Wrapper1>
            </div>
          </div>
          <div className="absolute h-[826px] left-0 overflow-clip top-0 w-[272px]">
            <div className="absolute h-[826px] left-0 top-0 w-[272px]" data-name="Subtract">
              <img alt="" className="absolute block max-w-none size-full" height="826" src={imgSubtract} width="272" />
            </div>
            <div className="absolute h-[826px] left-0 top-0 w-[272px]" data-name="Subtract">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 272 826">
                <path d={svgPaths.p38bdf900} fill="var(--fill-0, #242730)" fillOpacity="0.8" id="Subtract" />
              </svg>
            </div>
            <div className="absolute h-[138px] left-[40px] top-[648px] w-[192px]">
              <div className="absolute bg-[rgba(255,255,255,0.1)] inset-0 rounded-[24px]" />
              <div className="-translate-y-1/2 absolute right-[-26px] shadow-[10px_10px_80px_0px_rgba(63,39,102,0.1)] size-[100px] top-1/2" data-name="rocket-dynamic-color">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRocketDynamicColor} />
              </div>
              <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[16px] top-[16px]">
                <div className="content-stretch flex flex-col gap-[4px] items-start justify-center leading-[1.4] not-italic relative shrink-0 w-[120px]">
                  <p className="font-['Poppins:Bold',sans-serif] relative shrink-0 text-[16px] text-white whitespace-nowrap">Upgrade to PRO</p>
                  <div className="font-['Poppins:Regular',sans-serif] min-w-full relative shrink-0 text-[#959ba5] text-[12px] w-[min-content]">
                    <p className="mb-0">Unlock premium</p>
                    <p>features for free.</p>
                  </div>
                </div>
                <div className="content-stretch flex items-center justify-center px-[16px] py-[7px] relative rounded-[20px] shrink-0 w-[100px]">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full" src={imgFrame231} />
                  <p className="font-['Poppins:Medium',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[14px] text-center text-white whitespace-nowrap">TRY NOW</p>
                </div>
              </div>
            </div>
            <div className="absolute content-stretch flex gap-[8px] items-center left-[72px] top-[180px] w-[200px]" data-name="menu">
              <Wrapper1>
                <g id="icon/home">
                  <path d={svgPaths.p1efc4a72} fill="var(--fill-0, #242730)" id="Subtract" />
                </g>
              </Wrapper1>
              <p className="font-['Poppins:Medium',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#242730] text-[14px] whitespace-nowrap">Dashboard</p>
            </div>
            <div className="absolute content-stretch flex gap-[8px] items-center left-[72px] top-[244px] w-[150px]" data-name="menu">
              <Wrapper1>
                <g id="icon/eplore">
                  <path d={svgPaths.p1c67e6c0} fill="var(--fill-0, #959BA5)" id="Subtract" />
                </g>
              </Wrapper1>
              <p className="font-['Poppins:Medium',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Explore</p>
            </div>
            <div className="absolute content-stretch flex gap-[8px] items-center left-[72px] top-[308px] w-[187px]" data-name="menu">
              <Wrapper1>
                <g id="icon/book">
                  <g id="Subtract">
                    <path clipRule="evenodd" d={svgPaths.p23a70870} fill="var(--fill-0, #959BA5)" fillRule="evenodd" />
                    <path d={svgPaths.p315b8480} fill="var(--stroke-0, #959BA5)" />
                  </g>
                  <path d="M20 21H10" id="Vector 58" stroke="var(--stroke-0, #959BA5)" strokeLinecap="round" strokeWidth="2" />
                </g>
              </Wrapper1>
              <p className="font-['Poppins:Medium',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Dictionary</p>
            </div>
            <div className="absolute content-stretch flex gap-[8px] items-center left-[72px] top-[372px] w-[177px]" data-name="menu">
              <Wrapper1>
                <g id="icon/date">
                  <path d={svgPaths.p368e5b70} fill="var(--fill-0, #959BA5)" id="Rectangle 26" />
                  <path d={svgPaths.p38d51620} fill="var(--fill-0, #959BA5)" id="Subtract" />
                  <path d="M7 3L7 6" id="Line 1" stroke="var(--stroke-0, #959BA5)" strokeLinecap="round" strokeWidth="2" />
                  <path d="M17 3L17 6" id="Line 2" stroke="var(--stroke-0, #959BA5)" strokeLinecap="round" strokeWidth="2" />
                </g>
              </Wrapper1>
              <p className="font-['Poppins:Medium',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Schedule</p>
            </div>
            <div className="absolute bg-[rgba(255,255,255,0.2)] h-px left-[72px] rounded-[2px] top-[436px] w-[130px]" />
            <div className="absolute content-stretch flex gap-[8px] items-center left-[72px] top-[477px] w-[162px]" data-name="menu">
              <Wrapper1>
                <g id="icon/set">
                  <path d={svgPaths.p1dcd600} fill="var(--fill-0, #959BA5)" id="Subtract" />
                </g>
              </Wrapper1>
              <p className="font-['Poppins:Medium',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Settings</p>
            </div>
            <div className="absolute content-stretch flex gap-[8px] items-center left-[72px] top-[541px] w-[155px]" data-name="menu">
              <Wrapper1>
                <g id="icon/log out">
                  <path d={svgPaths.p1ab94c80} fill="var(--fill-0, #959BA5)" id="Subtract" />
                </g>
              </Wrapper1>
              <p className="font-['Poppins:Medium',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Log Out</p>
            </div>
          </div>
          <div className="absolute h-[251px] left-[320px] top-[113px] w-[768px]" data-name="Learn New Words">
            <div className="absolute content-stretch flex gap-[16px] items-center left-0 py-[10px] top-0 w-[768px]" data-name="title">
              <p className="flex-[1_0_0] font-['Poppins:Bold',sans-serif] leading-[1.4] min-h-px min-w-px not-italic relative text-[#242730] text-[22px]">Word Sets</p>
              <div className="content-stretch flex gap-[16px] items-start relative shrink-0">
                <IconArrowLeft />
                <IconArrowRight />
              </div>
            </div>
            <div className="absolute h-[200px] left-0 top-[51px] w-[768px]">
              <div className="absolute h-[180px] left-0 rounded-[24px] shadow-[10px_10px_80px_0px_rgba(63,39,102,0.1)] top-[20px] w-[240px]" data-name="card">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[24px] size-full" src={imgEnglishLearningPlatform} />
                <div className="absolute left-[16px] overflow-clip rounded-[40px] size-[132px] top-0">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgFrame15} />
                </div>
                <Text text="Books and Library" />
                <div className="-translate-y-1/2 absolute backdrop-blur-[25px] bg-[rgba(255,255,255,0.3)] content-stretch flex items-start p-[10px] right-[16px] rounded-[24px] top-[calc(50%-52px)]" data-name="btn-round">
                  <IconHeart />
                </div>
              </div>
              <div className="absolute h-[180px] left-[264px] rounded-[24px] shadow-[10px_10px_80px_0px_rgba(63,39,102,0.1)] top-[20px] w-[240px]" data-name="card">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[24px] size-full" src={imgFrame231} />
                <div className="absolute left-[16px] overflow-clip rounded-[40px] size-[132px] top-0">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <img alt="" className="absolute left-[-22.08%] max-w-none size-[110.85%] top-[0.12%]" src={imgFrame16} />
                  </div>
                </div>
                <Text text="Countries and cities" />
                <div className="-translate-y-1/2 absolute backdrop-blur-[25px] bg-[rgba(255,255,255,0.3)] content-stretch flex items-start p-[10px] right-[16px] rounded-[24px] top-[calc(50%-52px)]" data-name="btn-round">
                  <IconHeart />
                </div>
              </div>
              <div className="absolute h-[180px] left-[528px] rounded-[24px] shadow-[10px_10px_80px_0px_rgba(63,39,102,0.1)] top-[20px] w-[240px]" data-name="card">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[24px] size-full" src={imgCard} />
                <div className="absolute left-[16px] overflow-clip rounded-[40px] size-[132px] top-0">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <img alt="" className="absolute left-[-33.54%] max-w-none size-[116.6%] top-[1.91%]" src={imgFrame17} />
                  </div>
                </div>
                <Wrapper2>{`What is o'clock now?`}</Wrapper2>
                <div className="-translate-y-1/2 absolute backdrop-blur-[25px] bg-[rgba(255,255,255,0.3)] content-stretch flex items-start p-[10px] right-[16px] rounded-[24px] top-[calc(50%-52px)]" data-name="btn-round">
                  <IconHeart />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute h-[51px] left-[320px] top-[403px] w-[768px]" data-name="title">
            <p className="absolute font-['Poppins:Bold',sans-serif] leading-[1.4] left-0 not-italic text-[#242730] text-[22px] top-[10px] w-[630px]">Statistics</p>
            <div className="-translate-y-1/2 absolute content-stretch flex gap-[16px] items-center left-[646px] top-1/2">
              <Wrapper>
                <path d="M15 6L9 12L15 18" id="Vector 9" stroke="var(--stroke-0, #242730)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </Wrapper>
              <p className="font-['Poppins:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#242730] text-[16px] whitespace-nowrap">{` 2022`}</p>
              <IconArrowRight />
            </div>
          </div>
          <div className="absolute content-stretch flex items-center left-[1112px] py-[10px] top-[403px] w-[240px]" data-name="title">
            <p className="flex-[1_0_0] font-['Poppins:Bold',sans-serif] leading-[1.4] min-h-px min-w-px not-italic relative text-[#242730] text-[22px]">Quick Start</p>
          </div>
          <div className="absolute bg-white h-[318px] left-[320px] overflow-clip rounded-[24px] shadow-[10px_10px_80px_0px_rgba(63,39,102,0.1)] top-[466px] w-[768px]">
            <div className="absolute h-[200px] left-[40px] top-[53px] w-[688px]">
              <div className="absolute inset-[-0.5%_0_0_0]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 688 201">
                  <g id="Frame 461">
                    <line id="Line 4" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeOpacity="0.05" x1="0.5" x2="687.5" y1="0.50006" y2="0.5" />
                    <line id="Line 5" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeOpacity="0.05" x1="0.5" x2="687.5" y1="40.5001" y2="40.5001" />
                    <line id="Line 6" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeOpacity="0.05" x1="0.5" x2="687.5" y1="80.5002" y2="80.5001" />
                    <line id="Line 7" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeOpacity="0.05" x1="0.5" x2="687.5" y1="120.5" y2="120.5" />
                    <line id="Line 8" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeOpacity="0.05" x1="0.5" x2="687.5" y1="160.5" y2="160.5" />
                    <line id="Line 10" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeOpacity="0.05" x1="0.5" x2="687.5" y1="200.5" y2="200.5" />
                  </g>
                </svg>
              </div>
            </div>
            <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[213px] left-1/2 top-[calc(50%-12.5px)] w-[510px]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 510 213">
                <g id="Frame 231" />
              </svg>
            </div>
            <div className="absolute h-[152px] left-[40px] top-[75px] w-[688px]">
              <div className="absolute inset-[-17.11%_-6.1%_-32.89%_-6.1%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 772.001 228">
                  <g id="Group 230">
                    <g filter="url(#filter0_d_2_235)" id="Vector 178">
                      <path d={svgPaths.p2ea18600} stroke="url(#paint0_linear_2_235)" strokeLinecap="round" strokeWidth="4" />
                    </g>
                    <g filter="url(#filter1_d_2_235)" id="Vector 179">
                      <path d={svgPaths.p10b18a00} stroke="url(#paint1_linear_2_235)" strokeLinecap="round" strokeWidth="4" />
                    </g>
                    <g filter="url(#filter2_d_2_235)" id="Ellipse 109">
                      <circle cx="550" cy="34.0001" fill="var(--fill-0, #242730)" r="8" />
                      <circle cx="550" cy="34.0001" r="7" stroke="var(--stroke-0, white)" strokeWidth="2" />
                    </g>
                  </g>
                  <defs>
                    <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="228" id="filter0_d_2_235" width="772.001" x="-1.90735e-06" y="0">
                      <feFlood floodOpacity="0" result="BackgroundImageFix" />
                      <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                      <feOffset dy="8" />
                      <feGaussianBlur stdDeviation="20" />
                      <feComposite in2="hardAlpha" operator="out" />
                      <feColorMatrix type="matrix" values="0 0 0 0 0.286685 0 0 0 0 0.109375 0 0 0 0 0.390625 0 0 0 0.2 0" />
                      <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_2_235" />
                      <feBlend in="SourceGraphic" in2="effect1_dropShadow_2_235" mode="normal" result="shape" />
                    </filter>
                    <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="155.314" id="filter1_d_2_235" width="772.001" x="9.77516e-06" y="11.6864">
                      <feFlood floodOpacity="0" result="BackgroundImageFix" />
                      <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                      <feOffset dy="8" />
                      <feGaussianBlur stdDeviation="20" />
                      <feComposite in2="hardAlpha" operator="out" />
                      <feColorMatrix type="matrix" values="0 0 0 0 0.286685 0 0 0 0 0.109375 0 0 0 0 0.390625 0 0 0 0.2 0" />
                      <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_2_235" />
                      <feBlend in="SourceGraphic" in2="effect1_dropShadow_2_235" mode="normal" result="shape" />
                    </filter>
                    <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="36" id="filter2_d_2_235" width="36" x="534" y="18.0001">
                      <feFlood floodOpacity="0" result="BackgroundImageFix" />
                      <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                      <feOffset dx="2" dy="2" />
                      <feGaussianBlur stdDeviation="5" />
                      <feComposite in2="hardAlpha" operator="out" />
                      <feColorMatrix type="matrix" values="0 0 0 0 0.286685 0 0 0 0 0.109375 0 0 0 0 0.390625 0 0 0 0.25 0" />
                      <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_2_235" />
                      <feBlend in="SourceGraphic" in2="effect1_dropShadow_2_235" mode="normal" result="shape" />
                    </filter>
                    <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_2_235" x1="41.4912" x2="730.507" y1="128.102" y2="134.803">
                      <stop stopColor="#CBABDA" />
                      <stop offset="0.520833" stopColor="#D76BAB" />
                      <stop offset="1" stopColor="#8764F6" />
                    </linearGradient>
                    <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_2_235" x1="49.4051" x2="730.504" y1="128.449" y2="134.964">
                      <stop stopColor="#78D4DA" />
                      <stop offset="0.520833" stopColor="#6BBDD7" />
                      <stop offset="1" stopColor="#64E3FF" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
            <div className="absolute bg-[#242730] content-stretch flex flex-col items-center justify-center leading-[1.4] left-[508px] not-italic px-[20px] py-[5px] rounded-[8px] shadow-[0px_8px_40px_0px_rgba(73,28,100,0.2)] text-white top-[24px] w-[80px] whitespace-nowrap">
              <p className="font-['Poppins:Medium',sans-serif] relative shrink-0 text-[14px]">4.5</p>
              <p className="font-['Poppins:Regular',sans-serif] relative shrink-0 text-[12px]">Points</p>
            </div>
            <div className="absolute content-stretch flex font-['Poppins:Regular',sans-serif] items-start justify-between leading-[1.4] left-[40px] not-italic text-[#959ba5] text-[12px] top-[261px] w-[688px] whitespace-nowrap">
              <p className="relative shrink-0">Jan</p>
              <p className="relative shrink-0">Feb</p>
              <p className="relative shrink-0">Mar</p>
              <p className="relative shrink-0">Apr</p>
              <p className="relative shrink-0">May</p>
              <p className="relative shrink-0">Jun</p>
              <p className="relative shrink-0">Jul</p>
              <p className="relative shrink-0">Aug</p>
              <p className="relative shrink-0">Sep</p>
              <p className="relative shrink-0">Oct</p>
              <p className="relative shrink-0">Nov</p>
              <p className="relative shrink-0">Dec</p>
            </div>
          </div>
          <div className="absolute bg-white content-stretch flex gap-[16px] items-center left-[1112px] p-[16px] rounded-[24px] shadow-[10px_10px_80px_0px_rgba(63,39,102,0.1)] top-[466px] w-[240px]" data-name="horizontal-card">
            <div className="overflow-clip relative rounded-[16px] shrink-0 size-[64px]">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" src={imgEnglishLearningPlatform} />
              <div className="absolute left-[4px] overflow-clip rounded-[40px] size-[56px] top-[4px]">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgFrame18} />
              </div>
            </div>
            <Helper text="Exam" text1="20 min" />
          </div>
          <div className="absolute bg-white content-stretch flex gap-[16px] items-center left-[1150px] p-[16px] rounded-[24px] shadow-[10px_10px_80px_0px_rgba(63,39,102,0.1)] top-[577px] w-[240px]" data-name="horizontal-card">
            <div className="overflow-clip relative rounded-[16px] shrink-0 size-[64px]">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" src={imgFrame231} />
              <div className="absolute left-[4px] overflow-clip rounded-[40px] size-[56px] top-[4px]">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgFrame19} />
              </div>
            </div>
            <Helper text="Writing" text1="15 min" />
          </div>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[-82px] size-[551.135px] top-[-100px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-75">
          <div className="overflow-clip relative shadow-[0px_9.883px_98.829px_0px_rgba(63,39,102,0.1)] size-[450px]" data-name="magnifier">
            <div className="absolute left-0 size-[450px] top-0" data-name="Subtract">
              <img alt="" className="absolute block max-w-none size-full" height="450" src={imgSubtract1} width="450" />
            </div>
            <div className="absolute left-[131.39px] size-[142.031px] top-[94.83px]">
              <div className="absolute inset-[-48.71%_-62.62%_-62.62%_-48.71%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 300.157 300.157">
                  <g data-figma-bg-blur-radius="19.7657" filter="url(#filter0_d_2_229)" id="Ellipse 115">
                    <circle cx="140.196" cy="140.196" fill="var(--fill-0, white)" fillOpacity="0.5" r="71.0156" shapeRendering="crispEdges" />
                  </g>
                  <defs>
                    <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="300.157" id="filter0_d_2_229" width="300.157" x="1.90735e-06" y="1.90735e-06">
                      <feFlood floodOpacity="0" result="BackgroundImageFix" />
                      <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                      <feOffset dx="9.88285" dy="9.88285" />
                      <feGaussianBlur stdDeviation="39.5314" />
                      <feComposite in2="hardAlpha" operator="out" />
                      <feColorMatrix type="matrix" values="0 0 0 0 0.2453 0 0 0 0 0.15125 0 0 0 0 0.39875 0 0 0 0.1 0" />
                      <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_2_229" />
                      <feBlend in="SourceGraphic" in2="effect1_dropShadow_2_229" mode="normal" result="shape" />
                    </filter>
                    <clipPath id="bgblur_0_2_229_clip_path" transform="translate(-1.90735e-06 -1.90735e-06)">
                      <circle cx="140.196" cy="140.196" r="71.0156" />
                    </clipPath>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute backdrop-blur-[10px] bg-[rgba(255,255,255,0.6)] content-stretch flex gap-[16px] items-center left-[1292px] p-[16px] rounded-[24px] shadow-[10px_10px_80px_0px_rgba(63,39,102,0.1)] top-[843px] w-[240px]" data-name="horizontal-card">
        <div className="overflow-clip relative rounded-[16px] shrink-0 size-[64px]">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" src={imgCard} />
          <div className="absolute left-[4px] overflow-clip rounded-[40px] size-[56px] top-[4px]">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgFolder} />
          </div>
        </div>
        <div className="content-stretch flex flex-col font-['Poppins:Regular',sans-serif] gap-[4px] items-start leading-[1.4] not-italic relative shrink-0 whitespace-nowrap">
          <p className="relative shrink-0 text-[#242730] text-[14px]">{`Grammar `}</p>
          <p className="relative shrink-0 text-[#959ba5] text-[12px]">17 min</p>
        </div>
      </div>
      <div className="absolute h-[328.079px] left-[1218px] top-[191px] w-[313.701px]" data-name="profile-card">
        <div className="absolute backdrop-blur-[13.071px] bg-[rgba(255,255,255,0.2)] h-[235.276px] left-0 rounded-[31.37px] shadow-[13.071px_13.071px_104.567px_0px_rgba(63,39,102,0.1)] top-[92.8px] w-[313.701px]" />
        <div className="absolute flex h-[64.047px] items-center justify-center left-[156.85px] top-[237.89px] w-[1.307px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
          <div className="flex-none rotate-90">
            <div className="bg-[rgba(0,0,0,0.1)] h-[1.307px] rounded-[2.614px] w-[64.047px]" />
          </div>
        </div>
        <div className="absolute content-stretch flex flex-col gap-[5.228px] items-center justify-center leading-[1.4] left-0 not-italic pb-[13.071px] pt-[26.142px] px-[26.142px] text-[18.299px] text-center top-[130.71px] w-[313.701px]">
          <p className="font-['Poppins:Medium',sans-serif] relative shrink-0 text-[#242730] w-full">Annie Leonchart</p>
          <p className="font-['Poppins:Regular',sans-serif] relative shrink-0 text-[#959ba5] w-full">annie_leonchart@mail.com</p>
        </div>
        <Helper1 text="Lessons" text1="24" additionalClassNames="left-0" />
        <Helper1 text="Terms" text1="1" additionalClassNames="left-[156.85px]" />
        <div className="-translate-y-1/2 absolute left-[92px] pointer-events-none rounded-[65.354px] size-[130px] top-[calc(50%-93.81px)]" data-name="avatar">
          <div aria-hidden="true" className="absolute inset-0 rounded-[65.354px]">
            <img alt="" className="absolute max-w-none object-cover rounded-[65.354px] size-full" src={imgAvatar} />
            <div className="absolute inset-0 overflow-hidden rounded-[65.354px]">
              <img alt="" className="absolute left-[10.1%] max-w-none size-[77.74%] top-[11.5%]" src={imgAvatar1} />
            </div>
          </div>
          <div aria-hidden="true" className="absolute border-[5.228px] border-solid border-white inset-[-5.228px] rounded-[70.582px]" />
        </div>
      </div>
    </div>
  );
}