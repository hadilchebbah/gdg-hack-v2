import svgPaths from "./svg-yknwq3e189";

function Container() {
  return <div className="absolute bg-[rgba(255,255,255,0)] border-4 border-[#e9d4ff] border-solid h-[504px] left-0 rounded-[16px] shadow-[0px_1px_23px_0px_rgba(106,106,106,0.06)] top-0 w-[768px]" data-name="Container" />;
}

function Paragraph() {
  return (
    <div className="basis-0 grow h-[24px] min-h-px min-w-px relative shrink-0" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#9810fa] text-[16px] text-nowrap top-[-0.33px] whitespace-pre">{` Match Pairs`}</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[32px] relative shrink-0 w-[200.969px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <Paragraph />
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p361fe740} id="Vector" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Text() {
  return (
    <div className="basis-0 grow h-[24px] min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#6e11b0] text-[16px] top-[-1.67px] w-[101px]">Question 4 / 4</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="bg-purple-100 h-[40px] relative rounded-[2.23696e+07px] shrink-0 w-[160.635px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center px-[16px] py-0 relative size-full">
        <Icon />
        <Text />
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="absolute content-stretch flex h-[40px] items-center justify-between left-[89px] top-[36px] w-[632px]" data-name="Container">
      <Container1 />
      <Container2 />
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-0 size-[20px] top-[2px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.pa73eb00} id="Vector" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="absolute h-[24px] left-[36px] top-[136px] w-[696px]" data-name="Paragraph">
      <Icon1 />
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[28px] not-italic text-[#364153] text-[16px] text-nowrap top-[-0.33px] whitespace-pre">Click on items from left and right columns to match pairs:</p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[150.32px] not-italic text-[#364153] text-[16px] text-center text-nowrap top-[-0.33px] translate-x-[-50%] whitespace-pre">Sword</p>
    </div>
  );
}

function Button() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[60px] items-start left-0 pb-[2px] pt-[18px] px-[18px] rounded-[14px] top-0 w-[336px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e9d4ff] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Paragraph2 />
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[150.26px] not-italic text-[#364153] text-[16px] text-center text-nowrap top-[-0.33px] translate-x-[-50%] whitespace-pre">Shield</p>
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[60px] items-start left-0 pb-[2px] pt-[18px] px-[18px] rounded-[14px] top-[72px] w-[336px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e9d4ff] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Paragraph3 />
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[150.31px] not-italic text-[#364153] text-[16px] text-center text-nowrap top-[-0.33px] translate-x-[-50%] whitespace-pre">Potion</p>
    </div>
  );
}

function Button2() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[60px] items-start left-0 pb-[2px] pt-[18px] px-[18px] rounded-[14px] top-[144px] w-[336px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e9d4ff] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Paragraph4 />
    </div>
  );
}

function Container4() {
  return (
    <div className="[grid-area:1_/_1] place-self-stretch relative shrink-0" data-name="Container">
      <Button />
      <Button1 />
      <Button2 />
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[150.26px] not-italic text-[#364153] text-[16px] text-center text-nowrap top-[-0.33px] translate-x-[-50%] whitespace-pre">Attack</p>
    </div>
  );
}

function Button3() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[60px] items-start left-0 pb-[2px] pt-[18px] px-[18px] rounded-[14px] top-0 w-[336px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e9d4ff] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Paragraph5 />
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[150.2px] not-italic text-[#364153] text-[16px] text-center text-nowrap top-[-0.33px] translate-x-[-50%] whitespace-pre">Defense</p>
    </div>
  );
}

function Button4() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[60px] items-start left-0 pb-[2px] pt-[18px] px-[18px] rounded-[14px] top-[72px] w-[336px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e9d4ff] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Paragraph6 />
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[150.38px] not-italic text-[#364153] text-[16px] text-center text-nowrap top-[-0.33px] translate-x-[-50%] whitespace-pre">Health</p>
    </div>
  );
}

function Button5() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[60px] items-start left-0 pb-[2px] pt-[18px] px-[18px] rounded-[14px] top-[144px] w-[336px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e9d4ff] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Paragraph7 />
    </div>
  );
}

function Container5() {
  return (
    <div className="[grid-area:1_/_2] place-self-stretch relative shrink-0" data-name="Container">
      <Button3 />
      <Button4 />
      <Button5 />
    </div>
  );
}

function Container6() {
  return (
    <div className="absolute gap-[24px] grid grid-cols-[repeat(2,_minmax(0px,_1fr))] grid-rows-[repeat(1,_minmax(0px,_1fr))] h-[204px] left-[36px] top-[200px] w-[696px]" data-name="Container">
      <Container4 />
      <Container5 />
    </div>
  );
}

