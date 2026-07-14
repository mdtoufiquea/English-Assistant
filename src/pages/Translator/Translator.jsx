import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'react-hot-toast'
import Swal from 'sweetalert2'
import { translateText } from '../../services/translationService'
import Loading from '../../components/Loading'
import { useTheme } from '../../context/ThemeContext'

export default function Translator() {
  const [inputText, setInputText] = useState('')
  const [bengaliTranslation, setBengaliTranslation] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const [voices, setVoices] = useState([])
  const { darkMode } = useTheme()

  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis?.getVoices() || []
      setVoices(availableVoices)
    }

    loadVoices()

    if (window.speechSynthesis) {
      window.speechSynthesis.addEventListener('voiceschanged', loadVoices)
      return () => window.speechSynthesis.removeEventListener('voiceschanged', loadVoices)
    }
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!inputText.trim()) {
      toast.error('Please enter some text to translate')
      return
    }

    setLoading(true)
    setBengaliTranslation('')

    try {
      const translationResult = await translateText(inputText, 'bn')

      if (translationResult?.responseData?.translatedText) {
        setBengaliTranslation(translationResult.responseData.translatedText)
      } else {
        setBengaliTranslation('Translation not available')
      }

      if (translationResult?.responseData?.translatedText) {
        toast.success('Translation completed!')
      }
    } catch (error) {
      console.error('Translation error:', error)
      Swal.fire({
        icon: 'error',
        title: 'Translation Failed',
        text: error.message || 'Failed to translate text. Please try again.',
        confirmButtonColor: '#4f46e5',
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSpeak = () => {
    if (!bengaliTranslation.trim()) {
      toast.error('No translation to speak')
      return
    }

    if (!window.speechSynthesis) {
      toast.error('Speech synthesis is not supported in this browser')
      return
    }

    window.speechSynthesis.cancel()

    const allVoices = window.speechSynthesis.getVoices()
    console.log('Available voices:', allVoices.map(v => `${v.name} (${v.lang})`))

    const utterance = new SpeechSynthesisUtterance(bengaliTranslation)
    utterance.rate = 0.9
    utterance.pitch = 1

    const banglaVoice = allVoices.find(v => v.lang.startsWith('bn'))
    if (banglaVoice) {
      utterance.voice = banglaVoice
      utterance.lang = 'bn-BD'
      console.log('Using Bengali voice:', banglaVoice.name)
    } else {
      utterance.lang = 'en-US'
      console.log('Bangla voice not found, using en-US fallback')
    }

    utterance.onstart = () => {
      console.log('Speech started')
      setSpeaking(true)
    }
    utterance.onend = () => {
      console.log('Speech ended')
      setSpeaking(false)
    }
    utterance.onerror = (e) => {
      console.error('Speech error:', e)
      setSpeaking(false)
      if (e.error === 'not-allowed' || e.error === 'audio-busy') {
        toast.error('Audio playback blocked. Please interact with the page first.')
      } else {
        toast.error('Failed to play audio: ' + (e.error || 'unknown error'))
      }
    }

    window.speechSynthesis.speak(utterance)
  }

  const handleStop = () => {
    window.speechSynthesis.cancel()
    setSpeaking(false)
    toast.success('Audio stopped')
  }

  const handleCopy = async () => {
    if (!bengaliTranslation) return
    try {
      await navigator.clipboard.writeText(bengaliTranslation)
      setCopied(true)
      toast.success('Translation copied to clipboard!')
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      toast.error('Failed to copy translation')
    }
  }

  return (
    <div className="min-h-screen py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className={`rounded-3xl shadow-2xl border-2 ${
          darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'
        }`}>
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="text-center mb-8 sm:mb-10">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 dark:text-white mb-3">
                Translator
              </h1>
              <p className={`text-base sm:text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Enter text in any language to translate to Bengali
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="inputText" className={`block text-sm font-bold mb-3 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                  Input Text
                </label>
                <textarea
                  id="inputText"
                  rows={5}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Enter text in any language..."
                  className={`w-full px-4 sm:px-6 py-3 sm:py-4 rounded-2xl border-2 transition-all resize-none text-base sm:text-lg ${
                    darkMode
                      ? 'bg-slate-700 border-slate-600 text-white placeholder-gray-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20'
                      : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10'
                  } outline-none`}
                />
                <div className={`flex justify-between items-center mt-2 text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  <span>{inputText.length} characters</span>
                  <div className="flex gap-2">
                    {inputText.trim() && (
                      <button
                        type="button"
                        onClick={() => {
                          if (!window.speechSynthesis) {
                            toast.error('Speech synthesis is not supported')
                            return
                          }
                          window.speechSynthesis.cancel()
                          const utterance = new SpeechSynthesisUtterance(inputText)
                          utterance.rate = 0.9
                          utterance.pitch = 1
                          utterance.lang = 'en-US'
                          window.speechSynthesis.speak(utterance)
                        }}
                        className="hover:text-indigo-600 font-medium transition-colors flex items-center gap-1"
                        title="Listen to input"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                        </svg>
                        Listen
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setInputText('')}
                      className="hover:text-indigo-600 font-medium transition-colors"
                    >
                      Clear
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || !inputText.trim()}
                className="w-full py-3 sm:py-4 px-6 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-bold rounded-2xl transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] disabled:scale-100 disabled:cursor-not-allowed shadow-lg hover:shadow-xl text-base sm:text-lg"
              >
                {loading ? 'Translating...' : 'Translate'}
              </button>
            </form>

            {loading && (
              <div className="mt-8">
                <Loading text="Translating your text..." />
              </div>
            )}

            {!loading && bengaliTranslation && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className={`mt-8 p-6 sm:p-8 rounded-3xl border-2 ${
                  darkMode ? 'bg-slate-700/50 border-slate-600' : 'bg-indigo-50 border-indigo-100'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className={`text-xl sm:text-2xl font-extrabold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Bengali Translation
                  </h2>
                  <button
                    onClick={handleCopy}
                    className={`flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                      copied
                        ? 'bg-green-500 text-white'
                        : darkMode
                          ? 'bg-slate-600 text-gray-200 hover:bg-slate-500'
                          : 'bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200'
                    }`}
                  >
                    {copied ? (
                      <>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        Copied
                      </>
                    ) : (
                      <>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <p className={`text-2xl sm:text-3xl lg:text-4xl font-bold leading-relaxed ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>
                  {bengaliTranslation}
                </p>

                <div className={`mt-6 pt-6 border-t-2 ${darkMode ? 'border-slate-600' : 'border-gray-200'}`}>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                    {!speaking ? (
                      <button
                        onClick={handleSpeak}
                        className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-xl text-sm sm:text-base font-bold transition-all bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg hover:shadow-xl"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                        </svg>
                        Listen
                      </button>
                    ) : (
                      <button
                        onClick={handleStop}
                        className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-xl text-sm sm:text-base font-bold transition-all bg-red-500 hover:bg-red-600 text-white shadow-lg hover:shadow-xl"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                        </svg>
                        Stop
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
