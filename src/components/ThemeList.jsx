import { ArrowLeft, ArrowRight } from 'lucide-react'
import { percentage } from '../themeResults.js'
import { backButton, choiceCard } from '../ui.js'

function ThemeList({ themes, results, onBack, onStart }) {
  const completed = themes.map((theme) => results[theme.theme]).filter(Boolean)
  const correct = completed.reduce((sum, result) => sum + result.correct, 0)
  const total = completed.reduce((sum, result) => sum + result.total, 0)

  return (
    <>
      <button type="button" onClick={onBack} className={backButton}><ArrowLeft size={16} aria-hidden="true" /> Retour</button>
      <h1 className="font-display mt-7 text-4xl tracking-tight">Choisissez un thème</h1>
      <div className="mt-7 grid gap-3 sm:grid-cols-2">
        {themes.map((theme) => {
          const result = results[theme.theme]
          return (
            <button key={theme.theme} type="button" onClick={() => onStart(theme)} className={`${choiceCard} flex items-center justify-between gap-4 p-5`}>
              <span>
                <span className="block font-bold text-[#23345a]">{theme.theme}</span>
                <span className="mt-1 block text-sm text-[#788397]">{theme.questions.length} questions</span>
                <span className="mt-3 block text-sm font-medium text-[#3454a3]">
                  {result ? `Dernier résultat : ${result.correct} / ${result.total} (${percentage(result.correct, result.total)} %)` : 'Pas encore terminé'}
                </span>
              </span>
              <ArrowRight size={19} className="shrink-0 text-[#6c82b4]" aria-hidden="true" />
            </button>
          )
        })}
      </div>
      <section className="mt-8 rounded-2xl border border-[#e4e9f1] bg-white p-6">
        <h2 className="font-display text-2xl">Bilan de vos thèmes</h2>
        <p className="mt-2 text-sm text-[#788397]">{completed.length} thème(s) terminé(s) sur {themes.length}. Seul le dernier résultat de chaque thème est pris en compte.</p>
        {completed.length > 0 ? (
          <p className="mt-4 text-sm leading-6 text-[#34415b]">
            <strong>{correct}</strong> bonne{correct > 1 ? 's' : ''} réponse{correct > 1 ? 's' : ''} · <strong>{total - correct}</strong> mauvaise{total - correct > 1 ? 's' : ''} réponse{total - correct > 1 ? 's' : ''} · <strong>{percentage(correct, total)} %</strong> de réussite
          </p>
        ) : <p className="mt-4 text-sm text-[#788397]">Terminez un thème pour voir votre bilan.</p>}
      </section>
    </>
  )
}

export default ThemeList
