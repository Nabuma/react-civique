const storageKey = 'civique.theme-results.v1'

export function calculateScore(questions, answers) {
  const correct = answers.filter((id, index) => questions[index].reponses.some((answer) => answer.id === id && answer.correcte)).length
  return { correct, total: questions.length }
}

export function percentage(correct, total) {
  return total === 0 ? 0 : Math.round((correct / total) * 100)
}

export function loadThemeResults(getStorage = () => globalThis.localStorage) {
  try {
    const raw = getStorage().getItem(storageKey)
    if (raw === null) return { results: {}, canSave: true, error: null }
    const stored = JSON.parse(raw)
    if (!stored || stored.version !== 1 || !stored.themes || typeof stored.themes !== 'object' || Array.isArray(stored.themes) ||
      Object.values(stored.themes).some((result) => !result || !Number.isInteger(result.correct) || !Number.isInteger(result.total) || result.total <= 0 || result.correct < 0 || result.correct > result.total)) {
      throw new Error('Résultats enregistrés invalides')
    }
    return { results: stored.themes, canSave: true, error: null }
  } catch {
    return {
      results: {},
      canSave: false,
      error: 'Impossible de lire les résultats enregistrés. Le suivi ne sera pas sauvegardé et les données existantes ne seront pas modifiées.',
    }
  }
}

export function saveThemeResults(results, getStorage = () => globalThis.localStorage) {
  try {
    getStorage().setItem(storageKey, JSON.stringify({ version: 1, themes: results }))
    return null
  } catch {
    return 'Impossible d’enregistrer les résultats dans ce navigateur. Ils restent visibles uniquement pendant cette visite.'
  }
}
