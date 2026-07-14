import { Link } from 'react-router'
import { motion } from 'framer-motion'
import { FaLanguage, FaComments, FaQuestionCircle, FaArrowRight } from 'react-icons/fa'
import { useTheme } from '../../context/ThemeContext'

const features = [
  {
    to: '/translator',
    icon: FaLanguage,
    title: 'AI Translator',
    description:
      'Translate between English and your native language instantly with smart, context-aware AI that preserves meaning and tone.',
    gradient: 'from-blue-500 to-cyan-500',
    lightBg: 'bg-blue-50',
    darkBg: 'dark:bg-blue-900/20',
    border: 'border-blue-100 dark:border-blue-800/30',
  },
  {
    to: '/chatbot',
    icon: FaComments,
    title: 'English Chatbot',
    description:
      'Practice conversations with a friendly AI tutor that corrects your grammar, expands your vocabulary, and builds confidence.',
    gradient: 'from-violet-500 to-purple-500',
    lightBg: 'bg-violet-50',
    darkBg: 'dark:bg-violet-900/20',
    border: 'border-violet-100 dark:border-violet-800/30',
  },
  {
    to: '/quiz',
    icon: FaQuestionCircle,
    title: 'Interactive Quiz',
    description:
      'Test your skills with adaptive quizzes on grammar, vocabulary, and listening that adapt to your learning level.',
    gradient: 'from-emerald-500 to-green-500',
    lightBg: 'bg-emerald-50',
    darkBg: 'dark:bg-emerald-900/20',
    border: 'border-emerald-100 dark:border-emerald-800/30',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Home() {
  const { darkMode } = useTheme()
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 text-gray-900 dark:text-gray-100 transition-colors duration-500 text-center relative ">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-pink-500/5 to-orange-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.section
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center justify-center py-20 sm:py-28 lg:py-36 text-center"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/40 dark:to-purple-900/40 text-indigo-700 dark:text-indigo-300 text-sm font-semibold mb-8 border border-indigo-200/50 dark:border-indigo-700/30 backdrop-blur-sm shadow-lg shadow-indigo-500/10"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500" />
            </span>
            Your personal AI-powered English tutor
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="max-w-4xl text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight tracking-tight mb-6"
          >
            Master English with{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent animate-gradient bg-[length:200%_200%]">
              AI
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="max-w-2xl text-lg sm:text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-10"
          >
            Translate anything in seconds, hold natural conversations with a smart
            chatbot, and sharpen your skills with interactive quizzes — all in one
            place, powered by artificial intelligence.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              to="/translator"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold rounded-2xl transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/40 hover:-translate-y-1 active:translate-y-0"
            >
              Start Learning
              <FaArrowRight className="transition-all duration-300 group-hover:translate-x-1 group-hover:scale-110" />
            </Link>
            <Link
              to="/quiz"
              className="group inline-flex items-center justify-center gap-2 px-8 py-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-2 border-gray-200/60 dark:border-slate-700/60 hover:border-gray-300 dark:hover:border-slate-600 text-gray-700 dark:text-gray-200 font-semibold rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1 active:translate-y-0"
            >
              Take a Quiz
            </Link>
          </motion.div>

          {/* Stats Section */}
          <motion.div
            variants={itemVariants}
            className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 w-full max-w-3xl"
          >
            {[
              { label: 'Active Users', value: '10K+' },
              { label: 'Languages', value: '50+' },
              { label: 'Quizzes', value: '500+' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.section>

        <motion.section
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="pb-24"
        >
          <motion.h2
            variants={itemVariants}
            className="text-3xl sm:text-4xl font-extrabold text-center mb-16"
          >
            Everything you need to{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
              learn
            </span>
          </motion.h2>

          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map(({ to, icon: Icon, title, description, gradient, lightBg, darkBg }) => (
              <motion.div
                key={to}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="group relative flex flex-col rounded-3xl border-2 p-8 sm:p-10 transition-all duration-300 hover:shadow-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-white/20 dark:border-slate-700/50 hover:border-indigo-300/50 dark:hover:border-indigo-500/30"
              >
                <div className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${lightBg} ${darkBg}`} />
                
                <div className="relative">
                  <div className={`inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br ${gradient} text-white text-2xl sm:text-3xl shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold mb-3 text-gray-900 dark:text-white">
                    {title}
                  </h3>
                  <p className={`text-sm sm:text-base leading-relaxed mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    {description}
                  </p>

                  <Link
                    to={to}
                    className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:gap-3 transition-all duration-200 group-hover:text-indigo-700 dark:group-hover:text-indigo-300"
                  >
                    Get Started
                    <FaArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            variants={itemVariants}
            className="mt-20 text-center"
          >
            <div className="inline-flex items-center gap-4 px-6 py-3 rounded-full bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 border border-indigo-200/50 dark:border-indigo-700/30">
              <span className="text-sm text-gray-600 dark:text-gray-300">
                🌟 Ready to transform your English skills?
              </span>
              <Link
                to="/translator"
                className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
              >
                Get started now →
              </Link>
            </div>
          </motion.div>
        </motion.section>
      </div>
    </div>
  )
}