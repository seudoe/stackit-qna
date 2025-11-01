import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { formatDistanceToNow } from 'date-fns'
import { MessageCircle, ThumbsUp, ThumbsDown, CheckCircle } from 'lucide-react'

const Home = () => {
  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchQuestions()
  }, [])

  const fetchQuestions = async () => {
    try {
      const response = await axios.get('/api/questions')
      setQuestions(response.data)
    } catch (error) {
      console.error('Error fetching questions:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-lg text-gray-600">Loading questions...</div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Recent Questions</h1>
        <Link
          to="/ask"
          className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          Ask Question
        </Link>
      </div>

      {questions.length === 0 ? (
        <div className="text-center py-12">
          <h2 className="text-xl text-gray-600 mb-4">No questions yet</h2>
          <p className="text-gray-500 mb-6">Be the first to ask a question!</p>
          <Link
            to="/ask"
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            Ask the First Question
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {questions.map((question) => (
            <div key={question._id} className="bg-white rounded-lg shadow-md p-6 border">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <Link
                    to={`/questions/${question._id}`}
                    className="text-xl font-semibold text-gray-900 hover:text-blue-600 transition-colors"
                  >
                    {question.title}
                  </Link>
                  
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                    <span>by {question.author.username}</span>
                    <span>{formatDistanceToNow(new Date(question.createdAt), { addSuffix: true })}</span>
                  </div>

                  <div className="flex items-center space-x-2 mt-3">
                    {question.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <ThumbsUp size={16} />
                    <span>{question.votes.upvotes.length}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <ThumbsDown size={16} />
                    <span>{question.votes.downvotes.length}</span>
                  </div>
                  {question.acceptedAnswer && (
                    <div className="flex items-center space-x-1 text-green-600">
                      <CheckCircle size={16} />
                      <span>Solved</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Home