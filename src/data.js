import { withKorean } from './translations.js'

let questionnairePromise

// Le JSON est volumineux : il est chargé dans un chunk séparé, une seule fois.
export function loadQuestionnaire() {
  questionnairePromise ??= Promise.all([
    import('./datas/qcm-civique-naturalisation-4-choix.json'),
    // La traduction est facultative : en cas d'échec, l'application reste utilisable en français.
    import('./datas/qcm-civique-ko.json').catch(() => ({ default: [] })),
  ])
    .then(([french, korean]) => withKorean(french.default, korean.default))
    .catch((error) => {
      questionnairePromise = undefined
      throw error
    })
  return questionnairePromise
}
