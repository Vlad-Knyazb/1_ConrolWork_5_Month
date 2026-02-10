import React from 'react'
import Quiz from './Quiz'

function App() {
  const quizData = {
    question: "Какой цвет нового айфона самый популярный?",
    answers: ["Белый", "Черный", "Оранжевый", "Титановый"],
    correctAnswer: 2,
  }

  return (
    <div className="app">
      <h1>Викторина</h1>
      <Quiz {...quizData} />
    </div>
  )
}

export default App