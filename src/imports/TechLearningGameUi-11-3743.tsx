import svgPaths from "./svg-6nr8bga7te";

function Heading() {
  return (
    <div className="h-[36px] relative shrink-0 w-full" data-name="Heading 1">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[36px] left-0 not-italic text-[#101828] text-[30px] text-nowrap top-[-3px] whitespace-pre">Learning Dashboard</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#4a5565] text-[16px] text-nowrap top-[-1.67px] whitespace-pre">Continue your algorithm adventure</p>
    </div>
  );
}

function Container() {
  return (
    <div className="h-[60px] relative shrink-0 w-[267.188px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Heading />
        <Paragraph />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute content-stretch flex h-[60px] items-center justify-between left-0 top-0 w-[846px]" data-name="Container">
      <Container />
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[36px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
        <g id="Icon">
          <path d={svgPaths.p3b346e80} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
          <path d={svgPaths.pf66c40} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
          <path d={svgPaths.p3e50f580} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
          <path d="M6 33H30" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
          <path d={svgPaths.p241703f0} id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
          <path d={svgPaths.p347ad100} id="Vector_6" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
        </g>
      </svg>
    </div>
  );
}

function Container2() {
  return (
    <div className="relative rounded-[16px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] shrink-0 size-[80px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgb(106, 114, 130) 0%, rgb(74, 85, 101) 100%)" }}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon />
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#4a5565] text-[14px] text-nowrap top-[-1.33px] whitespace-pre">Current Title</p>
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex h-[32px] items-start relative shrink-0 w-full" data-name="Heading 2">
      <p className="font-['Arial:Regular',sans-serif] leading-[32px] not-italic relative shrink-0 text-[#101828] text-[24px] text-nowrap whitespace-pre">Beginner</p>
    </div>
  );
}

function Container3() {
  return <div className="bg-gradient-to-r from-[#6a7282] h-[8px] shrink-0 to-[#4a5565] w-full" data-name="Container" />;
}

function Container4() {
  return (
    <div className="basis-0 bg-gray-200 grow h-[8px] min-h-px min-w-px relative rounded-[2.23696e+07px] shrink-0" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-0 pr-[67.302px] py-0 relative size-full">
          <Container3 />
        </div>
      </div>
    </div>
  );
}

function Text() {
  return (
    <div className="h-[20px] relative shrink-0 w-[19.01px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#4a5565] text-[14px] top-[-1.33px] w-[20px]">0%</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center relative size-full">
          <Container4 />
          <Text />
        </div>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="h-[76px] relative shrink-0 w-[94.313px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph1 />
        <Heading1 />
        <Container5 />
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute content-stretch flex gap-[16px] h-[80px] items-center left-0 top-0 w-[374.333px]" data-name="Container">
      <Container2 />
      <Container6 />
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Icon">
          <path d={svgPaths.p3c76d900} fill="var(--fill-0, #F0B100)" id="Vector" stroke="var(--stroke-0, #F0B100)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container8() {
  return (
    <div className="bg-[#fef9c2] relative rounded-[16px] shrink-0 size-[64px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon1 />
      </div>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#4a5565] text-[14px] text-nowrap top-[-1.33px] whitespace-pre">Total Stars</p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[36px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[36px] left-0 not-italic text-[#101828] text-[30px] text-nowrap top-[-3px] whitespace-pre">0</p>
    </div>
  );
}

function Container9() {
  return (
    <div className="h-[56px] relative shrink-0 w-[62.927px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph2 />
        <Paragraph3 />
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="absolute content-stretch flex gap-[16px] h-[80px] items-center left-[550.33px] top-0 w-[171.167px]" data-name="Container">
      <Container8 />
      <Container9 />
    </div>
  );
}

function Container11() {
  return (
    <div className="h-[80px] relative shrink-0 w-full" data-name="Container">
      <Container7 />
      <Container10 />
    </div>
  );
}

function Container12() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[145.333px] items-start left-0 pb-[0.667px] pt-[32.667px] px-[32.667px] rounded-[24px] top-[92px] w-[846px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.667px] border-gray-100 border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]" />
      <Container11 />
    </div>
  );
}

