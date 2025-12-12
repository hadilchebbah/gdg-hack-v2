import svgPaths from "./svg-1jbc16z0a2";

function Icon() {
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

function Container() {
  return (
    <div className="relative rounded-[14px] shrink-0 size-[40px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgb(152, 16, 250) 0%, rgb(79, 57, 246) 100%)" }}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon />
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

function Paragraph() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#4a5565] text-[12px] text-center text-nowrap whitespace-pre">Algorithm Adventure</p>
    </div>
  );
}

function Container1() {
  return (
    <div className="basis-0 grow h-[44px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Heading />
        <Paragraph />
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="h-[44px] relative shrink-0 w-[163.229px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative size-full">
        <Container />
        <Container1 />
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute h-[24px] left-0 top-[8px] w-[42.885px]" data-name="Button">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[21.5px] not-italic text-[#364153] text-[16px] text-center text-nowrap top-[-1.67px] translate-x-[-50%] whitespace-pre">Home</p>
    </div>
  );
}

function Button2() {
  return (
    <div className="absolute h-[24px] left-[74.89px] top-[8px] w-[43.583px]" data-name="Button">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[22px] not-italic text-[#364153] text-[16px] text-center text-nowrap top-[-1.67px] translate-x-[-50%] whitespace-pre">About</p>
    </div>
  );
}

function Button3() {
  return (
    <div className="absolute h-[24px] left-[150.47px] top-[8px] w-[29.26px]" data-name="Button">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[15.5px] not-italic text-[#364153] text-[16px] text-center text-nowrap top-[-1.67px] translate-x-[-50%] whitespace-pre">FAQ</p>
    </div>
  );
}

function Button4() {
  return (
    <div className="absolute h-[24px] left-[211.73px] top-[8px] w-[76.875px]" data-name="Button">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[38px] not-italic text-[#364153] text-[16px] text-center text-nowrap top-[-1.67px] translate-x-[-50%] whitespace-pre">Contact Us</p>
    </div>
  );
}

function Button5() {
  return (
    <div className="absolute bg-gradient-to-r from-[#9810fa] h-[40px] left-[320.6px] rounded-[14px] to-[#4f39f6] top-0 w-[145.927px]" data-name="Button">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[73.5px] not-italic text-[16px] text-center text-nowrap text-white top-[6.33px] translate-x-[-50%] whitespace-pre">Start Learning</p>
    </div>
  );
}

function Container2() {
  return (
    <div className="h-[40px] relative shrink-0 w-[466.531px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Button1 />
        <Button2 />
        <Button3 />
        <Button4 />
        <Button5 />
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex h-[44px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Button />
      <Container2 />
    </div>
  );
}

function Navbar() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.8)] content-stretch flex flex-col h-[76.667px] items-start left-0 pb-[0.667px] pt-[16px] px-[24px] top-[-8px] w-[894px]" data-name="Navbar">
      <div aria-hidden="true" className="absolute border-[0px_0px_0.667px] border-gray-200 border-solid inset-0 pointer-events-none" />
      <Container3 />
    </div>
  );
}

function Icon1() {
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

function Container4() {
  return (
    <div className="relative rounded-[14px] shrink-0 size-[40px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgb(152, 16, 250) 0%, rgb(79, 57, 246) 100%)" }}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon1 />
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

function Paragraph1() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[14px] text-nowrap text-white top-[-1.33px] whitespace-pre">Algorithm Adventure</p>
    </div>
  );
}

