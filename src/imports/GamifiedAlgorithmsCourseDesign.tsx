import svgPaths from "./svg-vzbfebzsxe";

function Icon() {
  return (
    <div className="h-[24px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[61.08%_58.33%_8.42%_29.17%]" data-name="Vector">
        <div className="absolute inset-[-13.66%_-33.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 10">
            <path d={svgPaths.p1e730a00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[61.08%_29.17%_8.42%_58.33%]" data-name="Vector">
        <div className="absolute inset-[-13.66%_-33.33%_-13.66%_-33.34%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 10">
            <path d={svgPaths.p2ceb6700} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[62.5%] left-3/4 right-[8.33%] top-[16.67%]" data-name="Vector">
        <div className="absolute inset-[-20%_-25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 7">
            <path d={svgPaths.p3740aa40} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[91.67%_16.67%_8.33%_16.67%]" data-name="Vector">
        <div className="absolute inset-[-1px_-6.25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 2">
            <path d="M1 1H17" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[8.33%]" data-name="Vector">
        <div className="absolute inset-[-7.69%_-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 15">
            <path d={svgPaths.p1160bf80} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[62.5%] left-[8.33%] right-3/4 top-[16.67%]" data-name="Vector">
        <div className="absolute inset-[-20%_-25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 7">
            <path d={svgPaths.p35718680} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="bg-gradient-to-b from-[#9810fa] relative rounded-[14px] shrink-0 size-[48px] to-[#7f22fe]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-0 pt-[12px] px-[12px] relative size-full">
        <Icon />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Container">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#6e11b0] text-[14px] top-[-1.33px] w-[43px]">Level0</p>
    </div>
  );
}

function Heading() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 1">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[28px] left-0 not-italic text-[#1e2939] text-[20px] text-nowrap top-[-2.33px] whitespace-pre">Intro to Algorithms</p>
    </div>
  );
}