function Heading4() {
  return (
    <div className="h-[32px] relative shrink-0 w-[198.354px]" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[32px] not-italic relative shrink-0 text-[#101828] text-[24px] text-nowrap whitespace-pre">Your Learning Path</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[24px] relative shrink-0 w-[114.563px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#4a5565] text-[16px] top-[-1.67px] w-[115px]">0 / 7 Completed</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex h-[32px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Heading4 />
      <Container13 />
    </div>
  );
}

function Container15() {
  return (
    <div className="relative rounded-[16px] shrink-0 size-[56px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgb(224, 231, 255) 0%, rgb(243, 232, 255) 100%)" }}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[36px] not-italic relative shrink-0 text-[30px] text-center text-neutral-950 text-nowrap whitespace-pre">🎯</p>
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[28px] left-0 not-italic text-[#101828] text-[18px] text-nowrap top-[-1px] whitespace-pre">Intro to Algorithms</p>
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p17f48400} id="Vector" stroke="var(--stroke-0, #D1D5DC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex gap-[4px] h-[16px] items-start relative shrink-0 w-full" data-name="Container">
      {[...Array(3).keys()].map((_, i) => (
        <Icon2 key={i} />
      ))}
    </div>
  );
}

function Container17() {
  return (
    <div className="basis-0 grow h-[48px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Heading2 />
        <Container16 />
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[56px] items-center left-0 top-0 w-[359px]" data-name="Container">
      <Container15 />
      <Container17 />
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="absolute h-[20px] left-0 top-[72px] w-[359px]" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[179.8px] not-italic text-[#4a5565] text-[14px] text-center text-nowrap top-[-1.33px] translate-x-[-50%] whitespace-pre">Discover what algorithms are and why they matter</p>
    </div>
  );
}

function Container19() {
  return <div className="bg-gradient-to-r from-[#4f39f6] h-[8px] shrink-0 to-[#9810fa] w-full" data-name="Container" />;
}

function Container20() {
  return (
    <div className="absolute bg-gray-200 content-stretch flex flex-col h-[8px] items-start left-0 overflow-clip pl-0 pr-[359px] py-0 rounded-[2.23696e+07px] top-[108px] w-[359px]" data-name="Container">
      <Container19 />
    </div>
  );
}

function Text1() {
  return (
    <div className="absolute bg-indigo-100 h-[36px] left-[112.7px] rounded-[14px] top-[132px] w-[133.604px]" data-name="Text">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[67px] not-italic text-[#432dd7] text-[14px] text-center text-nowrap top-[6.67px] translate-x-[-50%] whitespace-pre">→ Start Learning</p>
    </div>
  );
}

function Container21() {
  return (
    <div className="absolute h-[168px] left-[26px] top-[42px] w-[359px]" data-name="Container">
      <Container18 />
      <Paragraph4 />
      <Container20 />
      <Text1 />
    </div>
  );
}

function Container22() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[-10px] rounded-[14px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] size-[40px] top-[-10px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgb(79, 57, 246) 0%, rgb(152, 16, 250) 100%)" }}>
      <p className="font-['Arial:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-center text-nowrap text-white whitespace-pre">0</p>
    </div>
  );
}

function Button() {
  return (
    <div className="[grid-area:1_/_1] bg-white place-self-stretch relative rounded-[24px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#c6d2ff] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Container21 />
      <Container22 />
    </div>
  );
}

function Container23() {
  return (
    <div className="bg-[#d1d5dc] relative rounded-[16px] shrink-0 size-[56px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[36px] not-italic relative shrink-0 text-[30px] text-center text-neutral-950 text-nowrap whitespace-pre">🔒</p>
      </div>
    </div>
  );
}