function Container5() {
  return (
    <div className="h-[48px] relative shrink-0 w-[129.771px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Heading1 />
        <Paragraph1 />
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex gap-[12px] h-[48px] items-center relative shrink-0 w-full" data-name="Container">
      <Container4 />
      <Container5 />
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[96px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[16px] text-white top-[-1.67px] w-[359px]">Master algorithms and data structures through interactive games and challenges. Learn by doing, progress through levels, and become an Algorithm Professional!</p>
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[164px] items-start left-0 top-0 w-[407px]" data-name="Container">
      <Container6 />
      <Paragraph2 />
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

function Container8() {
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

function Icon2() {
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
        <Icon2 />
      </div>
    </div>
  );
}

function Icon3() {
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
        <Icon3 />
      </div>
    </div>
  );
}

function Icon4() {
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
        <Icon4 />
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex gap-[12px] h-[40px] items-start relative shrink-0 w-full" data-name="Container">
      <Link4 />
      <Link5 />
      <Link6 />
    </div>
  );
}

function Icon5() {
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

function Text() {
  return (
    <div className="h-[20px] relative shrink-0 w-[165.448px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[14px] text-nowrap text-white top-[-1.33px] whitespace-pre">contact@techlearning.com</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex gap-[8px] h-[20px] items-center relative shrink-0 w-full" data-name="Container">
      <Icon5 />
      <Text />
    </div>
  );
}

function Container11() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[164px] items-start left-[658.5px] top-0 w-[187.5px]" data-name="Container">
      <Heading3 />
      <Container9 />
      <Container10 />
    </div>
  );
}

function Container12() {
  return (
    <div className="h-[164px] relative shrink-0 w-full" data-name="Container">
      <Container7 />
      <Container8 />
      <Container11 />
    </div>
  );
}

function Paragraph3() {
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

function Container13() {
  return (
    <div className="h-[20px] relative shrink-0 w-[206.479px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24px] items-start relative size-full">
        <Link7 />
        <Link8 />
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex h-[52.667px] items-center justify-between pb-0 pt-[0.667px] px-0 relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#1e2939] border-[0.667px_0px_0px] border-solid inset-0 pointer-events-none" />
      <Paragraph3 />
      <Container13 />
    </div>
  );
}

function Footer() {
  return (
    <div className="absolute bg-[#9212ec] content-stretch flex flex-col gap-[32px] h-[307px] items-start left-px pb-0 pt-[48px] px-[24px] top-[625px] w-[894px]" data-name="Footer">
      <Container12 />
      <Container14 />
    </div>
  );
}

function Container15() {
  return <div className="absolute bg-[rgba(255,255,255,0)] border-[#e9d4ff] border-[3.93px] border-solid h-[500.286px] left-0 rounded-[15.718px] shadow-[0px_0.982px_22.595px_0px_rgba(106,106,106,0.06)] top-0 w-[830.454px]" data-name="Container" />;
}

function Paragraph4() {
  return (
    <div className="basis-0 grow h-[23.578px] min-h-px min-w-px relative shrink-0" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[23.578px] left-0 not-italic text-[#9810fa] text-[15.718px] text-nowrap top-[-0.33px] whitespace-pre">Fill in the Blanks Challenge</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="h-[31.437px] relative shrink-0 w-[228.899px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <Paragraph4 />
      </div>
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[19.648px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p13941f00} id="Vector" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.63733" />
        </g>
      </svg>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="basis-0 grow h-[23.578px] min-h-px min-w-px relative shrink-0" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#6e11b0] text-[16px] top-[-0.33px] w-[103.152px]">Question 3 / 4</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="bg-purple-100 h-[39.296px] relative rounded-[2.19759e+07px] shrink-0 w-[161.175px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[7.859px] items-center px-[15.718px] py-0 relative size-full">
        <Icon6 />
        <Paragraph5 />
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="absolute content-stretch flex h-[39px] items-center justify-between left-[76.56px] top-[40.56px] w-[718px]" data-name="Container">
      <Container16 />
      <Container17 />
    </div>
  );
}

function Icon7() {
  return (
    <div className="absolute left-0 size-[19.648px] top-[1.96px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d="M4.91198 9.00549H8.18664" id="Vector" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.63733" />
          <path d="M6.54929 7.36782V10.6425" id="Vector_2" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.63733" />
          <path d="M12.2801 9.82384H12.2884" id="Vector_3" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.63733" />
          <path d="M14.736 8.18641H14.7443" id="Vector_4" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.63733" />
          <path d={svgPaths.p347c6680} id="Vector_5" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.63733" />
        </g>
      </svg>
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="h-[23.578px] relative shrink-0 w-full" data-name="Paragraph">
      <Icon7 />
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[23.578px] left-[27.51px] not-italic text-[#364153] text-[15.718px] text-nowrap top-[-0.33px] whitespace-pre">Drag the words into the blank spaces:</p>
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="h-[23.578px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[23.578px] left-0 not-italic text-[#364153] text-[15.718px] text-nowrap top-[-0.33px] whitespace-pre">gaming</p>
    </div>
  );
}

function WordBox() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[51.085px] items-start left-0 pb-[1.965px] pt-[13.754px] px-[25.542px] rounded-[13.754px] top-0 w-[102.64px]" data-name="WordBox">
      <div aria-hidden="true" className="absolute border-[#e9d4ff] border-[1.965px] border-solid inset-0 pointer-events-none rounded-[13.754px]" />
      <Paragraph7 />
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="h-[23.578px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[23.578px] left-0 not-italic text-[#364153] text-[15.718px] text-nowrap top-[-0.33px] whitespace-pre">victory</p>
    </div>
  );
}

function WordBox1() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[51.085px] items-start left-[118.36px] pb-[1.965px] pt-[13.754px] px-[25.542px] rounded-[13.754px] top-0 w-[96.5px]" data-name="WordBox">
      <div aria-hidden="true" className="absolute border-[#e9d4ff] border-[1.965px] border-solid inset-0 pointer-events-none rounded-[13.754px]" />
      <Paragraph8 />
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="h-[23.578px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[23.578px] left-0 not-italic text-[#364153] text-[15.718px] text-nowrap top-[-0.33px] whitespace-pre">players</p>
    </div>
  );
}

