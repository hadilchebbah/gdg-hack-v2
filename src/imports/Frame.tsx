function Button() {
  return (
    <div className="h-[41.471px] opacity-50 relative rounded-[9.425px] shrink-0 w-[132.995px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#dab2ff] border-[1.885px] border-solid inset-0 pointer-events-none rounded-[9.425px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[22.621px] left-[67.12px] not-italic text-[#8200db] text-[15.08px] text-center text-nowrap top-[7.85px] translate-x-[-50%] whitespace-pre">← Précédent</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-gradient-to-r from-[#9810fa] h-[37.701px] opacity-50 relative rounded-[9.425px] shrink-0 to-[#7f22fe] w-[111.13px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[22.621px] left-[55.74px] not-italic text-[15.08px] text-center text-nowrap text-white top-[5.97px] translate-x-[-50%] whitespace-pre">Suivant →</p>
      </div>
    </div>
  );
}

export default function Frame() {
  return (
    <div className="content-stretch flex items-center justify-between relative size-full" data-name="Frame">
      <Button />
      <Button1 />
    </div>
  );
}