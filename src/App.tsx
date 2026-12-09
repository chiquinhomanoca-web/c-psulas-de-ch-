import {useRef, useState} from 'react';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Coffee,
  DollarSign,
  Gift,
  HelpCircle,
  Star,
} from 'lucide-react';
import {FaqSection} from './components/FaqSection';
import {HeroBlock} from './components/HeroBlock';
import {OfferCountdown} from './components/OfferCountdown';
import {trackPixelEvent} from './utils/pixel';
import {useCurrentWeekday} from './utils/weekday';
import {
  BENEFITS,
  BONUSES,
  PAIN_POINTS,
  REVIEWS_COL_BOTTOM,
  REVIEWS_COL_LEFT_TOP,
  REVIEWS_COL_RIGHT_TOP,
  SHOWCASE_SLIDES,
  WHATSAPP_SLIDES,
  type PainPointItem,
  type ReviewItem,
} from './data/landingData';

function PainPointIcon({type}: {type: PainPointItem['icon']}) {
  switch (type) {
    case 'help':
      return <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />;
    case 'gift':
      return <Gift className="h-3.5 w-3.5" aria-hidden="true" />;
    case 'dollar':
      return <DollarSign className="h-3.5 w-3.5" aria-hidden="true" />;
    case 'coffee':
      return <Coffee className="h-3.5 w-3.5" aria-hidden="true" />;
  }
}

