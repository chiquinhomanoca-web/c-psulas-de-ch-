import {useEffect, useState} from 'react';

const WEEKDAYS_PT = [
  'Domingo',
  'Segunda-feira',
  'Terça-feira',
  'Quarta-feira',
  'Quinta-feira',
  'Sexta-feira',
  'Sábado',
] as const;

export function getPortugueseWeekday(date: Date = new Date()): string {
  try {
    const formatted = new Intl.DateTimeFormat('pt-PT', {
      weekday: 'long',
      timeZone: 'Europe/Lisbon',
    }).format(date);
    if (formatted) {
      return formatted.charAt(0).toUpperCase() + formatted.slice(1);
    }
  } catch {
    // Fallback to local weekday below if Intl fails
  }
  return WEEKDAYS_PT[date.getDay()];
}

export function useCurrentWeekday(): string {
  const [weekday, setWeekday] = useState<string>(() => getPortugueseWeekday());

  useEffect(() => {
    const syncWeekday = () => {
      const current = getPortugueseWeekday();
      setWeekday((prev) => (prev !== current ? current : prev));
    };

    syncWeekday();
    const interval = window.setInterval(syncWeekday, 5_000);
    window.addEventListener('focus', syncWeekday);
    document.addEventListener('visibilitychange', syncWeekday);

    return () => {
      window.clearInterval(interval);
      window.removeEventListener('focus', syncWeekday);
      document.removeEventListener('visibilitychange', syncWeekday);
    };
  }, []);

  return weekday;
}