function Heading5() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[28px] left-0 not-italic text-[#6a7282] text-[18px] text-nowrap top-[-1px] whitespace-pre">{`Variables & Types`}</p>
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p17f48400} id="Vector" stroke="var(--stroke-0, #D1D5DC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex gap-[4px] h-[16px] items-start relative shrink-0 w-full" data-name="Container">
      {[...Array(3).keys()].map((_, i) => (
        <Icon3 key={i} />
      ))}
    </div>
  );
}

function Container25() {
  return (
    <div className="basis-0 grow h-[48px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Heading5 />
        <Container24 />
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex gap-[12px] h-[56px] items-center relative shrink-0 w-full" data-name="Container">
      <Container23 />
      <Container25 />
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[180.45px] not-italic text-[#99a1af] text-[14px] text-center text-nowrap top-[-1.33px] translate-x-[-50%] whitespace-pre">Learn about storing and managing data</p>
    </div>
  );
}

function Container27() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[92px] items-start left-[26px] top-[80px] w-[359px]" data-name="Container">
      <Container26 />
      <Paragraph5 />
    </div>
  );
}

function Container28() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[-10px] rounded-[14px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] size-[40px] top-[-10px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgb(79, 57, 246) 0%, rgb(152, 16, 250) 100%)" }}>
      <p className="font-['Arial:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-center text-nowrap text-white whitespace-pre">1</p>
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p2566d000} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p1bf79e00} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container29() {
  return (
    <div className="absolute bg-[#99a1af] content-stretch flex items-center justify-center left-[381px] rounded-[14px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] size-[40px] top-[-10px]" data-name="Container">
      <Icon4 />
    </div>
  );
}

function Button1() {
  return (
    <div className="[grid-area:1_/_2] bg-gray-100 place-self-stretch relative rounded-[24px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#d1d5dc] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Container27 />
      <Container28 />
      <Container29 />
    </div>
  );
}

function Container30() {
  return (
    <div className="bg-[#d1d5dc] relative rounded-[16px] shrink-0 size-[56px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[36px] not-italic relative shrink-0 text-[30px] text-center text-neutral-950 text-nowrap whitespace-pre">🔒</p>
      </div>
    </div>
  );
}

function Heading6() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[28px] left-0 not-italic text-[#6a7282] text-[18px] text-nowrap top-[-1px] whitespace-pre">Conditions (if/else)</p>
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p17f48400} id="Vector" stroke="var(--stroke-0, #D1D5DC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex gap-[4px] h-[16px] items-start relative shrink-0 w-full" data-name="Container">
      {[...Array(3).keys()].map((_, i) => (
        <Icon5 key={i} />
      ))}
    </div>
  );
}

function Container32() {
  return (
    <div className="basis-0 grow h-[48px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Heading6 />
        <Container31 />
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex gap-[12px] h-[56px] items-center relative shrink-0 w-full" data-name="Container">
      <Container30 />
      <Container32 />
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[180.27px] not-italic text-[#99a1af] text-[14px] text-center text-nowrap top-[-1.33px] translate-x-[-50%] whitespace-pre">Make decisions in your code</p>
    </div>
  );
}

function Container34() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[92px] items-start left-[26px] top-[42px] w-[359px]" data-name="Container">
      <Container33 />
      <Paragraph6 />
    </div>
  );
}

function Container35() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[-10px] rounded-[14px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] size-[40px] top-[-10px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgb(79, 57, 246) 0%, rgb(152, 16, 250) 100%)" }}>
      <p className="font-['Arial:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-center text-nowrap text-white whitespace-pre">2</p>
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p2566d000} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p1bf79e00} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container36() {
  return (
    <div className="absolute bg-[#99a1af] content-stretch flex items-center justify-center left-[381px] rounded-[14px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] size-[40px] top-[-10px]" data-name="Container">
      <Icon6 />
    </div>
  );
}

function Button2() {
  return (
    <div className="[grid-area:2_/_1] bg-gray-100 place-self-stretch relative rounded-[24px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#d1d5dc] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Container34 />
      <Container35 />
      <Container36 />
    </div>
  );
}

