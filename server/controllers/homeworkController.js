import Chat from '../models/Chat.js';
import axios from 'axios';

/**
 * Feature 5: Clean Prompt Engineering
 * Builds dynamic prompts based on teaching style and guidance mode
 */
const buildPrompt = (question, grade, subject, teachingStyle, guidanceMode) => {
  let styleInstructions = '';
  
  // Teaching Style - Each produces unique output
  switch (teachingStyle) {
    case 'Simple Explanation':
      styleInstructions = 'Use very simple words, short sentences, friendly tone';
      break;
    case 'Story-Based Explanation':
      styleInstructions = 'Tell a short story with characters, narrative style';
      break;
    case 'Real-Life Example':
      styleInstructions = 'Use everyday objects and real-life scenarios';
      break;
    case 'Visual Diagram Style':
      styleInstructions = 'Describe drawings and visual elements';
      break;
    case 'Exam-Oriented Answer':
      styleInstructions = 'Use formal language, key terms, formulas';
      break;
    default:
      styleInstructions = 'Simple, clear language';
  }

  const guidanceRule = guidanceMode === 'Explain Only' 
    ? 'DO NOT reveal the final answer. Guide step-by-step without giving the final number/result.'
    : 'Provide complete final answer clearly at the end.';

  return `You are an expert AI tutor helping parents explain homework to their children.

Homework Question: ${question}
Child's Grade: ${grade}
Subject: ${subject}
Teaching Style: ${teachingStyle}
Guidance Mode: ${guidanceMode}

INSTRUCTIONS:
1. Carefully analyze the homework question.
2. Understand the child's grade level and adjust difficulty accordingly.
3. Keep explanation age-appropriate and simple.
4. DO NOT give generic explanations.
5. The explanation MUST be directly related to the given question.
6. Break down the actual numbers/words from the question.
7. If it is a math problem, show step-by-step solution using the actual numbers.
8. If it is science, explain the concept used in that specific question.
9. If it is English, explain grammar or meaning from the actual sentence.

Always include these five parts:
- Explanation: Clear explanation of the concept
- Step-by-Step Guide: Numbered steps for solving
- Visual Diagram: Describe what to draw (shapes, numbers, arrows)
- One Similar Practice Question: For the child to practice with diagram (NO answer)
- One Helpful Parent Tip: For the parent

IMPORTANT: ${guidanceRule}

Style: ${styleInstructions}

Respond ONLY in valid JSON format like this:
{"explanation": "...", "steps": ["step1", "step2", "step3"], "visualDiagram": "Draw a circle with...", "practiceQuestion": "Try drawing and solving...", "parentTip": "..."}`;
};

/**
 * Call Groq AI API with the built prompt
 */
const callGroqAPI = async (question, childGrade, subject, teachingStyle, guidanceMode) => {
  try {
    const prompt = buildPrompt(question, childGrade, subject, teachingStyle, guidanceMode);

    const response = await axios.post(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        model: 'llama-3.1-8b-instant',
        messages: [
          {
            role: 'system',
            content: prompt
          },
          {
            role: 'user',
            content: question
          }
        ],
        temperature: 0.3,
        max_tokens: 1024
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('Groq API error:', error.response?.data || error.message);
    throw error;
  }
};

/**
 * Parse AI response and extract JSON
 */
const parseAIResponse = (response) => {
  try {
    let cleanResponse = response.trim();

    // Remove any prefix text before the JSON
    const firstBrace = cleanResponse.indexOf('{');
    const lastBrace = cleanResponse.lastIndexOf('}');

    if (firstBrace >= 0 && lastBrace > firstBrace) {
      cleanResponse = cleanResponse.substring(firstBrace, lastBrace + 1);
    } else {
      throw new Error('No JSON object found');
    }

    // Handle escaped characters
    cleanResponse = cleanResponse
      .replace(/\\n/g, '\n')
      .replace(/\\r/g, '\r')
      .replace(/\\"/g, '"')
      .replace(/\\\\/g, '\\');

    // Try to parse
    let parsed;
    try {
      parsed = JSON.parse(cleanResponse);
    } catch (parseErr) {
      // Fix trailing commas
      cleanResponse = cleanResponse.replace(/,\s*([}\]])/g, '$1');
      parsed = JSON.parse(cleanResponse);
    }

    // Process steps
    let stepsArray = [];
    if (parsed.steps) {
      if (typeof parsed.steps === 'string') {
        stepsArray = parsed.steps
          .split(/\n+/)
          .filter(s => s.trim() && !s.match(/^\s*$/))
          .map(s => s.replace(/^\d+[\.\)]\s*/, '').trim());
      } else if (Array.isArray(parsed.steps)) {
        stepsArray = parsed.steps.map(s => String(s).trim());
      }
    }

    return {
      explanation: parsed.explanation || '',
      steps: stepsArray,
      visualDiagram: parsed.visualDiagram || '',
      example: parsed.practiceQuestion || '',
      parentTip: parsed.parentTip || '',
      fullResponse: response
    };
  } catch (e) {
    console.log('JSON parse error:', e.message, '- Raw:', response.substring(0, 150));
    return {
      explanation: 'Let me help you understand this problem step by step.',
      steps: ['Read the question carefully', 'Break it down into smaller parts', 'Work through each part'],
      visualDiagram: 'Draw the problem on paper to visualize it',
      example: 'Try a similar problem to practice',
      parentTip: 'Encourage your child to try each step',
      fullResponse: response
    };
  }
};

