import React, { useState, useEffect, useCallback, useMemo } from 'react';
import './InteractiveQuiz.css'; // Assuming you'll add some CSS styling

// --- 1. Mock Data for Questions ---
const mockQuestions = [
  {
    id: 1,
    question: "What is my Cat Name?",
    options: ["Cindy", "Madrid", "Oris", "Mome"],
    correctAnswer: "Paris",
  },
  {
    id: 2,
    question: "What is 7 multiplied by 8?",
    options: ["49", "56", "64", "72"],
    correctAnswer: "56",
  },
  {
    id: 3,
    question: "Which Statement is Accurate?",
    options: ["Cats Have 9 Lives", "They Like Grapes"],
    correctAnswer: "9 Lives it is",
  },
];

// --- 2. Configuration Constants ---
const QUIZ_DURATION_SECONDS = 60; // Timer with automatic submission

/**
 * Main InteractiveQuiz Component
 */
const InteractiveQuiz = () => {
  // --- 3. State Management ---
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [isQuizFinished, setIsQuizFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(QUIZ_DURATION_SECONDS);
  const [validationError, setValidationError] = useState('');

  const currentQuestion = mockQuestions[currentQuestionIndex];
  const totalQuestions = mockQuestions.length;

  // --- 4. Timer Logic (Automatic Submission) ---
  useEffect(() => {
    if (isQuizFinished) return;

    if (timeLeft <= 0) {
      // Automatic submission
      setIsQuizFinished(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prevTime => prevTime - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isQuizFinished]);

  // --- 5. Handlers ---

  /**
   * Handles user click selection of an option.
   */
  const handleAnswerSelect = useCallback((option) => {
    setUserAnswers(prevAnswers => ({
      ...prevAnswers,
      [currentQuestion.id]: option,
    }));
    // Clear validation error on interaction
    setValidationError('');
  }, [currentQuestion]);

  /**
   * Handles navigation to the next question and checks for validation (Form Validation).
   */
  const handleNext = () => {
    if (!userAnswers[currentQuestion.id]) {
      setValidationError("Please select an answer before moving on.");
      return;
    }

    // Clear validation error if an answer is selected
    setValidationError('');

    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prevIndex => prevIndex + 1);
    } else {
      // Reached the end, time to submit
      handleSubmit();
    }
  };

  /**
   * Submits the quiz and shows the results screen.
   */
  const handleSubmit = () => {
    // Final validation before submission
    const allAnswered = mockQuestions.every(q => userAnswers.hasOwnProperty(q.id));
    if (!allAnswered) {
      // This is a basic check. For this project, we'll let the 'Next' button handle
      // validation for un-answered questions while navigating.
    }
    setIsQuizFinished(true);
  };

  /**
   * Handles Keyboard Navigation (1-4 keys for answers).
   */
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (isQuizFinished) return;
      
      const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3 };
      const optionIndex = keyMap[event.key];

      if (optionIndex !== undefined && currentQuestion.options[optionIndex]) {
        handleAnswerSelect(currentQuestion.options[optionIndex]);
      } else if (event.key === 'Enter') {
        // Optional: Use Enter to proceed to the next question
        handleNext();
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [isQuizFinished, currentQuestion, handleAnswerSelect]);

  // --- 6. Calculated Values (Memoized for efficiency) ---
  const { score, review } = useMemo(() => {
    if (!isQuizFinished) return { score: 0, review: [] };

    let calculatedScore = 0;
    const finalReview = mockQuestions.map(q => {
      const userAnswer = userAnswers[q.id];
      const isCorrect = userAnswer === q.correctAnswer;
      if (isCorrect) {
        calculatedScore += 1;
      }
      return {
        ...q,
        userAnswer,
        isCorrect,
      };
    });

    return { score: calculatedScore, review: finalReview };
  }, [isQuizFinished, userAnswers]);

  // --- 7. Render Functions ---

  /**
   * Renders the Results Screen with score and review.
   */
  const renderResults = () => (
    <div className="results-screen">
      <h2>🎉 Quiz Complete!</h2>
      <p className="score">
        Your Score: <strong>{score} / {totalQuestions}</strong>
      </p>
      
      <hr />
      
      <h3>Review Answers</h3>
      <div className="review-list">
        {review.map((item, index) => (
          <div key={item.id} className={`review-item ${item.isCorrect ? 'correct' : 'incorrect'}`}>
            <p><strong>Q{index + 1}: {item.question}</strong></p>
            <p>Your Answer: <span className="user-answer">{item.userAnswer || 'Not Answered'}</span></p>
            {!item.isCorrect && (
              <p>Correct Answer: <span className="correct-answer">{item.correctAnswer}</span></p>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  /**
   * Renders the main Quiz Interface.
   */
  const renderQuizInterface = () => {
    const progressPercent = ((currentQuestionIndex) / totalQuestions) * 100;
    const selectedOption = userAnswers[currentQuestion.id];
    
    // Timer formatting
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const timeDisplay = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

    return (
      <div className="quiz-interface">
        {/* Timer */}
        <div className={`timer ${timeLeft <= 10 ? 'warning' : ''}`}>
          Time Left: <strong>{timeDisplay}</strong>
        </div>

        {/* Progress Bar that updates on each answer */}
        <div className="progress-bar-container">
          <div 
            className="progress-bar" 
            style={{ width: `${progressPercent}%` }}
            aria-valuenow={currentQuestionIndex}
            aria-valuemax={totalQuestions}
            role="progressbar"
          ></div>
        </div>
        <div className="progress-text">
          Question {currentQuestionIndex + 1} of {totalQuestions}
        </div>
        
        <hr />

        {/* Question Area */}
        <div className="question-area">
          <h3>{currentQuestion.question}</h3>
          
          {/* Multiple choice questions with click selection */}
          <div className="options-container">
            {currentQuestion.options.map((option, index) => (
              <button
                key={option}
                className={`option-button ${selectedOption === option ? 'selected' : ''}`}
                onClick={() => handleAnswerSelect(option)}
              >
                <span className="key-hint">[{index + 1}]</span> {option}
              </button>
            ))}
          </div>

          {/* Form Validation before submission */}
          {validationError && (
            <p className="error-message">{validationError}</p>
          )}

          {/* Navigation Button */}
          <button 
            className="next-button"
            onClick={handleNext}
          >
            {currentQuestionIndex < totalQuestions - 1 ? 'Next Question' : 'Submit Quiz'}
          </button>
        </div>
      </div>
    );
  };

  // --- 8. Main Render Block ---
  return (
    <div className="interactive-quiz-app">
      <h1>Mini-Project: Interactive Quiz Application</h1>
      {isQuizFinished ? renderResults() : renderQuizInterface()}
    </div>
  );
};

export default InteractiveQuiz;