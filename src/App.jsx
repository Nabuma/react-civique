import { useEffect, useState } from 'react'
import { Compass } from 'lucide-react'
import { loadQuestionnaire } from './data.js'
import Quiz from './Quiz.jsx'

function App() {
  const [state, setState] = useState({ status: 'loading' })

  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true
    loadQuestionnaire().then(
      (questionnaire) => active && setState({ status: 'ready', questionnaire }),
      () => active && setState({ status: 'error' }),
    )
    return () => { active = false }
  }, [attempt])

  function retry() {
    setState({ status: 'loading' })
    setAttempt((current) => current + 1)
  }

  return (
    <div className="min-h-screen bg-[#f8f8f5] text-[#172446]">
      <header className="border-b border-[#e7e9ed] bg-white">
        <div className="mx-auto flex h-20 max-w-4xl items-center gap-3 px-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#233b83] text-white">
            <Compass size={22} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="text-xl font-bold tracking-tight">civique<span className="text-[#e76b61]">.</span></span>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-6 py-12 sm:py-16">
        {state.status === 'ready' && <Quiz questionnaire={state.questionnaire} />}
        {state.status === 'loading' && <p role="status" className="text-[#647086]">Chargement des questions…</p>}
        {state.status === 'error' && (
          <div role="alert" className="rounded-xl border border-[#e8a7a0] bg-[#fff4f1] p-5 text-sm text-[#844c47]">
            <p>Impossible de charger les questions. Vérifiez votre connexion puis réessayez.</p>
            <button type="button" onClick={retry} className="mt-3 font-bold underline">Réessayer</button>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
