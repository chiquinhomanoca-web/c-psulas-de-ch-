import {useEffect, useState} from 'react';
import {CheckSquare, ChevronDown, Coffee, Gift, Zap} from 'lucide-react';
import {useCurrentWeekday} from '../utils/weekday';

interface OfferCountdownProps {
  onAddToCart: () => void;
}

export function OfferCountdown({onAddToCart}: OfferCountdownProps) {
  // Starts at 09 minutes and 44 seconds (584 seconds) matching the screenshot
  const [secondsLeft, setSecondsLeft] = useState(9 * 60 + 44);
  const [guaranteeOpen, setGuaranteeOpen] = useState(false);
  const weekday = useCurrentWeekday();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 15 * 60));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div id="oferta" className="mx-auto max-w-[500px] px-4">
      <div className="overflow-hidden rounded-2xl shadow-sm">
        <img
          src="/assets/images/bundle-premium.png"
          alt="Bundle Premium Cápsulas de Autor + 4 Bónus"
          referrerPolicy="no-referrer"
          className="h-auto w-full object-cover"
        />
      </div>

      <div id="oferta-detalhes" className="mt-4 scroll-mt-6 text-left">
        <p className="text-[11px] font-medium tracking-[0.14em] text-[#7A635B] uppercase tabular-nums">
          +3.758 DOWNLOADS
        </p>

        <h2 className="mt-1.5 text-[24px] leading-[1.2] font-medium text-[#3D251E] sm:text-[26px]">
          Cápsulas Gourmet Rentáveis: Cria, Personaliza e Vende + 4 BÓNUS
        </h2>

        <div className="mt-2.5 flex items-baseline gap-2.5 tabular-nums">
          <span className="text-sm text-[#8F7A73] line-through">€ 35,98</span>
          <span className="text-base font-medium text-[#3D251E]">€ 9,90</span>
        </div>

        <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-3 py-1 text-xs font-semibold text-white">
          <Gift className="h-3.5 w-3.5 text-[#F5B041]" aria-hidden="true" />
          <span>Oferta -75% OFF (apenas 20 vagas)</span>
        </div>

        {/* Countdown Card */}
        <div className="font-countdown mt-3 rounded-[18px] border-2 border-[#D9A96B] bg-[#5C3226] px-5 py-5 text-center text-white shadow-sm">
          <p className="text-[18px] leading-tight font-black tracking-[0.01em] uppercase sm:text-[20px]">
            OFERTA{' '}
            <span className="underline decoration-white decoration-2 underline-offset-[4px]">
              DE HOJE{' '}
              <span className="text-[#F2C98D] underline decoration-[#F2C98D] decoration-2 underline-offset-[4px]">
                {weekday.toUpperCase()}
              </span>
            </span>
          </p>

          <p className="mx-auto mt-2.5 max-w-[390px] text-[13px] leading-[1.45] font-normal text-white/95">
            O teu lugar vai estar reservado durante{' '}
            <span className="font-bold underline decoration-white decoration-[1.5px] underline-offset-2">
              15 minutos
            </span>
            . Caso não acedas,{' '}
            <strong className="font-bold text-white">
              o desconto será cedido à pessoa seguinte.
            </strong>
          </p>

          <div
            className="mt-3.5 flex items-start justify-center gap-4 tabular-nums"
            aria-live="off"
          >
            <div className="flex min-w-[68px] flex-col items-center">
              <span className="text-[36px] leading-none font-black text-[#F2C98D] sm:text-[40px]">
                {mins}
              </span>
              <span className="mt-1.5 text-[11px] font-bold tracking-wide text-white">
                Minutos
              </span>
            </div>
            <span className="pt-0.5 text-[34px] leading-none font-black text-[#F2C98D] sm:text-[38px]">
              :
            </span>
            <div className="flex min-w-[68px] flex-col items-center">
              <span className="text-[36px] leading-none font-black text-[#F2C98D] sm:text-[40px]">
                {secs}
              </span>
              <span className="mt-1.5 text-[11px] font-bold tracking-wide text-white">
                Segundos
              </span>
            </div>
          </div>
        </div>

        <p className="mt-3 flex items-center gap-1.5 text-xs text-[#4A332D]">
          <Zap className="h-3.5 w-3.5 fill-[#F5A623] text-[#F5A623]" aria-hidden="true" />
          <span>
            Últimas <strong className="font-bold underline underline-offset-2">3</strong> vagas em
            oferta!
          </span>
        </p>

        <a
          href="https://checkout.escalepay.com/3537301"
          target="_blank"
          rel="noopener noreferrer"
          onClick={onAddToCart}
          className="mt-3 block w-full cursor-pointer rounded-full bg-[#7AC25B] px-6 py-3.5 text-center text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#69B14B] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AC25B]"
        >
          Adicionar ao carrinho
        </a>

        {/* Guarantee Accordion */}
        <div className="mt-4 border-y border-[#E6D6D1]">
          <button
            type="button"
            onClick={() => setGuaranteeOpen((prev) => !prev)}
            aria-expanded={guaranteeOpen}
            className="flex w-full cursor-pointer items-center justify-between gap-3 py-3 text-left text-xs text-[#4A332D] transition-colors hover:text-[#3D251E]"
          >
            <span className="flex items-center gap-2.5">
              <CheckSquare className="h-4 w-4 shrink-0 text-[#5C3226]" aria-hidden="true" />
              <Coffee className="h-4 w-4 shrink-0 text-[#6B8FA3]" aria-hidden="true" />
              <span>Garantia: recebes todo o material ou devolvemos o teu dinheiro</span>
            </span>
            <ChevronDown
              className={`h-4 w-4 shrink-0 text-[#7A635B] transition-transform duration-200 ${
                guaranteeOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
          {guaranteeOpen && (
            <div className="pb-3 pl-7 text-xs leading-relaxed text-[#6B5149]">
              Tens acesso imediato a todo o material digital e aos 4 bónus gratuitos após a
              confirmação. Se não ficares satisfeita nos primeiros 7 dias, devolvemos 100% do valor
              investido sem complicações.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