function Container37() {
  return (
    <div className="bg-[#d1d5dc] relative rounded-[16px] shrink-0 size-[56px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[36px] not-italic relative shrink-0 text-[30px] text-center text-neutral-950 text-nowrap whitespace-pre">🔒</p>
      </div>
    </div>
  );
}

function Heading7() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[28px] left-0 not-italic text-[#6a7282] text-[18px] text-nowrap top-[-1px] whitespace-pre">{`Loops (for & while)`}</p>
    </div>
  );
}

function Icon7() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p17f48400} id="Vector" stroke="var(--stroke-0, #D1D5DC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container38() {
  return (
    <div className="content-stretch flex gap-[4px] h-[16px] items-start relative shrink-0 w-full" data-name="Container">
      {[...Array(3).keys()].map((_, i) => (
        <Icon7 key={i} />
      ))}
    </div>
  );
}

function Container39() {
  return (
    <div className="basis-0 grow h-[48px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Heading7 />
        <Container38 />
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex gap-[12px] h-[56px] items-center relative shrink-0 w-full" data-name="Container">
      <Container37 />
      <Container39 />
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[179.67px] not-italic text-[#99a1af] text-[14px] text-center text-nowrap top-[-1.33px] translate-x-[-50%] whitespace-pre">Repeat actions efficiently</p>
    </div>
  );
}

function Container41() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[92px] items-start left-[26px] top-[42px] w-[359px]" data-name="Container">
      <Container40 />
      <Paragraph7 />
    </div>
  );
}

function Container42() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[-10px] rounded-[14px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] size-[40px] top-[-10px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgb(79, 57, 246) 0%, rgb(152, 16, 250) 100%)" }}>
      <p className="font-['Arial:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-center text-nowrap text-white whitespace-pre">3</p>
    </div>
  );
}

function Icon8() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p2566d000} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p1bf79e00} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container43() {
  return (
    <div className="absolute bg-[#99a1af] content-stretch flex items-center justify-center left-[381px] rounded-[14px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] size-[40px] top-[-10px]" data-name="Container">
      <Icon8 />
    </div>
  );
}

function Button3() {
  return (
    <div className="[grid-area:2_/_2] bg-gray-100 place-self-stretch relative rounded-[24px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#d1d5dc] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Container41 />
      <Container42 />
      <Container43 />
    </div>
  );
}

function Container44() {
  return (
    <div className="bg-[#d1d5dc] relative rounded-[16px] shrink-0 size-[56px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[36px] not-italic relative shrink-0 text-[30px] text-center text-neutral-950 text-nowrap whitespace-pre">🔒</p>
      </div>
    </div>
  );
}

function Heading8() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[28px] left-0 not-italic text-[#6a7282] text-[18px] text-nowrap top-[-1px] whitespace-pre">Arrays (Tables)</p>
    </div>
  );
}

function Icon9() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p17f48400} id="Vector" stroke="var(--stroke-0, #D1D5DC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container45() {
  return (
    <div className="content-stretch flex gap-[4px] h-[16px] items-start relative shrink-0 w-full" data-name="Container">
      {[...Array(3).keys()].map((_, i) => (
        <Icon9 key={i} />
      ))}
    </div>
  );
}

function Container46() {
  return (
    <div className="basis-0 grow h-[48px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Heading8 />
        <Container45 />
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="content-stretch flex gap-[12px] h-[56px] items-center relative shrink-0 w-full" data-name="Container">
      <Container44 />
      <Container46 />
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[179.05px] not-italic text-[#99a1af] text-[14px] text-center text-nowrap top-[-1.33px] translate-x-[-50%] whitespace-pre">Store collections of data</p>
    </div>
  );
}

function Container48() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[92px] items-start left-[26px] top-[42px] w-[359px]" data-name="Container">
      <Container47 />
      <Paragraph8 />
    </div>
  );
}

