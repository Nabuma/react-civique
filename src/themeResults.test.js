import assert from 'node:assert/strict'
import test from 'node:test'
import { calculateScore, loadThemeResults, percentage, saveThemeResults } from './themeResults.js'

function memoryStorage(initial = null) {
  let value = initial
  return {
    getItem: () => value,
    setItem: (_key, next) => { value = next },
  }
}

test('calcule les bonnes réponses et le pourcentage arrondi', () => {
  const questions = [
    { reponses: [{ id: 'A', correcte: true }, { id: 'B', correcte: false }] },
    { reponses: [{ id: 'A', correcte: false }, { id: 'B', correcte: true }] },
    { reponses: [{ id: 'A', correcte: true }, { id: 'B', correcte: false }] },
  ]
  assert.deepEqual(calculateScore(questions, ['A', 'A', 'A']), { correct: 2, total: 3 })
  assert.equal(percentage(2, 3), 67)
  assert.equal(percentage(0, 0), 0)
})

test('conserve uniquement le dernier résultat de chaque thème', () => {
  const storage = memoryStorage()
  const getStorage = () => storage
  assert.equal(saveThemeResults({ A: { correct: 2, total: 3 }, B: { correct: 1, total: 2 } }, getStorage), null)
  const saved = loadThemeResults(getStorage)
  assert.equal(saveThemeResults({ ...saved.results, A: { correct: 3, total: 3 } }, getStorage), null)
  assert.deepEqual(loadThemeResults(getStorage).results, { A: { correct: 3, total: 3 }, B: { correct: 1, total: 2 } })
})

test('refuse de remplacer des résultats enregistrés invalides', () => {
  for (const raw of ['{', '{"version":1,"themes":{"A":{"correct":5,"total":3}}}']) {
    const storage = memoryStorage(raw)
    const loaded = loadThemeResults(() => storage)
    assert.equal(loaded.canSave, false)
    assert.ok(loaded.error)
    assert.equal(storage.getItem(), raw)
  }
})

test('signale un stockage inaccessible en lecture ou en écriture', () => {
  const blocked = () => { throw new Error('Storage blocked') }
  assert.ok(loadThemeResults(blocked).error)
  assert.ok(saveThemeResults({}, blocked))
})
