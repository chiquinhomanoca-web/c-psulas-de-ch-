import {useState} from 'react';
import {Minus, Plus} from 'lucide-react';
import {FAQ_ITEMS} from '../data/landingData';

interface FaqSectionProps {
  onCtaClick: () => void;
}

export function FaqSection({onCtaClick}: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="mx-auto max-w-[540px] px-4">
      <h2 className="font-countdown text-center text-[24px] font-black tracking-tight text-[#5C3226] sm:text-[28px]">
        Perguntas <span className="text-[#C4716A]">frequentes</span>
      </h2>

      <div className="mt-6 space-y-2.5">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className="rounded-xl border border-[#EFE2DE] bg-white shadow-[0_1px_2px_rgba(92,50,38,0.04)]"
            >
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors hover:bg-[#FFFBF9]"
              >
                <span className="text-[13.5px] font-bold text-[#3D251E]">{item.question}</span>
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F5D3CF] text-[#8F3E37]">
                  {isOpen ? (
                    <Minus className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                  ) : (
                    <Plus className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                  )}
                </span>
              </button>

              {isOpen && (
                <div className="border-t border-[#F3E7E4] px-5 pt-2.5 pb-3.5 text-[13px] leading-relaxed text-[#5C443D]">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onCtaClick}
        className="mt-7 w-full cursor-pointer rounded-full bg-[#7AC25B] px-6 py-3.5 text-[14px] font-medium text-white shadow-sm transition-colors duration-150 hover:bg-[#69B14B] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AC25B]"
      >
        Quero o meu pack agora
      </button>
    </div>
  );
}
