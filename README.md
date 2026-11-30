# AI Text Summarizer – React + AI

A full-stack AI-powered text summarization application built using React, Node.js, Express, and Google Gemini AI.

## Live Demo

[Open AI Text Summarizer](https://react-ai-summarizer-omega.vercel.app)

## GitHub Repository

[View Source Code](https://github.com/gchamundeswari6-debug/react-practice)

## Project Overview

This application allows users to enter text and generate concise summaries using Google Gemini AI.

The project demonstrates React frontend development, REST API integration, backend development, AI integration, error handling, and cloud deployment.

## Features

- AI-powered text summarization
- Google Gemini API integration
- Minimum 20-character input validation
- Empty input validation
- Loading state while generating summaries
- Error and success messages
- Clear button to reset the input and summary
- User data fetching using REST API
- Frontend and backend integration
- Responsive user interface

## Technologies Used

### Frontend
- React.js 19
- JavaScript (ES6+)
- Vite
- Bootstrap 5
- CSS3
- Fetch API

### Backend
- Node.js
- Express.js 5
- Google GenAI SDK
- Google Gemini AI
- REST API

### Tools & Deployment
- Git and GitHub
- VS Code
- Vercel – Frontend Deployment
- Render – Backend Deployment
- Postman

## Project Structure

```text
react-practice/
├── src/
│   ├── AISummarizer.jsx
│   ├── App.jsx
│   └── App.css
├── server/
│   └── index.js
├── public/
├── package.json
└── README.md
```

## API Integration

- Google Gemini API is used to generate text summaries.
- JSONPlaceholder API is used to fetch sample user data.
- The React frontend communicates with the Express backend through REST API requests.

## Environment Variables

The application uses environment variables for configuration.

Frontend:
- `VITE_API_URL`

Backend:
- `GEMINI_API_KEY`
- `FRONTEND_URL`

API keys and secret values should be stored securely in environment variables and should never be committed to GitHub.

## Deployment

- Frontend: Vercel
- Backend: Render
- AI Service: Google Gemini

## Testing Results

### Day 30 – Application Testing

- [x] AI Summary Generation
- [x] Empty Input Validation
- [x] Minimum 20 Characters Validation
- [x] Clear Button Functionality
- [x] Loading State
- [x] Frontend and Backend Integration

### Day 31 – Error Handling Improvements

- [x] API URL configuration validation
- [x] Invalid server response handling
- [x] Improved error handling
- [x] Production build verification

### Day 32 – Final Verification

- [x] Production deployment verification
- [x] Live AI summary generation
- [x] Clear button verification
- [x] Final application testing

All tested features are working successfully.

## Author

**Chamundeswari G.**

Frontend Developer | React.js Developer

GitHub: [gchamundeswari6-debug](https://github.com/gchamundeswari6-debug)

