"use client"

import { useState } from "react"
import { CheckCircle, XCircle, RotateCcw, Trophy, BookOpen, Pencil, Check, X, Plus, Trash2 } from "lucide-react"

export interface QuestionData {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

interface QuizProps {
  isAdmin: boolean
  questionsData: QuestionData[]
  setQuestionsData: (questions: QuestionData[]) => void
}

export function Quiz({ isAdmin, questionsData, setQuestionsData }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [answeredQuestions, setAnsweredQuestions] = useState<Set<number>>(new Set())
  const [isFinished, setIsFinished] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [editingQuestion, setEditingQuestion] = useState<QuestionData | null>(null)
  const [isAddingNew, setIsAddingNew] = useState(false)

  const handleAnswer = (answerIndex: number) => {
    if (answeredQuestions.has(currentQuestion) || isEditing) return

    setSelectedAnswer(answerIndex)
    setShowResult(true)
    setAnsweredQuestions(new Set([...answeredQuestions, currentQuestion]))

    if (answerIndex === questionsData[currentQuestion].correctAnswer) {
      setScore(score + 1)
    }
  }

  const handleNext = () => {
    if (currentQuestion < questionsData.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    } else {
      setIsFinished(true)
    }
  }

  const handleRestart = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setScore(0)
    setAnsweredQuestions(new Set())
    setIsFinished(false)
    setIsEditing(false)
    setEditingQuestion(null)
    setIsAddingNew(false)
  }

  const handleEdit = () => {
    setEditingQuestion({ ...questionsData[currentQuestion] })
    setIsEditing(true)
    setIsAddingNew(false)
  }

  const handleAddNewQuestion = () => {
    const newQuestion: QuestionData = {
      id: Date.now(),
      question: "Nueva pregunta?",
      options: ["Opcion A", "Opcion B", "Opcion C", "Opcion D"],
      correctAnswer: 0,
      explanation: "Explicacion de la respuesta correcta.",
    }
    setQuestionsData([...questionsData, newQuestion])
    setCurrentQuestion(questionsData.length)
    setSelectedAnswer(null)
    setShowResult(false)
    setEditingQuestion(newQuestion)
    setIsEditing(true)
    setIsAddingNew(true)
  }

  const handleSave = () => {
    if (editingQuestion) {
      const newQuestions = [...questionsData]
      if (isAddingNew) {
        newQuestions[questionsData.length - 1] = editingQuestion
      } else {
        newQuestions[currentQuestion] = editingQuestion
      }
      setQuestionsData(newQuestions)
      setIsEditing(false)
      setEditingQuestion(null)
      setIsAddingNew(false)
    }
  }

  const handleCancel = () => {
    if (isAddingNew) {
      // Remove the newly added question
      const newQuestions = questionsData.slice(0, -1)
      setQuestionsData(newQuestions)
      setCurrentQuestion(Math.max(0, newQuestions.length - 1))
    }
    setIsEditing(false)
    setEditingQuestion(null)
    setIsAddingNew(false)
  }

  const handleDeleteQuestion = () => {
    if (questionsData.length > 1) {
      const newQuestions = questionsData.filter((_, index) => index !== currentQuestion)
      setQuestionsData(newQuestions)
      if (currentQuestion >= newQuestions.length) {
        setCurrentQuestion(newQuestions.length - 1)
      }
      setIsEditing(false)
      setEditingQuestion(null)
      setIsAddingNew(false)
      setSelectedAnswer(null)
      setShowResult(false)
      setAnsweredQuestions(new Set([...answeredQuestions].filter(q => q !== currentQuestion)))
    }
  }

  const handleOptionChange = (index: number, value: string) => {
    if (editingQuestion) {
      const newOptions = [...editingQuestion.options]
      newOptions[index] = value
      setEditingQuestion({ ...editingQuestion, options: newOptions })
    }
  }

  const handleAddOption = () => {
    if (editingQuestion && editingQuestion.options.length < 6) {
      setEditingQuestion({
        ...editingQuestion,
        options: [...editingQuestion.options, "Nueva opcion"],
      })
    }
  }

