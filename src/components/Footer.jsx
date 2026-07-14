import { Link } from 'react-router'
import { FiGithub, FiMail, FiTwitter } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext.jsx'

export default function Footer() {
  const { darkMode } = useTheme()

  return (
    <footer
      className={`border-t ${
        darkMode
          ? 'bg-slate-900 border-slate-800 text-gray-400'
          : 'bg-white border-gray-200 text-gray-600'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold">
            EA
          </div>

          <div>
            <h2 className="font-bold text-lg">English Assistant</h2>
            <p className="text-xs opacity-70">
              Learn English with AI
            </p>
          </div>
        </Link>

        {/* Links */}
        <div className="flex items-center gap-5 text-sm">
          <Link to="/">Home</Link>
          <Link to="/translator">Translator</Link>
          <Link to="/chatbot">Chatbot</Link>
          <Link to="/quiz">Quiz</Link>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-3">
          <a
            href="#"
            className={`p-2 rounded-lg transition ${
              darkMode
                ? 'hover:bg-slate-800 hover:text-white'
                : 'hover:bg-gray-100 hover:text-black'
            }`}
          >
            <FiGithub size={18} />
          </a>

          <a
            href="#"
            className={`p-2 rounded-lg transition ${
              darkMode
                ? 'hover:bg-slate-800 hover:text-white'
                : 'hover:bg-gray-100 hover:text-black'
            }`}
          >
            <FiTwitter size={18} />
          </a>

          <a
            href="mailto:support@englishassistant.com"
            className={`p-2 rounded-lg transition ${
              darkMode
                ? 'hover:bg-slate-800 hover:text-white'
                : 'hover:bg-gray-100 hover:text-black'
            }`}
          >
            <FiMail size={18} />
          </a>
        </div>
      </div>

      <div
        className={`text-center text-xs py-3 border-t ${
          darkMode
            ? 'border-slate-800 text-gray-500'
            : 'border-gray-200 text-gray-500'
        }`}
      >
        © {new Date().getFullYear()} English Assistant • All Rights Reserved
      </div>
    </footer>
  )
}