function ReviewGroupCard({reviews}: {reviews: ReviewItem[]}) {
  return (
    <div className="rounded-xl border border-[#ECECEC] bg-white px-5 py-4 shadow-[0_1px_4px_rgba(0,0,0,0.03)]">
      {reviews.map((review, index) => (
        <div
          key={review.id}
          className={`${index > 0 ? 'mt-4 border-t border-[#EEEEEE] pt-4' : ''}`}
        >
          <p className="text-[13px] font-bold text-[#2E1E19]">{review.name}</p>
          <div className="mt-0.5 flex items-center gap-0.5" aria-label="5 de 5 estrelas">
            {Array.from({length: 5}).map((_, i) => (
              <Star
                key={i}
                className="h-3.5 w-3.5 fill-[#F5B82E] text-[#F5B82E]"
                aria-hidden="true"
              />
            ))}
          </div>
          <p className="mt-1.5 text-[12px] leading-[1.48] text-[#4A3833]">{review.text}</p>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [showcaseIndex, setShowcaseIndex] = useState(0);
  const [whatsappIndex, setWhatsappIndex] = useState(0);
  const [reviewsExpanded, setReviewsExpanded] = useState(true);
  const weekday = useCurrentWeekday();
  const whatsappTrackRef = useRef<HTMLDivElement>(null);

  const scrollToOffer = () => {
    const el = document.getElementById('oferta');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const scrollToOfferDetails = () => {
    const el = document.getElementById('oferta-detalhes');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const scrollToWhatsappSlide = (index: number) => {
    const clamped = (index + WHATSAPP_SLIDES.length) % WHATSAPP_SLIDES.length;
    setWhatsappIndex(clamped);
    const track = whatsappTrackRef.current;
    if (track) {
      track.scrollTo({
        left: clamped * track.clientWidth,
        behavior: 'smooth',
      });
    }
  };

  const handleWhatsappScroll = () => {
    const track = whatsappTrackRef.current;
    if (!track || track.clientWidth === 0) return;
    const nextIdx = Math.round(track.scrollLeft / track.clientWidth);
    if (nextIdx !== whatsappIndex && nextIdx >= 0 && nextIdx < WHATSAPP_SLIDES.length) {
      setWhatsappIndex(nextIdx);
    }
  };

  const currentShowcase = SHOWCASE_SLIDES[showcaseIndex];

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#FBF1EE] text-[#3D251E]">
      {/* 1. HERO SECTION */}
      <section className="bg-[#FBF1EE] pt-8 pb-12 sm:pt-12 sm:pb-14">
        <HeroBlock onCtaClick={scrollToOffer} />
      </section>

      {/* 2. PAIN POINTS & CAROUSEL SECTION */}
      <section className="bg-[#F5E1DC] py-12 sm:py-14">
        <div className="mx-auto max-w-[680px] px-4">
          <h2 className="font-countdown text-center text-[24px] font-black tracking-tight text-[#5C3226] sm:text-[28px]">
            Identificas-te com <span className="text-[#C4716A]">isto</span>?
          </h2>

          <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {PAIN_POINTS.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-3 rounded-xl bg-white px-4 py-4 shadow-[0_1px_3px_rgba(92,50,38,0.06)]"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F5E1DC] text-[#C4716A]">
                  <PainPointIcon type={item.icon} />
                </span>
                <p className="text-[13px] leading-[1.45] text-[#4A332D]">
                  {item.beforeBold}
                  <strong className="font-bold text-[#3D251E]">{item.bold}</strong>
                  {item.afterBold}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive Showcase Carousel */}
          <div className="mx-auto mt-8 max-w-[540px]">
            <div className="group relative overflow-hidden rounded-2xl bg-white shadow-sm">
              <img
                src={currentShowcase.image}
                alt={currentShowcase.alt}
                referrerPolicy="no-referrer"
                className="aspect-square w-full object-cover"
              />
              <button
                type="button"
                aria-label="Slide anterior"
                onClick={() =>
                  setShowcaseIndex(
                    (prev) => (prev - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length,
                  )
                }
                className="absolute top-1/2 left-2.5 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/85 text-[#5C3226] opacity-80 shadow-sm transition-opacity hover:bg-white sm:opacity-0 sm:group-hover:opacity-100"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Próximo slide"
                onClick={() => setShowcaseIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length)}
                className="absolute top-1/2 right-2.5 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/85 text-[#5C3226] opacity-80 shadow-sm transition-opacity hover:bg-white sm:opacity-0 sm:group-hover:opacity-100"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-3 flex items-center justify-center gap-1.5">
              {SHOWCASE_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Ver imagem ${idx + 1}`}
                  onClick={() => setShowcaseIndex(idx)}
                  className={`h-1.5 cursor-pointer rounded-full transition-all ${
                    idx === showcaseIndex ? 'w-5 bg-[#C4716A]' : 'w-1.5 bg-[#D8BBB4]'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="mt-7 text-center">
            <p className="font-countdown mx-auto max-w-[460px] text-[18px] leading-snug font-extrabold italic text-[#5C3226] sm:text-[20px]">
              Imagina transformar uma simples chávena de chá num presente{' '}
              <span className="text-[#C4716A]">inesquecível</span>.
            </p>
            <div className="mx-auto mt-3 h-[3px] w-10 rounded-full bg-[#D9A79F]" />
          </div>
        </div>
      </section>

      {/* 3. BENEFITS SECTION */}
      <section className="bg-[#FBF1EE] pt-12 pb-10 sm:pt-14 sm:pb-12">
        <div className="mx-auto max-w-[680px] px-4">
          <h2 className="font-countdown text-center text-[24px] font-black tracking-tight text-[#5C3226] sm:text-[28px]">
            O que vais <span className="text-[#C4716A]">conseguir</span>
          </h2>

          <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {BENEFITS.map((benefit) => (
              <div
                key={benefit.id}
                className="flex items-start gap-3 rounded-xl bg-white px-4 py-4 shadow-[0_1px_3px_rgba(92,50,38,0.06)]"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#5C3226] text-white">
                  <Check className="h-3.5 w-3.5 stroke-[2.75]" aria-hidden="true" />
                </span>
                <p className="text-[13px] leading-[1.45] text-[#4A332D]">
                  {benefit.parts.map((part, i) =>
                    part.bold ? (
                      <strong key={i} className="font-bold text-[#3D251E]">
                        {part.text}
                      </strong>
                    ) : (
                      <span key={i}>{part.text}</span>
                    ),
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. MAIN OFFER & COUNTDOWN SECTION */}
      <section className="bg-[#FBF1EE] pt-4 pb-12 sm:pb-14">
        <OfferCountdown
          onAddToCart={() => {
            trackPixelEvent('InitiateCheckout', {value: 9.9, currency: 'EUR'});
          }}
        />
      </section>

      {/* 5. 4 FREE BONUSES SECTION */}
      <section className="bg-[#F5E1DC] py-12 sm:py-14">
        <div className="mx-auto max-w-[680px] px-4">
          <h2 className="font-countdown text-center text-[24px] leading-[1.25] font-black tracking-tight text-[#5C3226] sm:text-[28px]">
            Hoje {weekday} levas <span className="text-[#C4716A]">GRÁTIS</span> estes
            <br />
            <span className="mt-1.5 inline-block rounded-lg bg-[#5C3226] px-3.5 py-0.5 text-white">
              4 BÓNUS
            </span>
          </h2>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {BONUSES.map((bonus) => (
              <article
                key={bonus.id}
                className="flex flex-col rounded-2xl bg-white p-4 shadow-[0_2px_8px_rgba(92,50,38,0.06)]"
              >
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={bonus.image}
                    alt={bonus.title}
                    referrerPolicy="no-referrer"
                    className="aspect-square w-full object-cover"
                  />
                </div>

                <div className="mt-3.5 flex flex-1 flex-col items-start">
                  <span className="inline-block rounded-full bg-[#5C3226] px-3 py-1 text-[10px] font-bold tracking-wider text-white uppercase">
                    {bonus.badge}
                  </span>

                  <h3 className="mt-2.5 text-[15px] leading-snug font-extrabold text-[#5C3226]">
                    {bonus.title}
                  </h3>

                  <p className="mt-1.5 flex-1 text-[12.5px] leading-[1.45] text-[#5C443D]">
                    {bonus.description}
                  </p>

                  <span className="mt-3 inline-block rounded-full bg-[#C4716A] px-3.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase">
                    HOJE GRÁTIS
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. REVIEWS SECTION */}
      <section className="bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-[660px] px-4">
          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={() => setReviewsExpanded((prev) => !prev)}
              aria-expanded={reviewsExpanded}
              className="inline-flex cursor-pointer items-center gap-2 text-sm text-[#3D251E] transition-opacity hover:opacity-80"
            >
              <span className="flex items-center gap-1" aria-hidden="true">
                {Array.from({length: 5}).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-[#F5B82E] text-[#F5B82E]" />
                ))}
              </span>
              <span className="font-medium tabular-nums">12 Avaliações</span>
              <ChevronDown
                className={`h-4 w-4 text-[#4A332D] transition-transform duration-200 ${
                  reviewsExpanded ? '' : '-rotate-90'
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          {reviewsExpanded && (
            <div className="mt-5 grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-4">
                <ReviewGroupCard reviews={REVIEWS_COL_LEFT_TOP} />
                <ReviewGroupCard reviews={REVIEWS_COL_BOTTOM} />
              </div>
              <div>
                <ReviewGroupCard reviews={REVIEWS_COL_RIGHT_TOP} />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 7. WHATSAPP TESTIMONIALS SECTION */}
      <section className="bg-[#F5E1DC] py-12 sm:py-14">
        <div className="mx-auto max-w-[540px] px-4 text-center">
          <h2 className="font-countdown text-[24px] font-black tracking-tight text-[#5C3226] sm:text-[28px]">
            Testemunhos de <span className="text-[#C4716A]">clientes</span>
          </h2>

          <div className="group relative mx-auto mt-6 max-w-[310px]">
            <div
              ref={whatsappTrackRef}
              onScroll={handleWhatsappScroll}
              className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth rounded-2xl shadow-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {WHATSAPP_SLIDES.map((slide) => (
                <div key={slide.id} className="w-full shrink-0 snap-center">
                  {slide.type === 'image' && slide.image ? (
                    <div className="overflow-hidden rounded-2xl bg-white">
                      <img
                        src={slide.image}
                        alt={slide.alt || 'Conversa de WhatsApp de cliente satisfeita'}
                        referrerPolicy="no-referrer"
                        className="h-auto w-full object-cover select-none"
                        draggable={false}
                      />
                    </div>
                  ) : (
                    <div className="flex h-full min-h-[520px] flex-col overflow-hidden rounded-2xl bg-[#EFEAE2] text-left">
                      <div className="flex items-center gap-2.5 bg-[#075E54] px-3.5 py-2.5 text-white">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C4716A] text-xs font-bold">
                          {slide.name?.charAt(0)}
                        </div>
                        <div>
                          <p className="text-xs font-semibold">{slide.name}</p>
                          <p className="text-[10px] text-white/80">online</p>
                        </div>
                      </div>
                      <div className="flex-1 space-y-2.5 p-3.5">
                        <div className="mx-auto w-fit rounded-md bg-white/90 px-2.5 py-0.5 text-[10px] text-[#555]">
                          Hoje
                        </div>
                        {slide.messages?.map((msg, i) => (
                          <div
                            key={i}
                            className={`max-w-[85%] rounded-lg px-3 py-2 text-[11.5px] leading-snug shadow-xs ${
                              msg.sender === 'client'
                                ? 'bg-white text-[#222]'
                                : 'ml-auto bg-[#DCF8C6] text-[#222]'
                            }`}
                          >
                            <p>{msg.text}</p>
                            <p className="mt-1 text-right text-[9px] text-[#777] tabular-nums">
                              {msg.time}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <button
              type="button"
              aria-label="Testemunho anterior"
              onClick={() => scrollToWhatsappSlide(whatsappIndex - 1)}
              className="absolute top-1/2 -left-4 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-[#5C3226] shadow-sm transition-transform hover:scale-105"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Próximo testemunho"
              onClick={() => scrollToWhatsappSlide(whatsappIndex + 1)}
              className="absolute top-1/2 -right-4 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-[#5C3226] shadow-sm transition-transform hover:scale-105"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 flex items-center justify-center gap-1.5">
            {WHATSAPP_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Ver testemunho ${idx + 1}`}
                onClick={() => scrollToWhatsappSlide(idx)}
                className={`h-1.5 cursor-pointer rounded-full transition-all ${
                  idx === whatsappIndex ? 'w-5 bg-[#C4716A]' : 'w-1.5 bg-[#D8BBB4]'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 8. MEET THE CREATOR SECTION */}
      <section className="bg-[#FBF1EE] py-12 sm:py-14">
        <div className="mx-auto max-w-[540px] px-4 text-center">
          <h2 className="font-countdown text-[24px] font-black tracking-tight text-[#5C3226] sm:text-[28px]">
            Conhece a <span className="text-[#C4716A]">criadora</span>
          </h2>

          <div className="mx-auto mt-6 max-w-[460px] overflow-hidden rounded-2xl shadow-sm">
            <img
              src="/assets/images/creator.png"
              alt="Criadora de cápsulas de chá e café gourmet e autora de Cápsulas de Autor"
              referrerPolicy="no-referrer"
              className="h-auto w-full object-cover"
            />
          </div>

          <p className="mx-auto mt-4 max-w-[380px] text-[12.5px] leading-relaxed text-[#4A332D]">
            <strong className="font-bold text-[#3D251E]">
              Criadora de cápsulas de chá e café gourmet
            </strong>{' '}
            e autora de Cápsulas de Autor.
          </p>
        </div>
      </section>

      {/* 9. FAQ & FINAL CTA SECTION */}
      <section className="bg-[#FBF1EE] pt-4 pb-16">
        <FaqSection onCtaClick={scrollToOfferDetails} />
      </section>
    </div>
  );
}
