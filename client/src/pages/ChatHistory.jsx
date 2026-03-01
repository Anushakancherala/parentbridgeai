import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trash2, MessageSquare, Calendar, Loader, BookOpen, ToggleLeft } from 'lucide-react';
import api from '../utils/api';
import { showError, showSuccess } from '../utils/toast';

const ChatHistory = () => {
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedChat, setSelectedChat] = useState(null);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    const fetchChats = async () => {
      setLoading(true);
      try {
        const response = await api.get('/homework/history?limit=20&page=1');
        setChats(response.data.chats || []);
      } catch (error) {
        showError('Failed to load chat history');
      } finally {
        setLoading(false);
      }
    };

    fetchChats();
  }, []);

  const handleDelete = async (chatId) => {
    setDeleting(chatId);
    try {
      await api.delete(`/homework/${chatId}`);
      setChats(chats.filter(chat => chat._id !== chatId));
      if (selectedChat?._id === chatId) {
        setSelectedChat(null);
      }
      showSuccess('Chat deleted successfully');
    } catch (error) {
      showError('Failed to delete chat');
    } finally {
      setDeleting(null);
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
            <h1 className="text-4xl font-bold gradient-text mb-2">
              Homework History
            </h1>
            <p className="text-lg text-gray-600">
              View all your previous questions and AI responses
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Chat List */}
            <motion.div variants={itemVariants} className="md:col-span-1">
              <div className="card h-[600px] overflow-y-auto">
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                  Recent Questions
                </h2>

                {loading ? (
                  <div className="flex items-center justify-center h-full">
                    <Loader className="w-8 h-8 animate-spin text-purple-600" />
                  </div>
                ) : chats.length === 0 ? (
                  <div className="text-center py-12">
                    <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-600">No homework questions yet</p>
                    <p className="text-sm text-gray-400 mt-1">Go to Dashboard to ask your first question!</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {chats.map((chat) => (
                      <motion.button
                        key={chat._id}
                        whileHover={{ x: 5 }}
                        onClick={() => setSelectedChat(chat)}
                        className={`w-full text-left p-3 rounded-lg transition ${
                          selectedChat?._id === chat._id
                            ? 'bg-purple-100 border-2 border-purple-500'
                            : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
                        }`}
                      >
                        <p className="font-semibold text-gray-800 line-clamp-2 text-sm">
                          {chat.question.substring(0, 60)}...
                        </p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          <span className="text-xs bg-purple-100 text-purple-600 px-1.5 py-0.5 rounded">
                            {chat.childGrade}
                          </span>
                          <span className="text-xs bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded">
                            {chat.subject}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          {new Date(chat.createdAt).toLocaleDateString()}
                        </p>
                      </motion.button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>

            {/* Chat Detail */}
            <motion.div variants={itemVariants} className="md:col-span-2">
              {selectedChat ? (
                <div className="card h-[600px] overflow-y-auto">
                  <div className="flex justify-between items-start mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">
                      Question Details
                    </h2>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleDelete(selectedChat._id)}
                      disabled={deleting === selectedChat._id}
                      className="text-red-500 hover:text-red-700 disabled:opacity-50"
                      title="Delete this question"
                    >
                      <Trash2 className="w-6 h-6" />
                    </motion.button>
                  </div>

                  <div className="space-y-6">
                    {/* Feature 1 & 2: Meta Info with Teaching Style and Guidance Mode */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <p className="text-xs text-gray-600">Grade</p>
                        <p className="font-semibold text-gray-800">{selectedChat.childGrade}</p>
                      </div>
                      <div className="p-3 bg-purple-50 rounded-lg">
                        <p className="text-xs text-gray-600">Subject</p>
                        <p className="font-semibold text-gray-800">{selectedChat.subject}</p>
                      </div>
                      <div className="p-3 bg-yellow-50 rounded-lg">
                        <p className="text-xs text-gray-600 flex items-center gap-1">
                          <BookOpen className="w-3 h-3" />
                          Teaching Style
                        </p>
                        <p className="font-semibold text-gray-800 text-sm">
                          {selectedChat.teachingStyle || 'Simple Explanation'}
                        </p>
                      </div>
                      <div className="p-3 bg-green-50 rounded-lg">
                        <p className="text-xs text-gray-600 flex items-center gap-1">
                          <ToggleLeft className="w-3 h-3" />
                          Guidance Mode
                        </p>
                        <p className="font-semibold text-gray-800 text-sm">
                          {selectedChat.guidanceMode || 'Explain Only'}
                        </p>
                      </div>
                    </div>

                    {/* Question */}
                    <div>
                      <h3 className="font-bold text-purple-700 mb-2">Question</h3>
                      <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">
                        {selectedChat.question}
                      </p>
                    </div>

                    {/* Image Preview */}
                    {selectedChat.imageUrl && (
                      <div>
                        <h3 className="font-bold text-purple-700 mb-2">Attached Image</h3>
                        <img
                          src={selectedChat.imageUrl.startsWith('http') ? selectedChat.imageUrl : `${window.location.origin}${selectedChat.imageUrl}`}
                          alt="Homework"
                          className="w-full h-48 object-cover rounded-lg"
                        />
                      </div>
                    )}

                    {/* AI Response */}
                    <div className="border-t pt-4">
                      <h3 className="font-bold text-purple-700 mb-3">AI Response</h3>
                      <div className="space-y-3">
                        <div className="bg-blue-50 p-3 rounded-lg">
                          <p className="text-xs text-gray-600 mb-1">Explanation</p>
                          <p className="text-gray-700">{selectedChat.response?.explanation}</p>
                        </div>
                        <div className="bg-purple-50 p-3 rounded-lg">
                          <p className="text-xs text-gray-600 mb-1">Step-by-Step Guide</p>
                          <ol className="list-decimal list-inside space-y-1">
                            {selectedChat.response?.steps?.map((step, idx) => (
                              <li key={idx} className="text-sm text-gray-700">
                                {step}
                              </li>
                            ))}
                          </ol>
                        </div>
                        {selectedChat.response?.example && (
                          <div className="bg-yellow-50 p-3 rounded-lg">
                            <p className="text-xs text-gray-600 mb-1">Practice Question</p>
                            <p className="text-gray-700">{selectedChat.response.example}</p>
                          </div>
                        )}
                        
{selectedChat.response?.visualDiagram && (
                          <div className="bg-blue-50 p-3 rounded-lg">
                            <p className="text-xs text-gray-600 mb-1">Visual Diagram</p>
                            <p className="text-gray-700">{selectedChat.response.visualDiagram}</p>
                          </div>
                        )}
                        {selectedChat.response?.parentTip && (
                          <div className="bg-green-50 p-3 rounded-lg">
                            <p className="text-xs text-gray-600 mb-1">Parent Tip</p>
                            <p className="text-gray-700">{selectedChat.response.parentTip}</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Rating & Feedback */}
                    {selectedChat.rating && (
                      <div className="border-t pt-4">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-600">Your Rating:</span>
                          <div className="flex">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <span key={star} className={star <= selectedChat.rating ? 'text-yellow-400' : 'text-gray-300'}>
                                ★
                              </span>
                            ))}
                          </div>
                        </div>
                        {selectedChat.feedback && (
                          <p className="text-sm text-gray-600 mt-1">Feedback: {selectedChat.feedback}</p>
                        )}
                      </div>
                    )}

                    {/* Date */}
                    <div className="flex items-center gap-2 text-sm text-gray-500 border-t pt-4">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(selectedChat.createdAt).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="card h-[600px] flex items-center justify-center text-center">
                  <div>
                    <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      No Question Selected
                    </h3>
                    <p className="text-gray-600">
                      Select a question from the list to view details
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ChatHistory;
