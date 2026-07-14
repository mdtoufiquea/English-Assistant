const TRIVIA_API = 'https://opentdb.com/api.php'

export async function fetchQuizQuestions(amount = 10, usedIds = []) {
  try {
    const response = await fetch(`${TRIVIA_API}?amount=${amount}&type=multiple&encode=url3986`)
    const data = await response.json()
    
    if (data.response_code === 0) {
      const questions = data.results.map(q => ({
        id: btoa(q.question),
        question: decodeURIComponent(q.question),
        correctAnswer: decodeURIComponent(q.correct_answer),
        options: shuffleArray([
          decodeURIComponent(q.correct_answer),
          ...q.incorrect_answers.map(a => decodeURIComponent(a)),
        ]),
        category: decodeURIComponent(q.category),
        difficulty: q.difficulty,
      }))
      return questions
    }
    return []
  } catch (error) {
    console.error('Quiz fetch error:', error)
    return []
  }
}

function shuffleArray(array) {
  const newArray = [...array]
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[newArray[i], newArray[j]] = [newArray[j], newArray[i]]
  }
  return newArray
}

export function getUsedQuestionIds() {
  try {
    const stored = localStorage.getItem('usedQuizQuestions')
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

export function saveUsedQuestionIds(ids) {
  try {
    localStorage.setItem('usedQuizQuestions', JSON.stringify(ids))
  } catch (e) {
    console.error('Failed to save used question IDs:', e)
  }
}

export function calculateScore(answers, questions) {
  let correct = 0
  let wrong = 0
  questions.forEach((q, index) => {
    if (answers[index] === q.correctAnswer) {
      correct++
    } else {
      wrong++
    }
  })
  const percentage = Math.round((correct / questions.length) * 100)
  return { correct, wrong, percentage }
}
