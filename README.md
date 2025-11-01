# StackIt - Q&A Forum Platform

A minimal question-and-answer platform built with React, Node.js, and MongoDB that facilitates collaborative learning and structured knowledge sharing.

## Features

### Core Features
- **Ask Questions**: Users can submit questions with rich text descriptions and tags
- **Rich Text Editor**: Support for text styling, lists, links, images, and alignment
- **Answer Questions**: Users can post formatted answers to any question
- **Voting System**: Upvote/downvote questions and answers
- **Accept Answers**: Question authors can mark the best answer as accepted
- **Tagging System**: Categorize questions with relevant tags
- **Notification System**: Get notified when someone answers your question

### User Roles
- **Guest**: View all questions and answers
- **User**: Register, login, post questions and answers, vote
- **Admin**: Moderate content, manage posts and users

## Tech Stack

### Frontend
- React 18
- Tailwind CSS
- React Router DOM
- React Quill (Rich Text Editor)
- React Select (Tag Input)
- Lucide React (Icons)
- Axios (HTTP Client)

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs (Password Hashing)
- Multer (File Upload)

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd stackit-qa-platform
```

2. Install dependencies for all parts:
```bash
npm run install-all
```

3. Set up environment variables:
```bash
# In server/.env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/stackit
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

4. Start MongoDB (if running locally):
```bash
mongod
```

5. Run the application:
```bash
npm run dev
```

This will start:
- Backend server on http://localhost:5000
- Frontend development server on http://localhost:3000

### Individual Commands

Run backend only:
```bash
npm run server
```

Run frontend only:
```bash
npm run client
```

## Project Structure

```
stackit-qa-platform/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── contexts/       # React contexts
│   │   ├── pages/          # Page components
│   │   └── main.jsx        # Entry point
│   └── package.json
├── server/                 # Node.js backend
│   ├── models/             # MongoDB models
│   ├── routes/             # API routes
│   ├── middleware/         # Custom middleware
│   └── index.js            # Server entry point
└── package.json            # Root package.json
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Questions
- `GET /api/questions` - Get all questions
- `GET /api/questions/:id` - Get question with answers
- `POST /api/questions` - Create new question
- `POST /api/questions/:id/vote` - Vote on question

### Answers
- `POST /api/answers` - Create new answer
- `POST /api/answers/:id/vote` - Vote on answer
- `POST /api/answers/:id/accept` - Accept answer

### Notifications
- `GET /api/notifications` - Get user notifications
- `PUT /api/notifications/:id/read` - Mark notification as read
- `PUT /api/notifications/read-all` - Mark all notifications as read

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.