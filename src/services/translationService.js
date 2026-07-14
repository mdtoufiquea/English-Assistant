import axios from 'axios'

const API_BASE = 'https://api.mymemory.translated.net/get'

export async function translateText(text, targetLang = 'bn') {
  try {
    const response = await axios.get(API_BASE, {
      params: {
        q: text,
        langpair: `autodetect|${targetLang}`,
      },
    })
    return response.data
  } catch (error) {
    console.error('Translation error:', error)
    throw new Error('Failed to translate text')
  }
}

export async function getWordDetails(word) {
  try {
    const response = await axios.get(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
    return response.data
  } catch (error) {
    console.error('Dictionary error:', error)
    return null
  }
}
