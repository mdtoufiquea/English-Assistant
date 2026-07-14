import { useState, useRef, useEffect } from 'react'
import { useTheme } from '../../context/ThemeContext.jsx'
import { getAIResponse } from '../../services/chatbotService.js'
import Loading from '../../components/Loading.jsx'
import toast from 'react-hot-toast'
import Swal from 'sweetalert2'
import { FiSend, FiUser, FiMessageSquare } from 'react-icons/fi'

export default function ChatBot() {
  const [messages, setMessages] = useState([])
  const [inputText, setInputText] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { darkMode } = useTheme()
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = async () => {
    const trimmed = inputText.trim()
    if (!trimmed) return

    const userMessage = { id: Date.now(), role: 'user', content: trimmed }
    setMessages(prev => [...prev, userMessage])
    setInputText('')
    setIsLoading(true)

    try {
      const response = await getAIResponse(trimmed)
      const aiMessage = { id: Date.now() + 1, role: 'assistant', content: response }
      setMessages(prev => [...prev, aiMessage])
    } catch (error) {
      toast.error('Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
      inputRef.current?.focus()
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const clearHistory = () => {
    setMessages([])
    toast.success('Conversation history cleared')
  }

  return (
    <div className="mx-auto max-w-4xl h-[calc(100vh-6rem)] sm:h-[calc(100vh-8rem)] flex flex-col px-4 sm:px-6">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-500 bg-clip-text text-transparent">
          AI English Assistant
        </h1>
        <div className="flex gap-2">
          {messages.length > 0 && (
            <button
              onClick={clearHistory}
              className={`px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                darkMode ? 'bg-red-900/30 text-red-400 hover:bg-red-900/50' : 'bg-red-50 text-red-600 hover:bg-red-100'
              }`}
            >
              Clear
            </button>
          )}
        </div>
      </div>

      <div className={`flex-1 rounded-3xl border-2 overflow-hidden ${
        darkMode ? 'bg-gray-800/90 border-gray-700/50 backdrop-blur-xl' : 'bg-white/90 border-gray-200/50 backdrop-blur-xl'
      }`}>
        <div className="h-full overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mb-4 sm:mb-6 ${
                darkMode ? 'bg-gradient-to-br from-violet-600 to-fuchsia-500' : 'bg-gradient-to-br from-violet-100 to-fuchsia-100'
              }`}>
                <FiMessageSquare size={32} sm:size={36} className="text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold mb-2">Start a Conversation</h3>
              <p className={`text-sm sm:text-base max-w-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Practice your English with the AI assistant. Type a message below to begin.
              </p>
            </div>
          )}

          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex items-start gap-2 sm:gap-3 max-w-[85%] sm:max-w-[75%] ${message.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.role === 'user'
                    ? 'bg-gradient-to-br from-violet-600 to-fuchsia-500 text-white'
                    : darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-600'
                }`}>
                  {message.role === 'user' ? <FiUser size={14} sm:size={16} /> : <FiMessageSquare size={14} sm:size={16} />}
                </div>
                <div className={`rounded-2xl sm:rounded-3xl px-4 sm:px-5 py-2.5 sm:py-3 ${
                  message.role === 'user'
                    ? 'bg-gradient-to-br from-violet-600 to-fuchsia-500 text-white rounded-tr-sm'
                    : darkMode ? 'bg-gray-700 text-gray-100 rounded-tl-sm' : 'bg-gray-100 text-gray-900 rounded-tl-sm'
                }`}>
                  <p className="text-sm sm:text-base whitespace-pre-wrap break-words leading-relaxed">{message.content}</p>
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="flex items-start gap-2 sm:gap-3">
                <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-gradient-to-br from-violet-600 to-fuchsia-500 text-white`}>
                  <FiMessageSquare size={14} sm:size={16} />
                </div>
                <div className={`rounded-2xl sm:rounded-3xl rounded-tl-sm px-4 sm:px-5 py-3 sm:py-4 ${
                  darkMode ? 'bg-gray-700' : 'bg-gray-100'
                }`}>
                  <Loading size={24} sm:size={28} color={darkMode ? '#a78bfa' : '#7c3aed'} text="" />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="mt-4 sm:mt-6">
        <div className={`flex gap-2 sm:gap-3 p-2 sm:p-3 rounded-2xl sm:rounded-3xl border-2 ${
          darkMode ? 'bg-gray-800/90 border-gray-700/50 backdrop-blur-xl' : 'bg-white/90 border-gray-200/50 backdrop-blur-xl'
        }`}>
          <input
            ref={inputRef}
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message in English..."
            disabled={isLoading}
            className={`flex-1 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl text-sm sm:text-base focus:outline-none focus:ring-4 focus:ring-violet-500/20 disabled:opacity-50 ${
              darkMode
                ? 'bg-gray-700/80 text-gray-100 placeholder-gray-400'
                : 'bg-gray-50 text-gray-900 placeholder-gray-400'
            }`}
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !inputText.trim()}
            className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-violet-600 to-fuchsia-500 hover:from-violet-700 hover:to-fuchsia-600 text-white rounded-xl sm:rounded-2xl font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-lg hover:shadow-xl"
          >
            <FiSend size={16} sm:size={18} />
            <span className="hidden sm:inline text-sm sm:text-base">Send</span>
          </button>
        </div>
        <p className={`text-xs mt-1.5 sm:mt-2 text-center ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
          Press Enter to send
        </p>
      </div>
    </div>
  )
}