function WordBox2() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[51.085px] items-start left-[230.58px] pb-[1.965px] pt-[13.754px] px-[25.542px] rounded-[13.754px] top-0 w-[101.76px]" data-name="WordBox">
      <div aria-hidden="true" className="absolute border-[#e9d4ff] border-[1.965px] border-solid inset-0 pointer-events-none rounded-[13.754px]" />
      <Paragraph9 />
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="h-[23.578px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[23.578px] left-0 not-italic text-[#364153] text-[15.718px] text-nowrap top-[-0.33px] whitespace-pre">battle</p>
    </div>
  );
}

function WordBox3() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[51.085px] items-start left-[348.06px] pb-[1.965px] pt-[13.754px] px-[25.542px] rounded-[13.754px] top-0 w-[89.542px]" data-name="WordBox">
      <div aria-hidden="true" className="absolute border-[#e9d4ff] border-[1.965px] border-solid inset-0 pointer-events-none rounded-[13.754px]" />
      <Paragraph10 />
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="h-[23.578px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[23.578px] left-0 not-italic text-[#364153] text-[15.718px] text-nowrap top-[-0.33px] whitespace-pre">champion</p>
    </div>
  );
}

function WordBox4() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[51.085px] items-start left-[453.32px] pb-[1.965px] pt-[13.754px] px-[25.542px] rounded-[13.754px] top-0 w-[119.239px]" data-name="WordBox">
      <div aria-hidden="true" className="absolute border-[#e9d4ff] border-[1.965px] border-solid inset-0 pointer-events-none rounded-[13.754px]" />
      <Paragraph11 />
    </div>
  );
}

function Container19() {
  return (
    <div className="h-[51.085px] relative shrink-0 w-full" data-name="Container">
      <WordBox />
      <WordBox1 />
      <WordBox2 />
      <WordBox3 />
      <WordBox4 />
    </div>
  );
}

function Container20() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[15.718px] h-[90.381px] items-start left-[35.37px] top-[133.61px] w-[759.721px]" data-name="Container">
      <Paragraph6 />
      <Container19 />
    </div>
  );
}

function Icon8() {
  return (
    <div className="absolute left-[23.58px] size-[15.718px] top-[11.79px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p5521d80} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.30986" />
          <path d={svgPaths.p3c94de00} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.30986" />
        </g>
      </svg>
    </div>
  );
}

function Button6() {
  return (
    <div className="absolute bg-gradient-to-b from-[#9810fa] h-[39.296px] left-[calc(50%+0.55px)] rounded-[9.824px] to-[#7f22fe] top-[425.62px] translate-x-[-50%] w-[158.964px]" data-name="Button">
      <Icon8 />
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[23.578px] left-[91.66px] not-italic text-[15.718px] text-center text-nowrap text-white top-[7.53px] translate-x-[-50%] whitespace-pre">Reset Game</p>
    </div>
  );
}

