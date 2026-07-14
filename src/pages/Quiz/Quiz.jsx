import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../../context/ThemeContext.jsx'
import { fetchQuizQuestions, getUsedQuestionIds, saveUsedQuestionIds } from '../../services/quizService.js'
import Loading from '../../components/Loading.jsx'
import toast from 'react-hot-toast'
import Swal from 'sweetalert2'

export default function Quiz() {
  const { darkMode } = useTheme()
  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [answers, setAnswers] = useState([])
  const [quizCompleted, setQuizCompleted] = useState(false)
  const [score, setScore] = useState({ correct: 0, wrong: 0, percentage: 0 })

  useEffect(() => {
    loadQuiz()
  }, [])

  const loadQuiz = async () => {
    setLoading(true)
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setAnswers([])
    setQuizCompleted(false)
    setScore({ correct: 0, wrong: 0, percentage: 0 })

    const usedIds = getUsedQuestionIds()
    let newQuestions = []

    while (newQuestions.length === 0) {
      newQuestions = await fetchQuizQuestions(10, usedIds)
      if (newQuestions.length === 0) {
        await new Promise(resolve => setTimeout(resolve, 500))
      }
    }

    const newIds = newQuestions.map(q => q.id)
    saveUsedQuestionIds([...usedIds, ...newIds])

    setQuestions(newQuestions)
    setLoading(false)
  }

  const handleAnswerClick = (option) => {
    if (selectedAnswer !== null) return

    setSelectedAnswer(option)
    const newAnswers = [...answers, option]
    setAnswers(newAnswers)

    if (option === questions[currentQuestion].correctAnswer) {
      toast.success('Correct!', {
        position: 'top-right',
        duration: 1500,
      })
    } else {
      toast.error(`Wrong! The correct answer was: ${questions[currentQuestion].correctAnswer}`, {
        position: 'top-right',
        duration: 2500,
      })
    }
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
      setSelectedAnswer(null)
    } else {
      const { correct, wrong, percentage } = calculateFinalScore()
      setScore({ correct, wrong, percentage })
      setQuizCompleted(true)
      showResultsAlert(correct, wrong, percentage)
    }
  }

  const calculateFinalScore = () => {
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

  const showResultsAlert = (correct, wrong, percentage) => {
    Swal.fire({
      title: 'Quiz Completed!',
      html: `
        <div class="text-center">
          <div class="text-6xl font-bold mb-2 bg-gradient-to-r from-emerald-500 to-green-500 bg-clip-text text-transparent">${percentage}%</div>
          <div class="text-lg text-gray-600 dark:text-gray-300">
            You got <span class="text-green-500 font-bold">${correct}</span> correct and 
            <span class="text-red-500 font-bold">${wrong}</span> wrong out of ${questions.length}
          </div>
        </div>
      `,
      icon: percentage >= 70 ? 'success' : percentage >= 40 ? 'warning' : 'error',
      confirmButtonText: 'Start New Quiz',
      background: darkMode ? '#1e293b' : '#ffffff',
      color: darkMode ? '#f1f5f9' : '#1e293b',
      confirmButtonColor: '#10b981',
      customClass: {
        popup: darkMode ? 'dark-mode-popup' : '',
      },
    }).then(() => {
      loadQuiz()
    })
  }

  const getOptionClassName = (option) => {
    const baseClasses = 'w-full p-4 sm:p-5 text-left rounded-2xl border-2 transition-all duration-300 cursor-pointer font-bold text-sm sm:text-base'
    let stateClasses = ''

    if (selectedAnswer === null) {
      stateClasses = darkMode
        ? 'border-slate-600 bg-slate-700 text-gray-100 hover:border-emerald-500 hover:bg-slate-600'
        : 'border-gray-200 bg-white text-gray-900 hover:border-emerald-500 hover:bg-emerald-50'
    } else {
      if (option === questions[currentQuestion].correctAnswer) {
        stateClasses = 'border-green-500 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300'
      } else if (option === selectedAnswer && option !== questions[currentQuestion].correctAnswer) {
        stateClasses = 'border-red-500 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300'
      } else {
        stateClasses = darkMode
          ? 'border-slate-600 bg-slate-700 text-gray-500 opacity-60'
          : 'border-gray-200 bg-white text-gray-500 opacity-60'
      }
    }

    return `${baseClasses} ${stateClasses}`
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20'
      case 'medium': return 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20'
      case 'hard': return 'text-red-600 bg-red-50 dark:bg-red-900/20'
      default: return 'text-gray-600 bg-gray-100 dark:bg-slate-800'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12">
        <Loading size={50} color="#10b981" text="Loading Quiz Questions..." />
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6 sm:mb-8 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-2 sm:mb-3 bg-gradient-to-r from-emerald-600 via-green-500 to-teal-500 bg-clip-text text-transparent">
            English Quiz
          </h1>
          <p className={`text-sm sm:text-base lg:text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Test your English knowledge with 10 random questions
          </p>
        </div>

        {!quizCompleted ? (
          <div className="space-y-4 sm:space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-xs sm:text-sm font-bold text-gray-600 dark:text-gray-400">
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span className={`text-xs sm:text-sm font-bold px-3 sm:px-4 py-1.5 sm:py-2 rounded-full ${getDifficultyColor(questions[currentQuestion]?.difficulty)}`}>
                {questions[currentQuestion]?.difficulty?.toUpperCase()}
              </span>
            </div>

            <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2.5 sm:h-3 overflow-hidden">
              <motion.div
                className="bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500 h-2.5 sm:h-3 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${((currentQuestion + (selectedAnswer !== null ? 1 : 0)) / questions.length) * 100}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            </div>

            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className={`rounded-3xl shadow-2xl border-2 p-6 sm:p-8 lg:p-10 ${
                darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'
              }`}
            >
              <p className="text-lg sm:text-xl lg:text-2xl font-extrabold mb-6 sm:mb-8 text-gray-900 dark:text-white leading-relaxed">
                {questions[currentQuestion]?.question}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {questions[currentQuestion]?.options?.map((option, index) => (
                  <motion.button
                    key={index}
                    onClick={() => handleAnswerClick(option)}
                    disabled={selectedAnswer !== null}
                    whileHover={selectedAnswer === null ? { scale: 1.02 } : {}}
                    whileTap={selectedAnswer === null ? { scale: 0.98 } : {}}
                    className={getOptionClassName(option)}
                  >
                    <span className="flex items-center gap-3 sm:gap-4">
                      <span className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-sm sm:text-base font-black shrink-0 ${
                        selectedAnswer !== null && option === questions[currentQuestion].correctAnswer
                          ? 'bg-green-500 text-white'
                          : selectedAnswer === option && option !== questions[currentQuestion].correctAnswer
                            ? 'bg-red-500 text-white'
                            : darkMode ? 'bg-slate-600 text-gray-300' : 'bg-gray-100 text-gray-600'
                      }`}>
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span className="break-words leading-relaxed text-left">{option}</span>
                    </span>
                  </motion.button>
                ))}
              </div>

              <div className="mt-6 sm:mt-8 flex justify-end">
                <motion.button
                  onClick={handleNext}
                  disabled={selectedAnswer === null}
                  whileHover={selectedAnswer !== null ? { scale: 1.05 } : {}}
                  whileTap={selectedAnswer !== null ? { scale: 0.95 } : {}}
                  className="px-6 sm:px-8 py-3 sm:py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-bold disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-xl text-sm sm:text-base"
                >
                  {currentQuestion < questions.length - 1 ? 'Next Question' : 'See Results'}
                  <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </motion.button>
              </div>
            </motion.div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className={`rounded-3xl shadow-2xl border-2 p-6 sm:p-8 lg:p-10 text-center ${
              darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'
            }`}
          >
            <div className="text-6xl sm:text-7xl mb-4 sm:mb-6">🎉</div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold mb-6 sm:mb-8 bg-gradient-to-r from-emerald-600 to-green-500 bg-clip-text text-transparent">
              Quiz Complete!
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
              {[
                { label: 'Total', value: questions.length, color: 'blue' },
                { label: 'Correct', value: score.correct, color: 'green' },
                { label: 'Wrong', value: score.wrong, color: 'red' },
                { label: 'Score', value: `${score.percentage}%`, color: 'purple' },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`rounded-2xl sm:rounded-3xl p-4 sm:p-6 border-2 ${
                    item.color === 'blue' ? 'bg-blue-50 border-blue-100 dark:bg-blue-900/20 dark:border-blue-800/30' :
                    item.color === 'green' ? 'bg-green-50 border-green-100 dark:bg-green-900/20 dark:border-green-800/30' :
                    item.color === 'red' ? 'bg-red-50 border-red-100 dark:bg-red-900/20 dark:border-red-800/30' :
                    'bg-purple-50 border-purple-100 dark:bg-purple-900/20 dark:border-purple-800/30'
                  }`}
                >
                  <div className={`text-2xl sm:text-3xl lg:text-4xl font-black ${
                    item.color === 'blue' ? 'text-blue-600' :
                    item.color === 'green' ? 'text-green-600' :
                    item.color === 'red' ? 'text-red-600' :
                    'text-purple-600'
                  }`}>
                    {item.value}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-gray-500 dark:text-gray-400 mt-1">
                    {item.label}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-4 sm:h-5 mb-6 sm:mb-8 overflow-hidden">
              <motion.div
                className="bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500 h-4 sm:h-5 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${score.percentage}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            </div>

            <motion.button
              onClick={loadQuiz}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 sm:px-10 py-3 sm:py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-bold transition-all duration-200 inline-flex items-center gap-2 shadow-lg hover:shadow-xl text-sm sm:text-base"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Start New Quiz
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  )
}