function Container49() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[-10px] rounded-[14px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] size-[40px] top-[-10px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgb(79, 57, 246) 0%, rgb(152, 16, 250) 100%)" }}>
      <p className="font-['Arial:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-center text-nowrap text-white whitespace-pre">4</p>
    </div>
  );
}

function Icon10() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p2566d000} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p1bf79e00} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container50() {
  return (
    <div className="absolute bg-[#99a1af] content-stretch flex items-center justify-center left-[381px] rounded-[14px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] size-[40px] top-[-10px]" data-name="Container">
      <Icon10 />
    </div>
  );
}

function Button4() {
  return (
    <div className="[grid-area:3_/_1] bg-gray-100 place-self-stretch relative rounded-[24px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#d1d5dc] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Container48 />
      <Container49 />
      <Container50 />
    </div>
  );
}

function Container51() {
  return (
    <div className="bg-[#d1d5dc] relative rounded-[16px] shrink-0 size-[56px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[36px] not-italic relative shrink-0 text-[30px] text-center text-neutral-950 text-nowrap whitespace-pre">🔒</p>
      </div>
    </div>
  );
}

function Heading9() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[28px] left-0 not-italic text-[#6a7282] text-[18px] text-nowrap top-[-1px] whitespace-pre">Structs / Structures</p>
    </div>
  );
}

function Icon11() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p17f48400} id="Vector" stroke="var(--stroke-0, #D1D5DC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container52() {
  return (
    <div className="content-stretch flex gap-[4px] h-[16px] items-start relative shrink-0 w-full" data-name="Container">
      {[...Array(3).keys()].map((_, i) => (
        <Icon11 key={i} />
      ))}
    </div>
  );
}

function Container53() {
  return (
    <div className="basis-0 grow h-[48px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Heading9 />
        <Container52 />
      </div>
    </div>
  );
}

function Container54() {
  return (
    <div className="content-stretch flex gap-[12px] h-[56px] items-center relative shrink-0 w-full" data-name="Container">
      <Container51 />
      <Container53 />
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[180.02px] not-italic text-[#99a1af] text-[14px] text-center text-nowrap top-[-1.33px] translate-x-[-50%] whitespace-pre">Group related data together</p>
    </div>
  );
}

function Container55() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[92px] items-start left-[26px] top-[42px] w-[359px]" data-name="Container">
      <Container54 />
      <Paragraph9 />
    </div>
  );
}

function Container56() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[-10px] rounded-[14px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] size-[40px] top-[-10px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgb(79, 57, 246) 0%, rgb(152, 16, 250) 100%)" }}>
      <p className="font-['Arial:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-center text-nowrap text-white whitespace-pre">5</p>
    </div>
  );
}

function Icon12() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p2566d000} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p1bf79e00} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container57() {
  return (
    <div className="absolute bg-[#99a1af] content-stretch flex items-center justify-center left-[381px] rounded-[14px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] size-[40px] top-[-10px]" data-name="Container">
      <Icon12 />
    </div>
  );
}

function Button5() {
  return (
    <div className="[grid-area:3_/_2] bg-gray-100 place-self-stretch relative rounded-[24px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#d1d5dc] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Container55 />
      <Container56 />
      <Container57 />
    </div>
  );
}

function Container58() {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0px,_1fr))] grid-rows-[minmax(0px,_236fr)_minmax(0px,_160fr)_minmax(0px,_160fr)_minmax(0px,_1fr)] h-[788px] relative shrink-0 w-full" data-name="Container">
      <Button />
      <Button1 />
      <Button2 />
      <Button3 />
      <Button4 />
      <Button5 />
    </div>
  );
}

function Container59() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-0 top-[269.33px] w-[846px]" data-name="Container">
      <Container14 />
      <Container58 />
    </div>
  );
}

function Heading10() {
  return (
    <div className="content-stretch flex h-[32px] items-start relative shrink-0 w-full" data-name="Heading 3">
      <p className="basis-0 font-['Arial:Regular',sans-serif] grow leading-[32px] min-h-px min-w-px not-italic relative shrink-0 text-[24px] text-white">Keep Going! 🚀</p>
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[16px] text-indigo-100 top-[-1.67px] w-[331px]">{`You're 0 levels into your journey. 7 more to go!`}</p>
    </div>
  );
}

