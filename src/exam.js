export const EXAM_LENGTH = 20

export function drawExamQuestions(questions, length = EXAM_LENGTH, random = Math.random) {
  if (questions.length < length) {
    throw new Error(`La simulation nécessite au moins ${length} questions.`)
  }
  const pool = [...questions]
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool.slice(0, length)
}
