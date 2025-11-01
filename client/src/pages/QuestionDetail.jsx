import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import RichTextEditor from '../components/RichTextEditor'
import axios from 'axios'
import { formatDistanceToNow } from 'date-fns'
import { ThumbsUp, ThumbsDown, CheckCircle, MessageCircle } from 'lucide-react'

const QuestionDetail = () => {
  const { id } = useParams()
  const { user } = useAuth()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [answerContent, setAnswerContent] = useState('')
  const [submittingAnswer, setSubmittingAnswer] = useState(false)

  useEffect(() => {
    fetchQuestionData()
  }, [id])

  const fetchQuestionData = async () => {
    try {
      const response = await axios.get(`/api/questions/${id}`)
      setData(response.data)
    } catch (error) {
      console.error('Error fetching question:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleVote = async (type, targetType, targetId) => {
    if (!user) return

    try {
      const endpoint = targetType === 'question' 
        ? `/api/questions/${targetId}/vote`
        : `/api/answers/${targetId}/vote`
      
      await axios.post(endpoint, { type })
      fetchQuestionData()
    } catch (error) {
      console.error('Error voting:', error)
    }
  }

  const handleAcceptAnswer = async (answerId) => {
    if (!user || !data.question.author._id === user.id) return

    try {
      await axios.post(`/api/answers/${answerId}/accept`)
      fetchQuestionData()
    } catch (error) {
      console.error('Error accepting answer:', error)
    }
  }

  const handleSubmitAnswer = async (e) => {
    e.preventDefault()
    if (!user || !answerContent.trim()) return

    setSubmittingAnswer(true)

    try {
      await axios.post('/api/answers', {
        content: answerContent,
        questionId: id
      })
      setAnswerContent('')
      fetchQuestionData()
    } catch (error) {
      console.error('Error submitting answer:', error)
    } finally {
      setSubmittingAnswer(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-lg text-gray-600">Loading question...</div>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl text-gray-600">Question not found</h2>
      </div>
    )
  }

  const { question, answers } = data

  return (
    <div className="max-w-4xl mx-auto">
      {/* Question */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">{question.title}</h1>
        
        <div className="flex items-center space-x-4 mb-4 text-sm text-gray-500">
          <span>Asked by {question.author.username}</span>
          <span>{formatDistanceToNow(new Date(question.createdAt), { addSuffix: true })}</span>
        </div>

        <div className="prose max-w-none mb-4" dangerouslySetInnerHTML={{ __html: question.description }} />

        <div className="flex items-center space-x-2 mb-4">
          {question.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={() => handleVote('up', 'question', question._id)}
            className={`flex items-center space-x-1 px-3 py-1 rounded ${
              user && question.votes.upvotes.includes(user.id)
                ? 'bg-green-100 text-green-700'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
            disabled={!user}
          >
            <ThumbsUp size={16} />
            <span>{question.votes.upvotes.length}</span>
          </button>
          
          <button
            onClick={() => handleVote('down', 'question', question._id)}
            className={`flex items-center space-x-1 px-3 py-1 rounded ${
              user && question.votes.downvotes.includes(user.id)
                ? 'bg-red-100 text-red-700'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
            disabled={!user}
          >
            <ThumbsDown size={16} />
            <span>{question.votes.downvotes.length}</span>
          </button>
        </div>
      </div>

      {/* Answers */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          {answers.length} {answers.length === 1 ? 'Answer' : 'Answers'}
        </h2>

        {answers.map((answer) => (
          <div key={answer._id} className="bg-white rounded-lg shadow-md p-6 mb-4">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span>Answered by {answer.author.username}</span>
                <span>{formatDistanceToNow(new Date(answer.createdAt), { addSuffix: true })}</span>
                {answer.isAccepted && (
                  <span className="flex items-center space-x-1 text-green-600">
                    <CheckCircle size={16} />
                    <span>Accepted</span>
                  </span>
                )}
              </div>
              
              {user && user.id === question.author._id && !answer.isAccepted && (
                <button
                  onClick={() => handleAcceptAnswer(answer._id)}
                  className="text-green-600 hover:text-green-700 text-sm"
                >
                  Accept Answer
                </button>
              )}
            </div>

            <div className="prose max-w-none mb-4" dangerouslySetInnerHTML={{ __html: answer.content }} />

            <div className="flex items-center space-x-4">
              <button
                onClick={() => handleVote('up', 'answer', answer._id)}
                className={`flex items-center space-x-1 px-3 py-1 rounded ${
                  user && answer.votes.upvotes.includes(user.id)
                    ? 'bg-green-100 text-green-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
                disabled={!user}
              >
                <ThumbsUp size={16} />
                <span>{answer.votes.upvotes.length}</span>
              </button>
              
              <button
                onClick={() => handleVote('down', 'answer', answer._id)}
                className={`flex items-center space-x-1 px-3 py-1 rounded ${
                  user && answer.votes.downvotes.includes(user.id)
                    ? 'bg-red-100 text-red-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
                disabled={!user}
              >
                <ThumbsDown size={16} />
                <span>{answer.votes.downvotes.length}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Answer Form */}
      {user ? (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Answer</h3>
          
          <form onSubmit={handleSubmitAnswer}>
            <div className="mb-4">
              <RichTextEditor
                value={answerContent}
                onChange={setAnswerContent}
                placeholder="Write your answer here..."
              />
            </div>
            
            <button
              type="submit"
              disabled={submittingAnswer || !answerContent.trim()}
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {submittingAnswer ? 'Posting...' : 'Post Your Answer'}
            </button>
          </form>
        </div>
      ) : (
        <div className="bg-gray-100 rounded-lg p-6 text-center">
          <p className="text-gray-600 mb-4">You need to be logged in to post an answer.</p>
          <a href="/login" className="text-blue-600 hover:text-blue-500">
            Login to answer
          </a>
        </div>
      )}
    </div>
  )
}

export default QuestionDetail