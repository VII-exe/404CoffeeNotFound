import { RetroButton } from '@/components/ui/RetroButton'
import { useI18n } from '@/hooks/useI18n'
import type { Lang } from '@/i18n/messages'

export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { lang, t, setLang } = useI18n()

  const options: readonly { lang: Lang; short: string; htmlLang: string; name: string }[] = [
    { lang: 'pt-BR', short: 'PT', htmlLang: 'pt-BR', name: t.language.ptName },
    { lang: 'en', short: 'EN', htmlLang: 'en', name: t.language.enName },
  ]

  return (
    <div role="group" aria-label={t.language.groupLabel} className={`flex gap-1 ${className}`}>
      {options.map((option) => (
        <RetroButton
          key={option.lang}
          size="icon"
          variant={lang === option.lang ? 'primary' : 'secondary'}
          aria-pressed={lang === option.lang}
          aria-label={`${option.short}, ${option.name}`}
          lang={option.htmlLang}
          onClick={() => setLang(option.lang)}
          className="text-[0.9375rem]"
        >
          {option.short}
        </RetroButton>
      ))}
    </div>
  )
}
