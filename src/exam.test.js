import assert from 'node:assert/strict'
import test from 'node:test'
import { drawExamQuestions } from './exam.js'

const questions = Array.from({ length: 30 }, (_, index) => ({ id: index + 1 }))

test('tire le nombre demandé de questions sans doublon', () => {
  const drawn = drawExamQuestions(questions, 20)
  assert.equal(drawn.length, 20)
  assert.equal(new Set(drawn.map((question) => question.id)).size, 20)
})

test('ne modifie pas la liste source et refuse un stock insuffisant', () => {
  const copy = [...questions]
  drawExamQuestions(questions, 20)
  assert.deepEqual(questions, copy)
  assert.throws(() => drawExamQuestions(questions.slice(0, 5), 20))
})
