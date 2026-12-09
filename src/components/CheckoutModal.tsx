import {useState, type FormEvent} from 'react';
import {CheckCircle2, Lock, ShieldCheck, X} from 'lucide-react';
import {trackPixelEvent} from '../utils/pixel';

interface CheckoutModalProps {
  open: boolean;
  onClose: () => void;
}

export function CheckoutModal({open, onClose}: CheckoutModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName) {
      setError('Por favor, indica o teu nome completo.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Por favor, insere um endereço de email válido.');
      return;
    }
    setError('');
    trackPixelEvent('Purchase', {value: 9.9, currency: 'EUR'});
    setConfirmed(true);
  };

  const handleResetAndClose = () => {
    setConfirmed(false);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
    >
      <div className="relative w-full max-w-[460px] rounded-2xl bg-[#FBF1EE] p-6 text-[#3D251E] shadow-xl">
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Fechar janela"
          className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#6B5149] transition-colors hover:bg-[#F5E1DC] hover:text-[#3D251E]"
        >
          <X className="h-5 w-5" />
        </button>

        {!confirmed ? (
          <>
            <h3 id="checkout-modal-title" className="pr-8 text-xl font-bold text-[#5C3226]">
              Finalizar o teu Pack Premium
            </h3>
            <p className="mt-1 text-xs text-[#6B5149]">
              Acesso imediato no teu email + os 4 Bónus incluídos gratuitamente hoje.
            </p>

            <div className="mt-4 rounded-xl bg-white p-4 shadow-xs">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-[#3D251E]">
                    Cápsulas Gourmet Rentáveis + 4 BÓNUS
                  </p>
                  <p className="mt-0.5 text-xs text-[#6B5149]">
                    Guia completo + Lista de materiais + Curso em vídeo + Calculadora Excel
                  </p>
                </div>
                <div className="shrink-0 text-right tabular-nums">
                  <p className="text-xs text-[#8F7A73] line-through">€ 35,98</p>
                  <p className="text-base font-extrabold text-[#5C3226]">€ 9,90</p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3" noValidate>
              <div>
                <label htmlFor="checkout-name" className="block text-xs font-semibold text-[#5C3226]">
                  Nome completo
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex.: Maria Oliveira"
                  className="mt-1 w-full rounded-lg border border-[#E2CEC8] bg-white px-3.5 py-2.5 text-sm text-[#3D251E] placeholder:text-[#A8928B] focus:border-[#5C3226] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-email"
                  className="block text-xs font-semibold text-[#5C3226]"
                >
                  Email para envio do acesso
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="o-teu-email@exemplo.com"
                  className="mt-1 w-full rounded-lg border border-[#E2CEC8] bg-white px-3.5 py-2.5 text-sm text-[#3D251E] placeholder:text-[#A8928B] focus:border-[#5C3226] focus:outline-none"
                />
              </div>

              {error && (
                <p className="rounded-lg bg-[#FBE5E3] px-3 py-2 text-xs font-medium text-[#A93D36]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#7AC25B] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#69B14B]"
              >
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span>Garantir acesso por € 9,90</span>
              </button>

              <p className="flex items-center justify-center gap-1.5 pt-1 text-[11px] text-[#6B5149]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#5C3226]" aria-hidden="true" />
                <span>Compra segura com garantia de devolução de 7 dias</span>
              </p>
            </form>
          </>
        ) : (
          <div className="py-4 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#7AC25B]" aria-hidden="true" />
            <h3 id="checkout-modal-title" className="mt-3 text-xl font-bold text-[#5C3226]">
              Reserva confirmada!
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4A332D]">
              Obrigada, <strong>{name}</strong>! O teu Pack <strong>Cápsulas de Autor + 4 Bónus</strong>{' '}
              ficou reservado com o desconto de 75% para <strong>{email}</strong>.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-5 w-full cursor-pointer rounded-full bg-[#5C3226] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#49261C]"
            >
              Voltar à página
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
