import { ArrowRight, BookOpen, ClipboardList } from 'lucide-react'
import { choiceCard } from '../ui.js'

function Home({ onThemes, onExam }) {
  return (
    <>
      <h1 className="font-display text-4xl tracking-tight sm:text-5xl">Préparez votre examen civique.</h1>
      <p className="mt-4 leading-7 text-[#647086]">Choisissez comment vous souhaitez vous entraîner.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <button type="button" onClick={onThemes} className={`${choiceCard} p-6`}>
          <BookOpen size={24} className="text-[#3454a3]" aria-hidden="true" />
          <span className="mt-5 block text-lg font-bold">Choisir un thème</span>
          <span className="mt-2 block text-sm leading-6 text-[#788397]">Avancez à votre rythme avec une correction après chaque question.</span>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#3454a3]">Voir les thèmes <ArrowRight size={16} aria-hidden="true" /></span>
        </button>
        <button type="button" onClick={onExam} className={`${choiceCard} p-6`}>
          <ClipboardList size={24} className="text-[#3454a3]" aria-hidden="true" />
          <span className="mt-5 block text-lg font-bold">Simuler un examen</span>
          <span className="mt-2 block text-sm leading-6 text-[#788397]">20 questions aléatoires, avec le résultat et les corrections à la fin.</span>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#3454a3]">Commencer <ArrowRight size={16} aria-hidden="true" /></span>
        </button>
      </div>
      <p className="mt-6 text-sm text-[#788397]">Seuls les résultats des thèmes terminés sont enregistrés dans ce navigateur. Une série en cours n’est pas conservée.</p>
    </>
  )
}

export default Home
