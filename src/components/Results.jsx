import { useEffect, useRef } from 'react'
import { calculateScore, percentage } from '../themeResults.js'
import { primaryButton, secondaryButton } from '../ui.js'
import Correction from './Correction.jsx'
import Ko from './Ko.jsx'

function Stat({ label, value }) {
  return (
    <div className="rounded-xl border border-[#e4e9f1] bg-white p-4">
      <dt className="text-sm text-[#788397]">{label}</dt>
      <dd className="mt-1 text-xl font-bold">{value}</dd>
    </div>
  )
}

function Results({ session, answers, onRestart, onHome }) {
  const headingRef = useRef(null)
  const { correct, total } = calculateScore(session.questions, answers)
  const isExam = session.type === 'exam'
  const lastQuestion = session.questions[total - 1]

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  return (
    <div>
      <h1 ref={headingRef} tabIndex={-1} className="font-display text-4xl tracking-tight outline-none">Série terminée !</h1>
      <p className="mt-3 text-[#647086]">{session.title}</p>
      <p className="mt-5 text-xl font-bold">Votre résultat : {correct} / {total}</p>
      <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Stat label="Bonnes réponses" value={correct} />
        <Stat label="Mauvaises réponses" value={total - correct} />
        <Stat label="Réussite" value={`${percentage(correct, total)} %`} />
      </dl>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" onClick={onRestart} className={primaryButton}>{isExam ? 'Nouvelle simulation' : 'Recommencer ce thème'}</button>
        <button type="button" onClick={onHome} className={secondaryButton}>Retour à l’accueil</button>
      </div>
      {isExam ? (
        <section className="mt-10">
          <h2 className="font-display text-3xl">Correction</h2>
          <div className="mt-5 space-y-4">
            {session.questions.map((question, index) => (
              <article key={question.id} className="rounded-2xl border border-[#e4e9f1] bg-white p-5 sm:p-6">
                <h3 className="mb-4 font-bold">{index + 1}. {question.question}<Ko size="text-sm" className="font-normal">{question.ko?.question}</Ko></h3>
                <Correction question={question} selectedId={answers[index]} />
              </article>
            ))}
          </div>
        </section>
      ) : (
        <section className="mt-10">
          <h2 className="font-display text-2xl">Correction de la dernière question</h2>
          <p className="mb-4 mt-4 font-bold">{lastQuestion.question}<Ko size="text-sm" className="font-normal">{lastQuestion.ko?.question}</Ko></p>
          <Correction question={lastQuestion} selectedId={answers[total - 1]} />
        </section>
      )}
    </div>
  )
}

export default Results