function Container60() {
  return (
    <div className="h-[64px] relative shrink-0 w-[330.313px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start relative size-full">
        <Heading10 />
        <Paragraph10 />
      </div>
    </div>
  );
}

function Container61() {
  return (
    <div className="h-[60px] relative shrink-0 w-[82.385px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[60px] left-0 not-italic text-[60px] text-nowrap text-white top-[-6px] whitespace-pre">🌱</p>
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div className="content-stretch flex h-[64px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container60 />
      <Container61 />
    </div>
  );
}

function Container63() {
  return (
    <div className="absolute bg-gradient-to-r content-stretch flex flex-col from-[#4f39f6] h-[128px] items-start left-0 pb-0 pt-[32px] px-[32px] rounded-[24px] to-[#9810fa] top-[1354.33px] w-[846px]" data-name="Container">
      <Container62 />
    </div>
  );
}

function Container64() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[-12px] rounded-[14px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] size-[40px] top-[-12px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgb(79, 57, 246) 0%, rgb(152, 16, 250) 100%)" }}>
      <p className="font-['Arial:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-center text-nowrap text-white whitespace-pre">6</p>
    </div>
  );
}

function Icon13() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p2566d000} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p1bf79e00} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container65() {
  return (
    <div className="absolute bg-[#99a1af] content-stretch flex items-center justify-center left-[379px] rounded-[14px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] size-[40px] top-[-12px]" data-name="Container">
      <Icon13 />
    </div>
  );
}

function Container66() {
  return (
    <div className="bg-[#d1d5dc] relative rounded-[16px] shrink-0 size-[56px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[36px] not-italic relative shrink-0 text-[30px] text-center text-neutral-950 text-nowrap whitespace-pre">🔒</p>
      </div>
    </div>
  );
}

function Heading11() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[28px] left-0 not-italic text-[#6a7282] text-[18px] text-nowrap top-[-1px] whitespace-pre">{`Stacks & Queues`}</p>
    </div>
  );
}

function Icon14() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p17f48400} id="Vector" stroke="var(--stroke-0, #D1D5DC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container67() {
  return (
    <div className="content-stretch flex gap-[4px] h-[16px] items-start relative shrink-0 w-full" data-name="Container">
      {[...Array(3).keys()].map((_, i) => (
        <Icon14 key={i} />
      ))}
    </div>
  );
}

function Container68() {
  return (
    <div className="basis-0 grow h-[48px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Heading11 />
        <Container67 />
      </div>
    </div>
  );
}

function Container69() {
  return (
    <div className="content-stretch flex gap-[12px] h-[56px] items-center relative shrink-0 w-full" data-name="Container">
      <Container66 />
      <Container68 />
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[180.04px] not-italic text-[#99a1af] text-[14px] text-center text-nowrap top-[-1.33px] translate-x-[-50%] whitespace-pre">Master special data structures</p>
    </div>
  );
}

function Container70() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[92px] items-start left-[40px] top-[55px] w-[359px]" data-name="Container">
      <Container69 />
      <Paragraph11 />
    </div>
  );
}

function Button6() {
  return (
    <div className="absolute bg-gray-100 border-2 border-[#d1d5dc] border-solid h-[205.673px] left-px rounded-[24px] top-[1112.33px] w-[411px]" data-name="Button">
      <Container64 />
      <Container65 />
      <Container70 />
    </div>
  );
}

function Dashboard() {
  return (
    <div className="absolute h-[1289.333px] left-[24px] top-[108.67px] w-[846px]" data-name="Dashboard">
      <Container1 />
      <Container12 />
      <Container59 />
      <Container63 />
      <Button6 />
    </div>
  );
}

