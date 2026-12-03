import assert from 'node:assert/strict'
import test from 'node:test'
import { withKorean } from './translations.js'

const questionnaire = {
  data: [{
    theme: 'T',
    questions: [
      { id: 1, question: 'Q1', reponses: [{ id: 'A', texte: 'a', explication: 'ea' }, { id: 'B', texte: 'b', explication: 'eb' }] },
      { id: 2, question: 'Q2', reponses: [{ id: 'A', texte: 'a', explication: 'ea' }] },
    ],
  }],
}
const translations = [{
  id: 1,
  question: '질문1',
  reponses: [{ id: 'A', texte: '가', explication: '설명가' }, { id: 'B', texte: '나', explication: '설명나' }],
}]

test('ajoute le coréen aux questions traduites sans modifier la source', () => {
  const merged = withKorean(questionnaire, translations)
  const [first] = merged.data[0].questions
  assert.equal(first.ko.question, '질문1')
  assert.deepEqual(first.reponses[1].ko, { texte: '나', explication: '설명나' })
  assert.equal(first.question, 'Q1')
  assert.equal(questionnaire.data[0].questions[0].ko, undefined)
})

test('laisse intactes les questions sans traduction', () => {
  const merged = withKorean(questionnaire, translations)
  assert.equal(merged.data[0].questions[1], questionnaire.data[0].questions[1])
})