function Container21() {
  return <div className="bg-gradient-to-b from-[#9810fa] h-[11.789px] rounded-[2.19759e+07px] shrink-0 to-[#7f22fe] w-full" data-name="Container" />;
}

function Container22() {
  return (
    <div className="absolute h-[11.789px] left-0 rounded-[2.19759e+07px] top-0 w-[759.721px]" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pl-0 pr-[759.721px] py-0 relative size-full">
          <Container21 />
        </div>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] h-[11.789px] left-0 rounded-[2.19759e+07px] top-0 w-[759.721px]" data-name="Container">
      <div className="absolute inset-0 pointer-events-none shadow-[0px_1.965px_3.93px_0px_inset_rgba(0,0,0,0.05)]" />
    </div>
  );
}

function Container24() {
  return (
    <div className="absolute bg-purple-100 h-[11.789px] left-[35.37px] rounded-[2.19759e+07px] top-[98.24px] w-[759.721px]" data-name="Container">
      <Container22 />
      <Container23 />
    </div>
  );
}

function Container25() {
  return <div className="absolute border-[#9810fa] border-[0px_0px_0px_3.93px] border-solid h-[154.482px] left-0 rounded-[13.754px] top-0 w-[759.721px]" data-name="Container" />;
}

function Text1() {
  return (
    <div className="absolute h-[19.648px] left-[15.72px] top-[7.86px] w-[91.793px]" data-name="Text">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[19.648px] left-0 not-italic text-[#dab2ff] text-[13.754px] text-nowrap top-0 whitespace-pre">____________</p>
    </div>
  );
}

function DropZone() {
  return (
    <div className="absolute bg-white border-[#e9d4ff] border-[1.965px] border-solid h-[39.296px] left-[119.92px] rounded-[9.824px] top-0 w-[137.536px]" data-name="DropZone">
      <Text1 />
    </div>
  );
}

function Text2() {
  return (
    <div className="absolute h-[19.648px] left-[15.72px] top-[7.86px] w-[91.793px]" data-name="Text">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[19.648px] left-0 not-italic text-[#dab2ff] text-[13.754px] text-nowrap top-0 whitespace-pre">____________</p>
    </div>
  );
}

function DropZone1() {
  return (
    <div className="absolute bg-white border-[#e9d4ff] border-[1.965px] border-solid h-[39.296px] left-[329.21px] rounded-[9.824px] top-0 w-[137.536px]" data-name="DropZone">
      <Text2 />
    </div>
  );
}

function Text3() {
  return (
    <div className="absolute h-[19.648px] left-[15.72px] top-[7.86px] w-[91.793px]" data-name="Text">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[19.648px] left-0 not-italic text-[#dab2ff] text-[13.754px] text-nowrap top-0 whitespace-pre">____________</p>
    </div>
  );
}

function DropZone2() {
  return (
    <div className="absolute bg-white border-[#e9d4ff] border-[1.965px] border-solid h-[39.296px] left-[3.93px] rounded-[9.824px] top-[39.3px] w-[137.536px]" data-name="DropZone">
      <Text3 />
    </div>
  );
}

function Text4() {
  return (
    <div className="absolute h-[19.648px] left-[15.72px] top-[7.86px] w-[91.793px]" data-name="Text">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[19.648px] left-0 not-italic text-[#dab2ff] text-[13.754px] text-nowrap top-0 whitespace-pre">____________</p>
    </div>
  );
}

function DropZone3() {
  return (
    <div className="absolute bg-white border-[#e9d4ff] border-[1.965px] border-solid h-[39.296px] left-[220.1px] rounded-[9.824px] top-[39.3px] w-[137.536px]" data-name="DropZone">
      <Text4 />
    </div>
  );
}

function Text5() {
  return (
    <div className="absolute h-[19.648px] left-[15.72px] top-[7.86px] w-[91.793px]" data-name="Text">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[19.648px] left-0 not-italic text-[#dab2ff] text-[13.754px] text-nowrap top-0 whitespace-pre">____________</p>
    </div>
  );
}

function DropZone4() {
  return (
    <div className="absolute bg-white border-[#e9d4ff] border-[1.965px] border-solid h-[39.296px] left-[568.99px] rounded-[9.824px] top-[39.3px] w-[137.536px]" data-name="DropZone">
      <Text5 />
    </div>
  );
}

function Paragraph12() {
  return (
    <div className="absolute h-[107.327px] left-[23.58px] top-[23.58px] w-[712.566px]" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[28.735px] left-0 not-italic text-[#1e2939] text-[17.683px] top-[4.58px] w-[116.905px]">In the world of</p>
      <DropZone />
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[28.735px] left-[261.39px] not-italic text-[#1e2939] text-[17.683px] top-[4.58px] w-[64.838px]">, skilled</p>
      <DropZone1 />
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[28.735px] left-[470.67px] not-italic text-[#1e2939] text-[17.683px] top-[4.58px] w-[154.237px]">compete in an epic</p>
      <DropZone2 />
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[28.735px] left-[145.39px] not-italic text-[#1e2939] text-[17.683px] top-[43.88px] w-[71.715px]">to claim</p>
      <DropZone3 />
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[28.735px] left-[361.56px] not-italic text-[#1e2939] text-[17.683px] top-[43.88px] w-[204.339px]">and become the ultimate</p>
      <DropZone4 />
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[28.735px] left-0 not-italic text-[#1e2939] text-[17.683px] text-nowrap top-[78.59px] whitespace-pre">!</p>
    </div>
  );
}

function Container26() {
  return (
    <div className="absolute bg-gradient-to-b from-[#f3e8ff] h-[154.482px] left-[35.37px] rounded-[13.754px] to-[#ede9fe] top-[247.56px] w-[759.721px]" data-name="Container">
      <Container25 />
      <Paragraph12 />
    </div>
  );
}

function Button7() {
  return (
    <div className="absolute bg-gradient-to-r from-[#9810fa] h-[40px] left-[661.56px] opacity-50 rounded-[10px] to-[#7f22fe] top-[420.56px] w-[117.906px]" data-name="Button">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[59px] not-italic text-[16px] text-center text-nowrap text-white top-[6.33px] translate-x-[-50%] whitespace-pre">Suivant →</p>
    </div>
  );
}

function Icon9() {
  return (
    <div className="absolute left-[31.56px] size-[32px] top-[42.56px]" data-name="Icon">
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

function Button8() {
  return (
    <div className="absolute border-2 border-[#dab2ff] border-solid h-[44px] left-[38px] opacity-50 rounded-[10px] top-[426px] w-[141.104px]" data-name="Button">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[69px] not-italic text-[#8200db] text-[16px] text-center text-nowrap top-[6.33px] translate-x-[-50%] whitespace-pre">← Précédent</p>
    </div>
  );
}

function Container27() {
  return (
    <div className="absolute h-[600px] left-[-0.44px] top-[-0.44px] w-[831px]" data-name="Container">
      <Container18 />
      <Container20 />
      <Button6 />
      <Container24 />
      <Container26 />
      <Button7 />
      <Icon9 />
      <Button8 />
    </div>
  );
}

function WordExercise() {
  return (
    <div className="bg-white h-[501px] relative rounded-[15.718px] shrink-0 w-full" data-name="WordExercise">
      <Container15 />
      <Container27 />
    </div>
  );
}

function PageWithWordBoxes() {
  return (
    <div className="absolute content-stretch flex flex-col h-[532px] items-start left-px pb-0 pt-[31.437px] px-[31.437px] top-[66px] w-[893px]" data-name="Page with Word Boxes" style={{ backgroundImage: "linear-gradient(149.216deg, rgb(250, 245, 255) 0%, rgb(255, 255, 255) 50%, rgb(250, 245, 255) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
      <WordExercise />
    </div>
  );
}

export default function TechLearningGameUi() {
  return (
    <div className="bg-white relative size-full" data-name="Tech Learning Game UI">
      <Navbar />
      <Footer />
      <PageWithWordBoxes />
    </div>
  );
}