function Icon15() {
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

function Container71() {
  return (
    <div className="relative rounded-[14px] shrink-0 size-[40px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgb(152, 16, 250) 0%, rgb(79, 57, 246) 100%)" }}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon15 />
      </div>
    </div>
  );
}

function Heading12() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[28px] left-0 not-italic text-[18px] text-nowrap text-white top-[-1px] whitespace-pre">Structura</p>
    </div>
  );
}

function Paragraph12() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[14px] text-nowrap text-white top-[-1.33px] whitespace-pre">Algorithm Adventure</p>
    </div>
  );
}

function Container72() {
  return (
    <div className="h-[48px] relative shrink-0 w-[129.771px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Heading12 />
        <Paragraph12 />
      </div>
    </div>
  );
}

function Container73() {
  return (
    <div className="content-stretch flex gap-[12px] h-[48px] items-center relative shrink-0 w-full" data-name="Container">
      <Container71 />
      <Container72 />
    </div>
  );
}

function Paragraph13() {
  return (
    <div className="h-[96px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[16px] text-white top-[-1.67px] w-[359px]">Master algorithms and data structures through interactive games and challenges. Learn by doing, progress through levels, and become an Algorithm Professional!</p>
    </div>
  );
}

function Container74() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[164px] items-start left-0 top-0 w-[407px]" data-name="Container">
      <Container73 />
      <Paragraph13 />
    </div>
  );
}

function Heading3() {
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

function Container75() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[164px] items-start left-[439px] top-0 w-[187.5px]" data-name="Container">
      <Heading3 />
      <List />
    </div>
  );
}

function Heading13() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[28px] left-0 not-italic text-[18px] text-nowrap text-white top-[-1px] whitespace-pre">Connect</p>
    </div>
  );
}

function Icon16() {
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
        <Icon16 />
      </div>
    </div>
  );
}

function Icon17() {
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
        <Icon17 />
      </div>
    </div>
  );
}

function Icon18() {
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
        <Icon18 />
      </div>
    </div>
  );
}

function Container76() {
  return (
    <div className="content-stretch flex gap-[12px] h-[40px] items-start relative shrink-0 w-full" data-name="Container">
      <Link4 />
      <Link5 />
      <Link6 />
    </div>
  );
}

function Icon19() {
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

function Text2() {
  return (
    <div className="h-[20px] relative shrink-0 w-[165.448px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[14px] text-nowrap text-white top-[-1.33px] whitespace-pre">contact@techlearning.com</p>
      </div>
    </div>
  );
}

function Container77() {
  return (
    <div className="content-stretch flex gap-[8px] h-[20px] items-center relative shrink-0 w-full" data-name="Container">
      <Icon19 />
      <Text2 />
    </div>
  );
}

function Container78() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[164px] items-start left-[658.5px] top-0 w-[187.5px]" data-name="Container">
      <Heading13 />
      <Container76 />
      <Container77 />
    </div>
  );
}

function Container79() {
  return (
    <div className="h-[164px] relative shrink-0 w-full" data-name="Container">
      <Container74 />
      <Container75 />
      <Container78 />
    </div>
  );
}

function Paragraph14() {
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

function Container80() {
  return (
    <div className="h-[20px] relative shrink-0 w-[206.479px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24px] items-start relative size-full">
        <Link7 />
        <Link8 />
      </div>
    </div>
  );
}

function Container81() {
  return (
    <div className="content-stretch flex h-[52.667px] items-center justify-between pb-0 pt-[0.667px] px-0 relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#1e2939] border-[0.667px_0px_0px] border-solid inset-0 pointer-events-none" />
      <Paragraph14 />
      <Container80 />
    </div>
  );
}

function Footer() {
  return (
    <div className="absolute bg-[#9212ec] content-stretch flex flex-col gap-[32px] h-[307px] items-start left-[-2px] pb-0 pt-[48px] px-[24px] top-[1627px] w-[894px]" data-name="Footer">
      <Container79 />
      <Container81 />
    </div>
  );
}

function App() {
  return (
    <div className="absolute h-[1934px] left-0 top-0 w-[894px]" data-name="App" style={{ backgroundImage: "linear-gradient(114.809deg, rgb(238, 242, 255) 0%, rgb(250, 245, 255) 50%, rgb(253, 242, 248) 100%)" }}>
      <Dashboard />
      <Footer />
    </div>
  );
}

function Icon20() {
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

function Container82() {
  return (
    <div className="relative rounded-[14px] shrink-0 size-[40px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgb(152, 16, 250) 0%, rgb(79, 57, 246) 100%)" }}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon20 />
      </div>
    </div>
  );
}