  const handleRemoveOption = (index: number) => {
    if (editingQuestion && editingQuestion.options.length > 2) {
      const newOptions = editingQuestion.options.filter((_, i) => i !== index)
      let newCorrectAnswer = editingQuestion.correctAnswer
      if (index === editingQuestion.correctAnswer) {
        newCorrectAnswer = 0
      } else if (index < editingQuestion.correctAnswer) {
        newCorrectAnswer = editingQuestion.correctAnswer - 1
      }
      setEditingQuestion({
        ...editingQuestion,
        options: newOptions,
        correctAnswer: newCorrectAnswer,
      })
    }
  }

  const percentage = Math.round((score / questionsData.length) * 100)

  if (isFinished) {
    return (
      <div className="flex h-full flex-col items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-md text-center">
          <div className="mb-6 flex justify-center">
            <div
              className={`flex h-20 w-20 items-center justify-center rounded-full ${
                percentage >= 70 ? "bg-accent/20" : "bg-destructive/20"
              }`}
            >
              {percentage >= 70 ? (
                <Trophy className="h-10 w-10 text-accent" />
              ) : (
                <BookOpen className="h-10 w-10 text-destructive" />
              )}
            </div>
          </div>

          <h2 className="mb-2 text-2xl font-bold text-foreground sm:text-3xl">
            {percentage >= 70 ? "Excelente Trabajo" : "Sigue Practicando"}
          </h2>

          <p className="mb-6 text-muted-foreground">
            {percentage >= 70
              ? "Sos un experto en el mostrador. Estas listo para orientar a los pacientes diabeticos."
              : "Necesitas repasar algunos conceptos antes de atender. Revisa la presentacion y volve a intentarlo."}
          </p>

          <div className="mb-8 rounded-2xl bg-card p-6 shadow-sm">
            <div className="text-5xl font-bold text-primary">{percentage}%</div>
            <div className="mt-2 text-sm text-muted-foreground">
              {score} de {questionsData.length} respuestas correctas
            </div>
          </div>

          <button
            onClick={handleRestart}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <RotateCcw className="h-5 w-5" />
            Reiniciar Cuestionario
          </button>
        </div>
      </div>
    )
  }

