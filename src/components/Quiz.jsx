import React, { useState } from 'react'
import './Quiz.css'

const Quiz = ({ question, answers, correctAnswer, hint }) => {
  const [selected, setSelected] = useState(null)
  const [answered, setAnswered] = useState(false)
  const handleClick = (index) => {

    if (answered) return
    
    setSelected(index)
    setAnswered(true)
  }

  return (
    <div className="quiz">
      <h2>{question}</h2>
      <div className="answers">
        {answers.map((answer, index) => {
          let buttonClass = "answer-btn"
          
          if (answered) {
            if (index === correctAnswer) {
              buttonClass = "answer-btn correct"
            } else if (index === selected && index !== correctAnswer) {
              buttonClass = "answer-btn wrong"
            }
          }
          
          return (
            <button
              key={index}
              className={buttonClass}
              onClick={() => handleClick(index)}
              disabled={answered}
            >
              {answer}
            </button>
          )
        })}
      </div>
      
      {answered && selected === correctAnswer && (
        <div className="hint">
          <p className="correct-text">ПРАВИЛЬНО!</p>
          {hint && <p>{hint}</p>}
        </div>
      )}
    </div>
  )
}

export default Quiz