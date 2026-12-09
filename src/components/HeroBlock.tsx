interface HeroBlockProps {
  onCtaClick: () => void;
}

export function HeroBlock({onCtaClick}: HeroBlockProps) {
  return (
    <div className="mx-auto flex max-w-[680px] flex-col items-center px-4 text-center">
      <h1 className="font-countdown text-[25px] leading-[1.18] font-black tracking-[-0.015em] text-[#5C3226] sm:text-[34px]">
        <span className="block sm:whitespace-nowrap">Aprende a fazer cápsulas de chá</span>
        <span className="block sm:whitespace-nowrap">e café gourmet - sem açúcar -,</span>
        <span className="block sm:whitespace-nowrap">
          prontas para{' '}
          <span className="italic font-black text-[#C4716A]">oferecer ou vender</span>
        </span>
        <span className="mt-0.5 block sm:whitespace-nowrap">
          em{' '}
          <span className="inline-block rounded-[9px] bg-[#5C3226] px-3 py-[1px] leading-[1.15] text-white">
            24 horas
          </span>
        </span>
      </h1>

      <div className="mt-6 w-full max-w-[520px] overflow-hidden rounded-2xl shadow-sm">
        <img
          src="/assets/images/hero-mockup.png"
          alt="Cápsulas de Autor — A arte de criar cápsulas de chá e café gourmet"
          referrerPolicy="no-referrer"
          className="h-auto w-full object-cover"
        />
      </div>

      <button
        type="button"
        onClick={onCtaClick}
        className="font-countdown animate-cta-pop mt-6 w-full max-w-[380px] cursor-pointer rounded-full bg-[#5C3226] px-8 py-3.5 text-sm font-extrabold tracking-wide text-white uppercase shadow-sm transition-[background-color,box-shadow,transform] duration-200 hover:scale-[1.04] hover:bg-[#49261C] hover:shadow-md active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C3226] whitespace-nowrap"
      >
        QUERO O MEU PACK
      </button>
    </div>
  );
}