function Icon2() {
  return (
    <div className="absolute left-[24px] size-[16px] top-[12px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p12949080} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M2 2V5.33333H5.33333" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button6() {
  return (
    <div className="absolute bg-gradient-to-b from-[#9810fa] h-[40px] left-[calc(50%-0.09px)] rounded-[10px] to-[#7f22fe] top-[430px] translate-x-[-50%] w-[161.813px]" data-name="Button">
      <Icon2 />
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[93px] not-italic text-[16px] text-center text-nowrap text-white top-[7.67px] translate-x-[-50%] whitespace-pre">Reset Game</p>
    </div>
  );
}

function Container7() {
  return <div className="bg-gradient-to-b from-[#9810fa] h-[12px] rounded-[2.23696e+07px] shrink-0 to-[#7f22fe] w-full" data-name="Container" />;
}

function Container8() {
  return (
    <div className="absolute content-stretch flex flex-col h-[12px] items-start left-0 overflow-clip pl-0 pr-[696px] py-0 rounded-[2.23696e+07px] top-0 w-[696px]" data-name="Container">
      <Container7 />
    </div>
  );
}

function Container9() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] h-[12px] left-0 rounded-[2.23696e+07px] top-0 w-[696px]" data-name="Container">
      <div className="absolute inset-0 pointer-events-none shadow-[0px_2px_4px_0px_inset_rgba(0,0,0,0.05)]" />
    </div>
  );
}

function Container10() {
  return (
    <div className="absolute bg-purple-100 h-[12px] left-[36px] rounded-[2.23696e+07px] top-[100px] w-[696px]" data-name="Container">
      <Container8 />
      <Container9 />
    </div>
  );
}

function Button7() {
  return (
    <div className="absolute bg-gradient-to-r from-[#9810fa] h-[40px] left-[596px] opacity-50 rounded-[10px] to-[#7f22fe] top-[429px] w-[117.906px]" data-name="Button">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[59px] not-italic text-[16px] text-center text-nowrap text-white top-[6.33px] translate-x-[-50%] whitespace-pre">Suivant →</p>
    </div>
  );
}

function Container11() {
  return (
    <div className="absolute h-[504px] left-0 top-0 w-[768px]" data-name="Container">
      <Container3 />
      <Paragraph1 />
      <Container6 />
      <Button6 />
      <Container10 />
      <Button7 />
    </div>
  );
}

function Container12() {
  return (
    <div className="absolute bg-white h-[504px] left-[calc(50%-0.17px)] rounded-[16px] top-[121px] translate-x-[-50%] w-[767.667px]" data-name="Container">
      <Container />
      <Container11 />
    </div>
  );
}

function Icon3() {
  return (
    <div className="absolute left-[103px] size-[32px] top-[161px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Icon">
          <path d={svgPaths.p15bb9e00} id="Vector" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p1686b00} id="Vector_2" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p3448af00} id="Vector_3" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d="M5.33333 29.3333H26.6667" id="Vector_4" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p1421cb00} id="Vector_5" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.pe3ecb00} id="Vector_6" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
        </g>
      </svg>
    </div>
  );
}

