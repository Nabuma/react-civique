let questionnairePromise

// Le JSON est volumineux : il est chargé dans un chunk séparé, une seule fois.
export function loadQuestionnaire() {
  questionnairePromise ??= import('./datas/qcm-civique-naturalisation-4-choix.json')
    .then((module) => module.default)
    .catch((error) => {
      questionnairePromise = undefined
      throw error
    })
  return questionnairePromise
}