/**
 * Submit a new homework question
 * Feature 1 & 2: Now accepts teachingStyle and guidanceMode
 */
export const submitQuestion = async (req, res) => {
  try {
    const { question, childGrade, imageUrl, subject, teachingStyle, guidanceMode } = req.body;

    if (!question || !childGrade) {
      return res.status(400).json({ message: 'Question and child grade are required' });
    }

    // Use default values if not provided
    const finalTeachingStyle = teachingStyle || 'Simple Explanation';
    const finalGuidanceMode = guidanceMode || 'Explain Only';

    let aiResponse = '';
    try {
      aiResponse = await callGroqAPI(question, childGrade, subject || 'General', finalTeachingStyle, finalGuidanceMode);
      console.log('AI Response:', aiResponse);
    } catch (error) {
      console.warn('AI API failed, using fallback response');
      aiResponse = getFallbackResponse(question, childGrade);
    }

    const parsedResponse = parseAIResponse(aiResponse);

    // Save to database with all new fields
    const chat = new Chat({
      userId: req.user.id,
      question,
      imageUrl,
      childGrade,
      subject: subject || 'General',
      teachingStyle: finalTeachingStyle,
      guidanceMode: finalGuidanceMode,
      response: parsedResponse
    });

    await chat.save();

    res.status(201).json({
      message: 'Question submitted successfully',
      chat
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * Get chat history for current user
 */
export const getChatHistory = async (req, res) => {
  try {
    const { limit = 10, page = 1 } = req.query;
    const skip = (page - 1) * limit;

    const chats = await Chat.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(Number(limit))
      .skip(skip);

    const total = await Chat.countDocuments({ userId: req.user.id });

    res.json({
      chats,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * Get single chat by ID
 */
export const getChat = async (req, res) => {
  try {
    const chat = await Chat.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!chat) {
      return res.status(404).json({ message: 'Chat not found' });
    }

    res.json({ chat });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * Delete a chat
 */
export const deleteChat = async (req, res) => {
  try {
    const chat = await Chat.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!chat) {
      return res.status(404).json({ message: 'Chat not found' });
    }

    res.json({ message: 'Chat deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * Rate an AI response
 */
export const rateResponse = async (req, res) => {
  try {
    const { rating, feedback } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' });
    }

    const chat = await Chat.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { rating, feedback },
      { new: true }
    );

    if (!chat) {
      return res.status(404).json({ message: 'Chat not found' });
    }

    res.json({ message: 'Rating saved successfully', chat });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * Fallback response when AI API fails
 */
function getFallbackResponse(question, childGrade) {
  return JSON.stringify({
    explanation: "This question helps practice basic skills.",
    steps: "1. Read carefully\n2. Identify what's being asked\n3. Work through step by step\n4. Check your answer",
    practiceQuestion: "Try a similar problem to practice what you learned",
    parentTip: "Encourage your child to try each step independently."
  });
}
