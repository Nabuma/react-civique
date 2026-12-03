function mergeQuestion(question, translation) {
  if (!translation) return question
  const answers = new Map(translation.reponses.map((answer) => [answer.id, answer]))
  return {
    ...question,
    ko: {
      question: translation.question,
      autres_reponses_acceptables: translation.autres_reponses_acceptables,
      reponse_source_originale: translation.reponse_source_originale,
    },
    reponses: question.reponses.map((answer) => {
      const translated = answers.get(answer.id)
      return translated ? { ...answer, ko: { texte: translated.texte, explication: translated.explication } } : answer
    }),
  }
}

// Ajoute la version coréenne (champ `ko`) à chaque question dont l'id est traduit.
export function withKorean(questionnaire, translations) {
  const byId = new Map(translations.map((translation) => [translation.id, translation]))
  return {
    ...questionnaire,
    data: questionnaire.data.map((theme) => ({
      ...theme,
      questions: theme.questions.map((question) => mergeQuestion(question, byId.get(question.id))),
    })),
  }
}