function Container2() {
  return (
    <div className="basis-0 grow h-[48px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container1 />
        <Heading />
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="h-[48px] relative shrink-0 w-[228.391px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative size-full">
        <Container />
        <Container2 />
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="h-[32px] relative shrink-0 w-[19.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular','Noto_Sans_Symbols2:Regular',sans-serif] leading-[32px] not-italic relative shrink-0 text-[24px] text-neutral-950 text-nowrap whitespace-pre">☆</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="h-[32px] relative shrink-0 w-[67.984px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-start relative size-full">
        {[...Array(3).keys()].map((_, i) => (
          <Container4 key={i} />
        ))}
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex h-[48px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container3 />
      <Container5 />
    </div>
  );
}

function Container7() {
  return <div className="bg-gradient-to-b from-[#9810fa] h-[12px] shadow-[0px_4px_6px_-4px_rgba(0,0,0,0.1)] shrink-0 to-[#7f22fe] w-full" data-name="Container" />;
}

function Container8() {
  return (
    <div className="bg-[#e9d4ff] h-[12px] relative rounded-[1.11848e+07px] shrink-0 w-full" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pl-0 pr-[662px] py-0 relative size-full">
          <Container7 />
        </div>
      </div>
    </div>
  );
}

function LevelHeader() {
  return (
    <div className="bg-white h-[128px] relative rounded-[16px] shrink-0 w-full" data-name="LevelHeader">
      <div aria-hidden="true" className="absolute border-2 border-[#e9d4ff] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-start pb-[2px] pt-[26px] px-[26px] relative size-full">
          <Container6 />
          <Container8 />
        </div>
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="h-[24px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[12.48%_12.48%_12.5%_12.49%]" data-name="Vector">
        <div className="absolute inset-[-5.55%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <path d={svgPaths.p4558300} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[29.17%] left-1/4 right-1/4 top-[70.83%]" data-name="Vector">
        <div className="absolute inset-[-1px_-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 2">
            <path d="M1 1H13" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="bg-gradient-to-b from-[#9810fa] relative rounded-[14px] shrink-0 size-[48px] to-[#7f22fe]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-0 pt-[12px] px-[12px] relative size-full">
        <Icon1 />
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 2">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[28px] left-0 not-italic text-[#1e2939] text-[20px] text-nowrap top-[-2.33px] whitespace-pre">Recipe: How to Make Mhajeb</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#364153] text-[14px] text-nowrap top-[-1.33px] whitespace-pre">Drag and drop to arrange the steps in the correct order</p>
    </div>
  );
}

function Container10() {
  return (
    <div className="basis-0 grow h-[48px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Heading1 />
        <Paragraph />
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex gap-[12px] h-[48px] items-center relative shrink-0 w-full" data-name="Container">
      <Container9 />
      <Container10 />
    </div>
  );
}

function Text() {
  return (
    <div className="absolute content-stretch flex h-[18.667px] items-start left-0 top-[0.67px] w-[97.885px]" data-name="Text">
      <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#f57c00] text-[14px] text-nowrap whitespace-pre">💡 Instructions:</p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[21px] relative shrink-0 w-full" data-name="Paragraph">
      <Text />
    </div>
  );
}

function Container12() {
  return (
    <div className="bg-[#fff8e1] h-[96px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-[#ffd54f] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="size-full">
        <div className="content-stretch flex flex-col items-start pb-[2px] pt-[18px] px-[18px] relative size-full">
          <Paragraph1 />
          <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#1e2939] text-[14px] w-[593px]">Click and hold on a step, then drag it to reorder. Arrange the recipe steps in the correct sequence!</p>
        </div>
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[20px] relative shrink-0 w-[7.547px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#9810fa] text-[14px] text-nowrap top-[-1.33px] whitespace-pre">1</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="bg-white relative rounded-[1.11848e+07px] shrink-0 size-[40px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-[#dab2ff] border-solid inset-0 pointer-events-none rounded-[1.11848e+07px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pl-[2px] pr-[2.005px] py-[2px] relative size-full">
        <Text1 />
      </div>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[24px] relative shrink-0 w-[460.807px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#364153] text-[16px] text-nowrap top-[-1.67px] whitespace-pre">Prepare the chachouka</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="h-[36px] relative shrink-0 w-[41.193px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[36px] left-0 not-italic text-[30px] text-neutral-950 text-nowrap top-[-3px] whitespace-pre">🍅</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="bg-white h-[76px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-[#e9d4ff] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center pl-[18px] pr-[2px] py-[2px] relative size-full">
          <Container13 />
          <Paragraph2 />
          <Container14 />
        </div>
      </div>
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[20px] relative shrink-0 w-[7.547px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#9810fa] text-[14px] text-nowrap top-[-1.33px] whitespace-pre">2</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="bg-white relative rounded-[1.11848e+07px] shrink-0 size-[40px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-[#dab2ff] border-solid inset-0 pointer-events-none rounded-[1.11848e+07px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pl-[2px] pr-[2.005px] py-[2px] relative size-full">
        <Text2 />
      </div>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[24px] relative shrink-0 w-[460.807px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#364153] text-[16px] text-nowrap top-[-1.67px] whitespace-pre">Serve and eat</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="h-[36px] relative shrink-0 w-[41.193px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[36px] left-0 not-italic text-[30px] text-neutral-950 text-nowrap top-[-3px] whitespace-pre">🍽️</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="bg-white h-[76px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-[#e9d4ff] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center pl-[18px] pr-[2px] py-[2px] relative size-full">
          <Container16 />
          <Paragraph3 />
          <Container17 />
        </div>
      </div>
    </div>
  );
}

function Text3() {
  return (
    <div className="h-[20px] relative shrink-0 w-[7.547px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#9810fa] text-[14px] text-nowrap top-[-1.33px] whitespace-pre">3</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="bg-white relative rounded-[1.11848e+07px] shrink-0 size-[40px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-[#dab2ff] border-solid inset-0 pointer-events-none rounded-[1.11848e+07px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pl-[2px] pr-[2.005px] py-[2px] relative size-full">
        <Text3 />
      </div>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="h-[24px] relative shrink-0 w-[460.807px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#364153] text-[16px] text-nowrap top-[-1.67px] whitespace-pre">Make the dough</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="h-[36px] relative shrink-0 w-[41.193px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[36px] left-0 not-italic text-[30px] text-neutral-950 text-nowrap top-[-3px] whitespace-pre">🫓</p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="bg-white h-[76px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-[#e9d4ff] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center pl-[18px] pr-[2px] py-[2px] relative size-full">
          <Container19 />
          <Paragraph4 />
          <Container20 />
        </div>
      </div>
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[20px] relative shrink-0 w-[7.547px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#9810fa] text-[14px] text-nowrap top-[-1.33px] whitespace-pre">4</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="bg-white relative rounded-[1.11848e+07px] shrink-0 size-[40px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-[#dab2ff] border-solid inset-0 pointer-events-none rounded-[1.11848e+07px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pl-[2px] pr-[2.005px] py-[2px] relative size-full">
        <Text4 />
      </div>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="h-[24px] relative shrink-0 w-[460.807px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#364153] text-[16px] text-nowrap top-[-1.67px] whitespace-pre">Add filling to center</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="h-[36px] relative shrink-0 w-[41.193px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[36px] left-0 not-italic text-[30px] text-neutral-950 text-nowrap top-[-3px] whitespace-pre">🥄</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="bg-white h-[76px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-[#e9d4ff] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center pl-[18px] pr-[2px] py-[2px] relative size-full">
          <Container22 />
          <Paragraph5 />
          <Container23 />
        </div>
      </div>
    </div>
  );
}

function Text5() {
  return (
    <div className="h-[20px] relative shrink-0 w-[7.547px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#9810fa] text-[14px] text-nowrap top-[-1.33px] whitespace-pre">5</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="bg-white relative rounded-[1.11848e+07px] shrink-0 size-[40px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-[#dab2ff] border-solid inset-0 pointer-events-none rounded-[1.11848e+07px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pl-[2px] pr-[2.005px] py-[2px] relative size-full">
        <Text5 />
      </div>
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="h-[24px] relative shrink-0 w-[460.807px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#364153] text-[16px] text-nowrap top-[-1.67px] whitespace-pre">Fold and seal the edges</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="h-[36px] relative shrink-0 w-[41.193px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[36px] left-0 not-italic text-[30px] text-neutral-950 text-nowrap top-[-3px] whitespace-pre">👐</p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="bg-white h-[76px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-[#e9d4ff] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center pl-[18px] pr-[2px] py-[2px] relative size-full">
          <Container25 />
          <Paragraph6 />
          <Container26 />
        </div>
      </div>
    </div>
  );
}

function Text6() {
  return (
    <div className="h-[20px] relative shrink-0 w-[7.547px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#9810fa] text-[14px] text-nowrap top-[-1.33px] whitespace-pre">6</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="bg-white relative rounded-[1.11848e+07px] shrink-0 size-[40px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-[#dab2ff] border-solid inset-0 pointer-events-none rounded-[1.11848e+07px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pl-[2px] pr-[2.005px] py-[2px] relative size-full">
        <Text6 />
      </div>
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="h-[24px] relative shrink-0 w-[460.807px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#364153] text-[16px] text-nowrap top-[-1.67px] whitespace-pre">Fry on griddle until golden</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="h-[36px] relative shrink-0 w-[41.193px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[36px] left-0 not-italic text-[30px] text-neutral-950 text-nowrap top-[-3px] whitespace-pre">🍳</p>
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="bg-white h-[76px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-[#e9d4ff] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center pl-[18px] pr-[2px] py-[2px] relative size-full">
          <Container28 />
          <Paragraph7 />
          <Container29 />
        </div>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] h-[516px] items-start relative shrink-0 w-full" data-name="Container">
      <Container15 />
      <Container18 />
      <Container21 />
      <Container24 />
      <Container27 />
      <Container30 />
    </div>
  );
}

function Container32() {
  return <div className="h-[36px] shrink-0 w-full" data-name="Container" />;
}

function RecipeIntro() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[24px] h-[835px] items-start pb-[2px] pt-[34px] px-[34px] relative rounded-[16px] shrink-0 w-[727px]" data-name="RecipeIntro">
      <div aria-hidden="true" className="absolute border-2 border-[#e9d4ff] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Container11 />
      <Container12 />
      <Container31 />
      <Container32 />
    </div>
  );
}

function App() {
  return (
    <div className="bg-[#f3f4ff] h-[1040px] relative shrink-0 w-full" data-name="App">
      <div className="size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-start pb-0 pt-[32px] px-[24px] relative size-full">
          <LevelHeader />
          <RecipeIntro />
        </div>
      </div>
    </div>
  );
}

export default function GamifiedAlgorithmsCourseDesign() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="Gamified Algorithms Course Design">
      <App />
    </div>
  );
}