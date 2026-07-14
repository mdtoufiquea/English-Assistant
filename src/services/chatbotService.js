const HF_API_KEY = import.meta.env.VITE_HF_API_KEY || ''

const responses = [
  { keywords: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening'], reply: 'Hello! How can I help you practice English today?' },
  { keywords: ['how are you', 'how r u', 'how do you do'], reply: "I'm doing great, thank you for asking! How is your English practice going today?" },
  { keywords: ['name', 'who are you', 'what are you'], reply: "I'm your AI English Assistant. I'm here to help you practice and improve your English skills through conversation!" },
  { keywords: ['help', 'can you help', 'help me'], reply: "Of course! I can help you practice English. You can ask me to correct sentences, explain grammar, suggest vocabulary, or just have a casual conversation." },
  { keywords: ['thank', 'thanks', 'thank you'], reply: "You're welcome! Keep practicing and you'll improve every day. Is there anything else I can help with?" },
  { keywords: ['bye', 'goodbye', 'see you', 'take care'], reply: "Goodbye! Keep practicing English. See you next time!" },
  { keywords: ['grammar', 'grammar help', 'correct my grammar'], reply: "I'd be happy to help with grammar! Tell me what you'd like to practice - tenses, prepositions, articles, or something else?" },
  { keywords: ['vocabulary', 'word', 'new word', 'learn words'], reply: "Building vocabulary is key to fluency! Tell me a topic and I'll suggest useful words and phrases for you." },
  { keywords: ['pronounce', 'pronunciation', 'speak'], reply: "Great question! Focus on word stress, sentence rhythm, and listening to native speakers. Practice makes perfect!" },
  { keywords: ['tense', 'tenses'], reply: "English has 12 tenses! The most common are: Simple Present, Present Continuous, Simple Past, and Present Perfect. Which one would you like to practice?" },
  { keywords: ['practice'], reply: "Consistent practice is important! Try reading aloud, writing daily, and speaking with others. What would you like to practice now?" },
  { keywords: ['mistake', 'error', 'wrong', 'fix'], reply: "Making mistakes is part of learning! Don't worry, I'm here to help. Share what you wrote or said, and I'll help improve it." },
  { keywords: ['translate', 'translation'], reply: "I can help you think in English! Try describing things in English instead of translating from your native language. It's a great exercise." },
  { keywords: ['idiom', 'idioms', 'phrase'], reply: "Idioms make English sound more natural! For example: 'break a leg' means 'good luck', 'piece of cake' means 'very easy'. Want to learn more?" },
  { keywords: ['article', 'a an the'], reply: "Articles can be tricky! 'A/An' are indefinite articles (used for non-specific things), 'The' is definite (used for specific things). Want to practice?" },
  { keywords: ['preposition'], reply: "Prepositions show relationships between words. Common ones: in, on, at, by, with, for. Let me know if you want to practice specific ones!" },
]

function findBestResponse(message) {
  const lower = message.toLowerCase()

  const matched = responses.find(r => r.keywords.some(k => lower.includes(k)))
  if (matched) return matched.reply

  const fallback = [
    "That's interesting! Can you tell me more about it in English?",
    "Good effort! Let's practice more. Try using different words to express the same idea.",
    "I understand. Could you rephrase that using more advanced vocabulary?",
    "Nice! Let's continue. What else would you like to talk about?",
    "That's a great point. Let's explore this topic further in English.",
    "Well done! Keep going. The more you practice, the more fluent you'll become.",
    "I see. English has many ways to express the same idea. Can you try another way?",
    "That was good! Let's try to make it even better by adding more details.",
    "Interesting thought! Try writing it down and I can help you improve it.",
    "You're making progress! Keep practicing regularly for best results.",
  ]

  return fallback[Math.floor(Math.random() * fallback.length)]
}

async function getHFResponse(message) {
  const res = await fetch('https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${HF_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      inputs: message,
      parameters: { max_length: 200, temperature: 0.7 },
    }),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error || `HF API error: ${res.status}`)
  }

  const data = await res.json()
  if (Array.isArray(data) && data[0]?.generated_text) {
    return data[0].generated_text.replace(new RegExp(`^${message.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*`, 'i'), '')
  }
  throw new Error('Invalid HF response')
}

export async function getAIResponse(message) {
  if (HF_API_KEY) {
    try {
      return await getHFResponse(message)
    } catch {
      return findBestResponse(message)
    }
  }

  await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 700))
  return findBestResponse(message)
}