function App() {
  return (
    <div className="absolute h-[677px] left-0 top-0 w-[894px]" data-name="App" style={{ backgroundImage: "linear-gradient(142.864deg, rgb(238, 242, 255) 0%, rgb(250, 245, 255) 50%, rgb(253, 242, 248) 100%)" }}>
      <Container12 />
      <Icon3 />
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[22px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g clipPath="url(#clip0_3_1468)" id="Icon">
          <path d={svgPaths.p3b74e100} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83333" />
          <path d={svgPaths.p822c380} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83333" />
          <path d={svgPaths.p36a3b900} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83333" />
        </g>
        <defs>
          <clipPath id="clip0_3_1468">
            <rect fill="white" height="22" width="22" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container13() {
  return (
    <div className="relative rounded-[14px] shrink-0 size-[40px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgb(152, 16, 250) 0%, rgb(79, 57, 246) 100%)" }}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon4 />
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 1">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[28px] left-[55.83px] not-italic text-[#101828] text-[18px] text-center text-nowrap top-[-1px] translate-x-[-50%] whitespace-pre">Structura</p>
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#4a5565] text-[12px] text-center text-nowrap whitespace-pre">Algorithm Adventure</p>
    </div>
  );
}

function Container14() {
  return (
    <div className="basis-0 grow h-[44px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Heading />
        <Paragraph8 />
      </div>
    </div>
  );
}

function Button8() {
  return (
    <div className="h-[44px] relative shrink-0 w-[163.229px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative size-full">
        <Container13 />
        <Container14 />
      </div>
    </div>
  );
}

function Button9() {
  return (
    <div className="absolute h-[24px] left-0 top-[8px] w-[42.885px]" data-name="Button">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[21.5px] not-italic text-[#364153] text-[16px] text-center text-nowrap top-[-1.67px] translate-x-[-50%] whitespace-pre">Home</p>
    </div>
  );
}

function Button10() {
  return (
    <div className="absolute h-[24px] left-[74.89px] top-[8px] w-[43.583px]" data-name="Button">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[22px] not-italic text-[#364153] text-[16px] text-center text-nowrap top-[-1.67px] translate-x-[-50%] whitespace-pre">About</p>
    </div>
  );
}

function Button11() {
  return (
    <div className="absolute h-[24px] left-[150.47px] top-[8px] w-[29.26px]" data-name="Button">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[15.5px] not-italic text-[#364153] text-[16px] text-center text-nowrap top-[-1.67px] translate-x-[-50%] whitespace-pre">FAQ</p>
    </div>
  );
}

function Button12() {
  return (
    <div className="absolute h-[24px] left-[211.73px] top-[8px] w-[76.875px]" data-name="Button">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[38px] not-italic text-[#364153] text-[16px] text-center text-nowrap top-[-1.67px] translate-x-[-50%] whitespace-pre">Contact Us</p>
    </div>
  );
}

function Button13() {
  return (
    <div className="absolute bg-gradient-to-r from-[#9810fa] h-[40px] left-[320.6px] rounded-[14px] to-[#4f39f6] top-0 w-[145.927px]" data-name="Button">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[73.5px] not-italic text-[16px] text-center text-nowrap text-white top-[6.33px] translate-x-[-50%] whitespace-pre">Start Learning</p>
    </div>
  );
}

function Container15() {
  return (
    <div className="h-[40px] relative shrink-0 w-[466.531px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Button9 />
        <Button10 />
        <Button11 />
        <Button12 />
        <Button13 />
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex h-[44px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Button8 />
      <Container15 />
    </div>
  );
}

function Navbar() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.8)] content-stretch flex flex-col h-[76.667px] items-start left-0 pb-[0.667px] pt-[16px] px-[24px] top-0 w-[894px]" data-name="Navbar">
      <div aria-hidden="true" className="absolute border-[0px_0px_0.667px] border-gray-200 border-solid inset-0 pointer-events-none" />
      <Container16 />
    </div>
  );
}

function Button14() {
  return (
    <div className="absolute border-2 border-[#dab2ff] border-solid h-[44px] left-[109px] opacity-50 rounded-[10px] top-[550px] w-[141.104px]" data-name="Button">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[69px] not-italic text-[#8200db] text-[16px] text-center text-nowrap top-[7.33px] translate-x-[-50%] whitespace-pre">← Précédent</p>
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[22px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g clipPath="url(#clip0_3_1468)" id="Icon">
          <path d={svgPaths.p3b74e100} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83333" />
          <path d={svgPaths.p822c380} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83333" />
          <path d={svgPaths.p36a3b900} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83333" />
        </g>
        <defs>
          <clipPath id="clip0_3_1468">
            <rect fill="white" height="22" width="22" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container17() {
  return (
    <div className="relative rounded-[14px] shrink-0 size-[40px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgb(152, 16, 250) 0%, rgb(79, 57, 246) 100%)" }}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon5 />
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[28px] left-0 not-italic text-[18px] text-nowrap text-white top-[-1px] whitespace-pre">Structura</p>
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[14px] text-nowrap text-white top-[-1.33px] whitespace-pre">Algorithm Adventure</p>
    </div>
  );
}

function Container18() {
  return (
    <div className="h-[48px] relative shrink-0 w-[129.771px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Heading1 />
        <Paragraph9 />
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex gap-[12px] h-[48px] items-center relative shrink-0 w-full" data-name="Container">
      <Container17 />
      <Container18 />
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="h-[96px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[16px] text-white top-[-1.67px] w-[359px]">Master algorithms and data structures through interactive games and challenges. Learn by doing, progress through levels, and become an Algorithm Professional!</p>
    </div>
  );
}

function Container20() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[164px] items-start left-0 top-0 w-[407px]" data-name="Container">
      <Container19 />
      <Paragraph10 />
    </div>
  );
}

function Heading2() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[28px] left-0 not-italic text-[18px] text-nowrap text-white top-[-1px] whitespace-pre">Quick Links</p>
    </div>
  );
}

function Link() {
  return (
    <div className="absolute content-stretch flex h-[21.333px] items-start left-0 top-[1.33px] w-[42.885px]" data-name="Link">
      <p className="font-['Arial:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">Home</p>
    </div>
  );
}

function ListItem() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="List Item">
      <Link />
    </div>
  );
}