function Heading14() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 1">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[28px] left-[55.83px] not-italic text-[#101828] text-[18px] text-center text-nowrap top-[-1px] translate-x-[-50%] whitespace-pre">Structura</p>
    </div>
  );
}

function Paragraph15() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#4a5565] text-[12px] text-center text-nowrap whitespace-pre">Algorithm Adventure</p>
    </div>
  );
}

function Container83() {
  return (
    <div className="basis-0 grow h-[44px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Heading14 />
        <Paragraph15 />
      </div>
    </div>
  );
}

function Button7() {
  return (
    <div className="h-[44px] relative shrink-0 w-[163.229px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative size-full">
        <Container82 />
        <Container83 />
      </div>
    </div>
  );
}

function Button8() {
  return (
    <div className="absolute h-[24px] left-0 top-[8px] w-[42.885px]" data-name="Button">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[21.5px] not-italic text-[#364153] text-[16px] text-center text-nowrap top-[-1.67px] translate-x-[-50%] whitespace-pre">Home</p>
    </div>
  );
}

function Button9() {
  return (
    <div className="absolute h-[24px] left-[74.89px] top-[8px] w-[43.583px]" data-name="Button">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[22px] not-italic text-[#364153] text-[16px] text-center text-nowrap top-[-1.67px] translate-x-[-50%] whitespace-pre">About</p>
    </div>
  );
}

function Button10() {
  return (
    <div className="absolute h-[24px] left-[150.47px] top-[8px] w-[29.26px]" data-name="Button">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[15.5px] not-italic text-[#364153] text-[16px] text-center text-nowrap top-[-1.67px] translate-x-[-50%] whitespace-pre">FAQ</p>
    </div>
  );
}

function Button11() {
  return (
    <div className="absolute h-[24px] left-[211.73px] top-[8px] w-[76.875px]" data-name="Button">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[38px] not-italic text-[#364153] text-[16px] text-center text-nowrap top-[-1.67px] translate-x-[-50%] whitespace-pre">Contact Us</p>
    </div>
  );
}

function Button12() {
  return (
    <div className="absolute bg-gradient-to-r from-[#9810fa] h-[40px] left-[320.6px] rounded-[14px] to-[#4f39f6] top-0 w-[145.927px]" data-name="Button">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[73.5px] not-italic text-[16px] text-center text-nowrap text-white top-[6.33px] translate-x-[-50%] whitespace-pre">Start Learning</p>
    </div>
  );
}

function Container84() {
  return (
    <div className="h-[40px] relative shrink-0 w-[466.531px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Button8 />
        <Button9 />
        <Button10 />
        <Button11 />
        <Button12 />
      </div>
    </div>
  );
}

function Container85() {
  return (
    <div className="content-stretch flex h-[44px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Button7 />
      <Container84 />
    </div>
  );
}

function Navbar() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.8)] content-stretch flex flex-col h-[76.667px] items-start left-0 pb-[0.667px] pt-[16px] px-[24px] top-0 w-[894px]" data-name="Navbar">
      <div aria-hidden="true" className="absolute border-[0px_0px_0.667px] border-gray-200 border-solid inset-0 pointer-events-none" />
      <Container85 />
    </div>
  );
}

export default function TechLearningGameUi() {
  return (
    <div className="bg-white relative size-full" data-name="Tech Learning Game UI">
      <App />
      <Navbar />
    </div>
  );
}