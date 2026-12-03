import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { backButton, primaryButton } from '../ui.js'
import Correction from './Correction.jsx'
import Ko from './Ko.jsx'

function AnswerOption({ answer, selected, validated, onSelect }) {
  const style = validated && answer.correcte
    ? 'border-[#9ccbb0] bg-[#f0f8f3]'
    : validated && selected
      ? 'border-[#e8a7a0] bg-[#fff5f3]'
      : selected
        ? 'border-[#8da4d4] bg-[#f2f5fc]'
        : 'border-[#e8ecf2] bg-white'

  return (
    <label className={`flex items-start gap-3 rounded-xl border p-4 text-sm leading-6 text-[#34415b] ${style} ${validated ? 'cursor-default' : 'cursor-pointer hover:border-[#aabbdc]'}`}>
      <input type="radio" name="answer" value={answer.id} checked={selected} onChange={() => onSelect(answer.id)} className="mt-1 h-4 w-4 shrink-0 accent-[#3454a3]" />
      <span>
        <strong className="mr-2">{answer.id}.</strong>{answer.texte}
        <Ko className="mt-0.5 text-[#788397]">{answer.ko?.texte}</Ko>
      </span>
      {validated && answer.correcte && <span className="ml-auto shrink-0 font-bold text-[#48775c]">Bonne réponse</span>}
    </label>
  )
}

function Session({ session, onQuit, onFinish }) {
  const [index, setIndex] = useState(0)
  const [selectedId, setSelectedId] = useState(null)
  const [validated, setValidated] = useState(false)
  const [answers, setAnswers] = useState([])
  const legendRef = useRef(null)

  useEffect(() => {
    legendRef.current?.focus()
  }, [index])

  const question = session.questions[index]
  const isLast = index === session.questions.length - 1
  const isExam = session.type === 'exam'

  function goToNext() {
    setIndex((current) => current + 1)
    setSelectedId(null)
    setValidated(false)
  }

  function submit(event) {
    event.preventDefault()
    if (!selectedId || validated) return
    const nextAnswers = [...answers, selectedId]
    setAnswers(nextAnswers)
    if (isLast) onFinish(nextAnswers)
    else if (isExam) goToNext()
    else setValidated(true)
  }

  return (
    <>
      <button type="button" onClick={onQuit} className={backButton}><ArrowLeft size={16} aria-hidden="true" /> Quitter la série</button>
      <div className="mt-7 rounded-2xl border border-[#e4e9f1] bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="font-semibold text-[#3454a3]">{session.title}</span>
          <span className="text-[#788397]">Question {index + 1} sur {session.questions.length}</span>
        </div>
        <progress className="mt-3 h-2 w-full overflow-hidden rounded-full accent-[#3454a3]" value={index + (validated ? 1 : 0)} max={session.questions.length} aria-label="Progression de la série" />
        <form onSubmit={submit} className="mt-8">
          <fieldset disabled={validated}>
            <legend ref={legendRef} tabIndex={-1} className="font-display text-2xl leading-snug text-[#172446] outline-none sm:text-3xl">
              {question.question}
              <Ko size="text-base" className="mt-2 font-sans font-normal text-[#647086]">{question.ko?.question}</Ko>
            </legend>
            <div className="mt-6 space-y-3">
              {question.reponses.map((answer) => (
                <AnswerOption key={answer.id} answer={answer} selected={selectedId === answer.id} validated={validated} onSelect={setSelectedId} />
              ))}
            </div>
          </fieldset>
          {validated ? (
            <div className="mt-6" aria-live="polite">
              <Correction question={question} selectedId={selectedId} />
              <button type="button" onClick={goToNext} className={`${primaryButton} mt-6`}>Question suivante <ArrowRight size={16} aria-hidden="true" /></button>
            </div>
          ) : (
            <button type="submit" disabled={!selectedId} className={`${primaryButton} mt-6`}>
              {isExam ? (isLast ? 'Terminer la simulation' : 'Question suivante') : 'Valider ma réponse'} <ArrowRight size={16} aria-hidden="true" />
            </button>
          )}
        </form>
      </div>
    </>
  )
}

export default Session
