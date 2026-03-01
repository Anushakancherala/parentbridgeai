import mongoose from 'mongoose';

const chatSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  question: {
    type: String,
    required: true
  },
  imageUrl: {
    type: String,
    default: null
  },
  childGrade: {
    type: String,
    enum: ['Kindergarten', '1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th'],
    required: true
  },
  subject: {
    type: String,
    default: 'General'
  },
  // NEW: Teaching Style (Feature 1)
  teachingStyle: {
    type: String,
    enum: [
      'Simple Explanation',
      'Story-Based Explanation',
      'Real-Life Example',
      'Visual Diagram Style',
      'Exam-Oriented Answer'
    ],
    default: 'Simple Explanation'
  },
  // NEW: Guidance Mode (Feature 2)
  guidanceMode: {
    type: String,
    enum: ['Explain Only', 'Give Full Solution'],
    default: 'Explain Only'
  },
  response: {
    explanation: String,
    steps: [String],
    example: String,
    parentTip: String,
    fullResponse: String
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    default: null
  },
  feedback: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Chat', chatSchema);