  const question = questionsData[currentQuestion]

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-2xl">
          {/* Progress */}
          <div className="mb-6">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                Pregunta {currentQuestion + 1} de {questionsData.length}
              </span>
              <span className="font-medium text-primary">
                Puntaje: {score}/{answeredQuestions.size}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full bg-primary transition-all"
                style={{ width: `${((currentQuestion + 1) / questionsData.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Admin buttons */}
          {isAdmin && !isEditing && (
            <div className="mb-4 flex items-center gap-2">
              <button
                onClick={handleAddNewQuestion}
                className="flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/80"
              >
                <Plus className="h-4 w-4" />
                Nueva Pregunta
              </button>
              <button
                onClick={handleEdit}
                className="flex items-center gap-2 rounded-lg bg-accent px-3 py-2 text-xs font-medium text-accent-foreground transition-colors hover:bg-accent/80"
              >
                <Pencil className="h-4 w-4" />
                Editar
              </button>
            </div>
          )}

          {/* Question */}
          <div className="mb-8 rounded-xl bg-card p-6 shadow-sm">
            {isEditing && editingQuestion ? (
              <div className="space-y-4">
                <textarea
                  value={editingQuestion.question}
                  onChange={(e) => setEditingQuestion({ ...editingQuestion, question: e.target.value })}
                  rows={2}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-lg font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            ) : (
              <h3 className="text-lg font-semibold text-foreground sm:text-xl">{question.question}</h3>
            )}
          </div>

          {/* Options */}
          <div className="space-y-3">
            {isEditing && editingQuestion ? (
              <>
                {editingQuestion.options.map((option, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <button
                      onClick={() => setEditingQuestion({ ...editingQuestion, correctAnswer: index })}
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                        editingQuestion.correctAnswer === index
                          ? "bg-accent text-accent-foreground"
                          : "bg-secondary text-secondary-foreground hover:bg-primary/20"
                      }`}
                      title="Marcar como correcta"
                    >
                      {editingQuestion.correctAnswer === index ? (
                        <CheckCircle className="h-5 w-5" />
                      ) : (
                        String.fromCharCode(65 + index)
                      )}
                    </button>
                    <input
                      type="text"
                      value={option}
                      onChange={(e) => handleOptionChange(index, e.target.value)}
                      className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <button
                      onClick={() => handleRemoveOption(index)}
                      className="rounded-lg p-2 text-destructive hover:bg-destructive/10"
                      disabled={editingQuestion.options.length <= 2}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
                {editingQuestion.options.length < 6 && (
                  <button
                    onClick={handleAddOption}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border py-3 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    <Plus className="h-4 w-4" />
                    Agregar opcion
                  </button>
                )}

                {/* Explanation edit */}
                <div className="mt-6 space-y-2">
                  <label className="text-sm font-medium text-foreground">Explicacion</label>
                  <textarea
                    value={editingQuestion.explanation}
                    onChange={(e) => setEditingQuestion({ ...editingQuestion, explanation: e.target.value })}
                    rows={3}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                {/* Save/Cancel buttons */}
                <div className="flex justify-end gap-2 pt-4">
                  <button
                    onClick={handleCancel}
                    className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary"
                  >
                    <X className="h-4 w-4" />
                    Cancelar
                  </button>
                  {!isAddingNew && questionsData.length > 1 && (
                    <button
                      onClick={handleDeleteQuestion}
                      className="flex items-center gap-2 rounded-lg bg-destructive px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-destructive/80"
                    >
                      <Trash2 className="h-4 w-4" />
                      Eliminar
                    </button>
                  )}
                  <button
                    onClick={handleSave}
                    className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/80"
                  >
                    <Check className="h-4 w-4" />
                    Guardar
                  </button>
                </div>
              </>
            ) : (
              question.options.map((option, index) => {
                const isSelected = selectedAnswer === index
                const isCorrect = index === question.correctAnswer
                const showCorrectness = showResult

                let buttonClass = "w-full rounded-xl border-2 p-4 text-left transition-all"

                if (showCorrectness) {
                  if (isCorrect) {
                    buttonClass += " border-accent bg-accent/10 text-foreground"
                  } else if (isSelected && !isCorrect) {
                    buttonClass += " border-destructive bg-destructive/10 text-foreground"
                  } else {
                    buttonClass += " border-border bg-card text-muted-foreground"
                  }
                } else {
                  buttonClass += " border-border bg-card hover:border-primary hover:shadow-md text-foreground"
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    disabled={answeredQuestions.has(currentQuestion)}
                    className={buttonClass}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                          showCorrectness && isCorrect
                            ? "bg-accent text-accent-foreground"
                            : showCorrectness && isSelected && !isCorrect
                            ? "bg-destructive text-primary-foreground"
                            : "bg-secondary text-secondary-foreground"
                        }`}
                      >
                        {showCorrectness ? (
                          isCorrect ? (
                            <CheckCircle className="h-5 w-5" />
                          ) : isSelected ? (
                            <XCircle className="h-5 w-5" />
                          ) : (
                            String.fromCharCode(65 + index)
                          )
                        ) : (
                          String.fromCharCode(65 + index)
                        )}
                      </span>
                      <span className="text-sm sm:text-base">{option}</span>
                    </div>
                  </button>
                )
              })
            )}
          </div>

          {/* Explanation */}
          {showResult && !isEditing && (
            <div className="mt-6 rounded-xl border border-border bg-card p-4">
              <h4 className="mb-2 font-semibold text-foreground">Explicacion</h4>
              <p className="text-sm leading-relaxed text-muted-foreground">{question.explanation}</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between border-t border-border bg-card/50 px-4 py-4 sm:px-8">
        <button
          onClick={handleRestart}
          className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <RotateCcw className="h-4 w-4" />
          <span className="hidden sm:inline">Reiniciar</span>
        </button>

        {showResult && !isEditing && (
          <button
            onClick={handleNext}
            className="rounded-lg bg-primary px-6 py-2 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {currentQuestion < questionsData.length - 1 ? "Siguiente Pregunta" : "Ver Resultados"}
          </button>
        )}
      </div>
    </div>
  )
}
