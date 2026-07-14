import { Routes, Route } from 'react-router'
import { AnimatePresence } from 'framer-motion'
import Home from './pages/Home/Home.jsx'
import Translator from './pages/Translator/Translator.jsx'
import ChatBot from './pages/ChatBot/ChatBot.jsx'
import Quiz from './pages/Quiz/Quiz.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import { useTheme } from './context/ThemeContext.jsx'

export default function App() {
  const { darkMode } = useTheme()

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 ${
      darkMode 
        ? 'bg-slate-900 text-gray-100' 
        : 'bg-gray-50 text-gray-900'
    }`}>
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/translator" element={<Translator />} />
            <Route path="/chatbot" element={<ChatBot />} />
            <Route path="/quiz" element={<Quiz />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}
