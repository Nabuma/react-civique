import { useMemo, useState } from 'react'
import { drawExamQuestions } from './exam.js'
import { calculateScore, loadThemeResults, saveThemeResults } from './themeResults.js'
import Home from './components/Home.jsx'
import Results from './components/Results.jsx'
import Session from './components/Session.jsx'
import ThemeList from './components/ThemeList.jsx'

function Quiz({ questionnaire }) {
  const [screen, setScreen] = useState('home')
  const [session, setSession] = useState(null)
  const [answers, setAnswers] = useState([])
  const [history, setHistory] = useState(loadThemeResults)
  const allQuestions = useMemo(() => questionnaire.data.flatMap((theme) => theme.questions), [questionnaire])

  function start(nextSession) {
    setSession({ ...nextSession, runId: (session?.runId ?? 0) + 1 })
    setAnswers([])
    setScreen('session')
  }

  function startTheme(theme) {
    start({ type: 'theme', title: theme.theme, questions: theme.questions })
  }

  function startExam() {
    start({ type: 'exam', title: 'Simulation d’examen', questions: drawExamQuestions(allQuestions) })
  }

  function finish(finalAnswers) {
    if (session.type === 'theme') {
      const results = { ...history.results, [session.title]: calculateScore(session.questions, finalAnswers) }
      setHistory({ ...history, results, error: history.canSave ? saveThemeResults(results) : history.error })
    }
    setAnswers(finalAnswers)
    setScreen('results')
  }

  return (
    <>
      {history.error && <p role="alert" className="mb-6 rounded-xl border border-[#e8a7a0] bg-[#fff4f1] p-4 text-sm leading-6 text-[#844c47]">{history.error}</p>}
      {screen === 'home' && <Home onThemes={() => setScreen('themes')} onExam={startExam} />}
      {screen === 'themes' && <ThemeList themes={questionnaire.data} results={history.results} onBack={() => setScreen('home')} onStart={startTheme} />}
      {screen === 'session' && <Session key={session.runId} session={session} onQuit={() => setScreen('home')} onFinish={finish} />}
      {screen === 'results' && (
        <Results
          session={session}
          answers={answers}
          onRestart={() => (session.type === 'exam' ? startExam() : start(session))}
          onHome={() => setScreen('home')}
        />
      )}
      <footer className="mt-12 border-t border-[#e4e9f1] pt-6 text-xs leading-5 text-[#788397]">
        Questions issues du ministère de l’Intérieur. Réponses suggérées par <a className="underline underline-offset-2" href={questionnaire.metadata.site_web} target="_blank" rel="noreferrer">leqcmcivique.fr</a> ; choix et explications générés avec une IA, non officiels et non intégralement vérifiés. Traduction coréenne générée par IA, non vérifiée. Cette simulation est un outil d’entraînement indépendant.
      </footer>
    </>
  )
}

export default Quiz
