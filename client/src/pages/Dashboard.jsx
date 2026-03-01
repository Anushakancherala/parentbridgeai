import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload, Send, Loader, BookOpen, Lightbulb, ToggleLeft, ToggleRight } from 'lucide-react';
import api from '../utils/api';
import { showError, showSuccess } from '../utils/toast';

const Dashboard = () => {
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [fileName, setFileName] = useState('');

  // Feature 1: Teaching Style - Added to state
  const [formData, setFormData] = useState({
    question: '',
    childGrade: '1st',
    subject: 'General',
    teachingStyle: 'Simple Explanation',
    guidanceMode: 'Explain Only'  // Feature 2: Guidance Mode
  });

  const [response, setResponse] = useState(null);

  const grades = [
    'Kindergarten', '1st', '2nd', '3rd', '4th', '5th',
    '6th', '7th', '8th', '9th', '10th', '11th', '12th'
  ];

  const subjects = [
    'General', 'Mathematics', 'English', 'Science',
    'History', 'Geography', 'Social Studies', 'Technology'
  ];

  // Feature 1: Teaching Style Options
  const teachingStyles = [
    { value: 'Simple Explanation', label: 'Simple Explanation', description: 'Basic, easy-to-understand language' },
    { value: 'Story-Based Explanation', label: 'Story-Based', description: 'Learn through relatable stories' },
    { value: 'Real-Life Example', label: 'Real-Life Examples', description: 'Connect with daily life scenarios' },
    { value: 'Visual Diagram Style', label: 'Visual Diagrams', description: 'Step-by-step visual descriptions' },
    { value: 'Exam-Oriented Answer', label: 'Exam-Oriented', description: 'Structured for scoring marks' }
  ];

  // Feature 2: Guidance Mode Options
  const guidanceModes = [
    { value: 'Explain Only', label: 'Explain Only', description: 'Step-by-step guidance without revealing answer' },
    { value: 'Give Full Solution', label: 'Give Full Solution', description: 'Complete solution with final answer' }
  ];

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!['image/jpeg', 'image/png'].includes(file.type)) {
        showError('Please select a valid image (JPG or PNG)');
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        showError('Image size must be less than 10MB');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
        setFileName(file.name);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Feature 2: Toggle Guidance Mode
  const toggleGuidanceMode = () => {
    setFormData(prev => ({
      ...prev,
      guidanceMode: prev.guidanceMode === 'Explain Only' ? 'Give Full Solution' : 'Explain Only'
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.question && !preview) {
      showError('Please enter a question or upload an image');
      return;
    }

    setLoading(true);
    try {
      const submitData = new FormData();
      submitData.append('question', formData.question);
      submitData.append('childGrade', formData.childGrade);
      submitData.append('subject', formData.subject);
      // Feature 1: Send teaching style
      submitData.append('teachingStyle', formData.teachingStyle);
      // Feature 2: Send guidance mode
      submitData.append('guidanceMode', formData.guidanceMode);

      if (fileInputRef.current?.files[0]) {
        submitData.append('image', fileInputRef.current.files[0]);
      }

      const result = await api.post('/homework/question', submitData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setResponse(result.data.chat);
      showSuccess('AI response generated successfully!');
      // Reset form with current preferences
      setFormData({ 
        question: '', 
        childGrade: '1st', 
        subject: 'General',
        teachingStyle: formData.teachingStyle,
        guidanceMode: formData.guidanceMode
      });
      setPreview(null);
      setFileName('');
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to process question');
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
              Welcome to ParentTutor AI
            </h1>
            <p className="text-xl text-gray-600">
              Get AI-powered guidance to help your child learn, not just answers
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Question Form */}
            <motion.div variants={itemVariants} className="card">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-purple-600" />
                Submit Homework Question
              </h2>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Question Textarea */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Homework Question
                  </label>
                  <textarea
                    name="question"
                    placeholder="Type the homework question or problem..."
                    value={formData.question}
                    onChange={handleChange}
                    rows="4"
                    className="input-field resize-none"
                  />
                </div>

                {/* Grade and Subject */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Child's Grade
                    </label>
                    <select
                      name="childGrade"
                      value={formData.childGrade}
                      onChange={handleChange}
                      className="input-field bg-white"
                    >
                      {grades.map(grade => (
                        <option key={grade} value={grade}>{grade}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Subject
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="input-field bg-white"
                    >
                      {subjects.map(subject => (
                        <option key={subject} value={subject}>{subject}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Feature 1: Teaching Style Dropdown */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-yellow-500" />
                    Teaching Style
                  </label>
                  <select
                    name="teachingStyle"
                    value={formData.teachingStyle}
                    onChange={handleChange}
                    className="input-field bg-white"
                  >
                    {teachingStyles.map(style => (
                      <option key={style.value} value={style.value}>
                        {style.label}
                      </option>
                    ))}
                  </select>
                  <p className="text-xs text-gray-500 mt-1">
                    {teachingStyles.find(s => s.value === formData.teachingStyle)?.description}
                  </p>
                </div>

                {/* Feature 2: Guidance Mode Toggle */}
                <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-4 border border-purple-100">
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <ToggleLeft className="w-4 h-4 text-purple-500" />
                      Guidance Mode
                    </span>
                    <motion.button
                      type="button"
                      onClick={toggleGuidanceMode}
                      className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium transition ${
                        formData.guidanceMode === 'Give Full Solution'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}
                      whileTap={{ scale: 0.95 }}
                    >
                      {formData.guidanceMode === 'Explain Only' ? (
                        <>
                          <ToggleLeft className="w-4 h-4" />
                          Explain Only
                        </>
                      ) : (
                        <>
                          <ToggleRight className="w-4 h-4" />
                          Full Solution
                        </>
                      )}
                    </motion.button>
                  </label>
                  <p className="text-xs text-gray-600">
                    {formData.guidanceMode === 'Explain Only' 
                      ? 'Step-by-step explanation without revealing the final answer'
                      : 'Complete solution with final answer clearly highlighted'
                    }
                  </p>
                </div>

                {/* Image Upload */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Upload Image (Optional)
                  </label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageSelect}
                    className="hidden"
                  />

                  {preview ? (
                    <div className="relative bg-gray-100 rounded-lg p-4">
                      <img
                        src={preview}
                        alt="Preview"
                        className="w-full h-48 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setPreview(null);
                          setFileName('');
                          if (fileInputRef.current) fileInputRef.current.value = '';
                        }}
                        className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-lg text-sm"
                      >
                        Remove
                      </button>
                      <p className="text-sm text-gray-600 mt-2">{fileName}</p>
                    </div>
                  ) : (
                    <div className="flex gap-3">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="flex-1 py-3 border-2 border-dashed border-purple-300 rounded-lg hover:border-purple-500 transition flex items-center justify-center gap-2 text-purple-600 font-semibold"
                      >
                        <Upload className="w-5 h-5" />
                        Browse Files
                      </motion.button>
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader className="w-5 h-5 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Get AI Guidance
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>

            {/* AI Response */}
            {response ? (
              <motion.div
                variants={itemVariants}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="card bg-gradient-to-br from-blue-50 to-purple-50"
              >
                {/* Feature 1 & 2: Show used settings */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                    {response.teachingStyle || 'Simple Explanation'}
                  </span>
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                    {response.guidanceMode || 'Explain Only'}
                  </span>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  AI Guidance
                </h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold text-purple-700 mb-2">Explanation</h3>
                    <p className="text-gray-700">{response.response.explanation}</p>
                  </div>

                  <div>
                    <h3 className="font-bold text-purple-700 mb-2">Step-by-Step Guide</h3>
                    <ol className="list-decimal list-inside space-y-2">
                      {response.response.steps?.map((step, idx) => (
                        <li key={idx} className="text-gray-700">{step}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="bg-white/60 rounded-lg p-4">
                    <h3 className="font-bold text-purple-700 mb-2">Practice Question</h3>
                    <p className="text-gray-700">{response.response.example}</p>
                  </div>
                  
                  {response.response.visualDiagram && (
                    <div className="bg-blue-50 p-4 rounded-lg mb-4">
                      <h3 className="font-bold text-blue-700 mb-2">Visual Diagram</h3>
                      <p className="text-gray-700">{response.response.visualDiagram}</p>
                    </div>
                  )}

                  <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
                    <h3 className="font-bold text-gray-800 mb-2">💡 Parent Tip</h3>
                    <p className="text-gray-700">{response.response.parentTip}</p>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setResponse(null)}
                    className="w-full btn-secondary"
                  >
                    Ask Another Question
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                variants={itemVariants}
                className="card flex items-center justify-center text-center"
              >
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                    <BookOpen className="w-8 h-8 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">
                    Ready to Help!
                  </h3>
                  <p className="text-gray-600">
                    Submit a homework question and get AI-powered guidance to help your child learn.
                  </p>
                  <div className="text-sm text-gray-500 space-y-1">
                    <p>🎯 Teaching Style: {formData.teachingStyle}</p>
                    <p>📝 Guidance: {formData.guidanceMode}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