function Link1() {
  return (
    <div className="absolute content-stretch flex h-[21.333px] items-start left-0 top-[1.33px] w-[43.583px]" data-name="Link">
      <p className="font-['Arial:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">About</p>
    </div>
  );
}

function ListItem1() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="List Item">
      <Link1 />
    </div>
  );
}

function Link2() {
  return (
    <div className="absolute content-stretch flex h-[21.333px] items-start left-0 top-[1.33px] w-[29.26px]" data-name="Link">
      <p className="font-['Arial:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">FAQ</p>
    </div>
  );
}

function ListItem2() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="List Item">
      <Link2 />
    </div>
  );
}

function Link3() {
  return (
    <div className="absolute content-stretch flex h-[21.333px] items-start left-0 top-[1.33px] w-[76.875px]" data-name="Link">
      <p className="font-['Arial:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">Contact Us</p>
    </div>
  );
}

function ListItem3() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="List Item">
      <Link3 />
    </div>
  );
}

function List() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[120px] items-start relative shrink-0 w-full" data-name="List">
      <ListItem />
      <ListItem1 />
      <ListItem2 />
      <ListItem3 />
    </div>
  );
}

function Container21() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[164px] items-start left-[439px] top-0 w-[187.5px]" data-name="Container">
      <Heading2 />
      <List />
    </div>
  );
}

function Heading3() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[28px] left-0 not-italic text-[18px] text-nowrap text-white top-[-1px] whitespace-pre">Connect</p>
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.pbf3e180} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p5272800} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Link4() {
  return (
    <div className="bg-[#9810fa] relative rounded-[10px] shrink-0 size-[40px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon6 />
      </div>
    </div>
  );
}

function Icon7() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p2ffa5d80} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Link5() {
  return (
    <div className="bg-[#9810fa] relative rounded-[10px] shrink-0 size-[40px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon7 />
      </div>
    </div>
  );
}

function Icon8() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.peba4c00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M5 7.5H1.66667V17.5H5V7.5Z" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p25677470} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Link6() {
  return (
    <div className="bg-[#9810fa] relative rounded-[10px] shrink-0 size-[40px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon8 />
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex gap-[12px] h-[40px] items-start relative shrink-0 w-full" data-name="Container">
      <Link4 />
      <Link5 />
      <Link6 />
    </div>
  );
}

function Icon9() {
  return (
    <div className="relative shrink-0 size-[14.052px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
        <g id="Icon">
          <path d={svgPaths.p3d9d9100} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.17101" />
          <path d={svgPaths.p3a530d00} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.17101" />
        </g>
      </svg>
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[20px] relative shrink-0 w-[165.448px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[14px] text-nowrap text-white top-[-1.33px] whitespace-pre">contact@techlearning.com</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex gap-[8px] h-[20px] items-center relative shrink-0 w-full" data-name="Container">
      <Icon9 />
      <Text1 />
    </div>
  );
}

function Container24() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[164px] items-start left-[658.5px] top-0 w-[187.5px]" data-name="Container">
      <Heading3 />
      <Container22 />
      <Container23 />
    </div>
  );
}

function Container25() {
  return (
    <div className="h-[164px] relative shrink-0 w-full" data-name="Container">
      <Container20 />
      <Container21 />
      <Container24 />
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="h-[20px] relative shrink-0 w-[227.052px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[14px] text-nowrap text-white top-[-1.33px] whitespace-pre">© 2024 Structura. All rights reserved.</p>
      </div>
    </div>
  );
}

function Link7() {
  return (
    <div className="h-[20px] relative shrink-0 w-[82.552px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[14px] text-nowrap text-white top-[-1.33px] whitespace-pre">Privacy Policy</p>
      </div>
    </div>
  );
}

function Link8() {
  return (
    <div className="h-[20px] relative shrink-0 w-[99.927px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[14px] text-nowrap text-white top-[-1.33px] whitespace-pre">Terms of Service</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="h-[20px] relative shrink-0 w-[206.479px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24px] items-start relative size-full">
        <Link7 />
        <Link8 />
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex h-[52.667px] items-center justify-between pb-0 pt-[0.667px] px-0 relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#1e2939] border-[0.667px_0px_0px] border-solid inset-0 pointer-events-none" />
      <Paragraph11 />
      <Container26 />
    </div>
  );
}

function Footer() {
  return (
    <div className="absolute bg-[#9212ec] content-stretch flex flex-col gap-[32px] h-[307px] items-start left-0 pb-0 pt-[48px] px-[24px] top-[677px] w-[894px]" data-name="Footer">
      <Container25 />
      <Container27 />
    </div>
  );
}

export default function TechLearningGameUi() {
  return (
    <div className="bg-white relative size-full" data-name="Tech Learning Game UI">
      <App />
      <Navbar />
      <Button14 />
      <Footer />
    </div>
  );
}