//Hooks: useState for managing component state
import { useState } from "react";

// Components & Nested Components: Using reusable UI components
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navigation } from "@/components/Navigation"; // ✅ Nested Component: Navigation inside Quiz component

//Using Lucide icons for UI (Icons as components)
import { CheckCircle, XCircle, RotateCcw, Trophy } from "lucide-react";

// quizQuestions array: Static data for rendering with Lists & Keys
const quizQuestions = [
  {
    id: 1,
    question: "Which food gives you steady energy for a long time?",
    options: [
      { text: "🍎 Apple", correct: true, explanation: "Apples have natural sugars that give steady energy!" },
      { text: "🍭 Candy", correct: false, explanation: "Candy gives quick energy but then you feel tired." },
      { text: "🥤 Soda", correct: false, explanation: "Soda has lots of sugar that makes you feel hyper then tired." },
      { text: "🍰 Cake", correct: false, explanation: "Cake is yummy but doesn't give steady energy." }
    ]
  },
  // More questions follow (List rendering later)
];

export default function Quiz() {
  //State: Managing quiz progress and interactions
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);
  const [answers, setAnswers] = useState([]);

  // Event Management: Handling answer selection
  const handleAnswerSelect = (optionIndex) => {
    if (selectedAnswer !== null) return; // Prevent multiple selections
    setSelectedAnswer(optionIndex);
    setShowExplanation(true);
    const isCorrect = quizQuestions[currentQuestion].options[optionIndex].correct;
    if (isCorrect) setScore(score + 1);
    setAnswers([...answers, isCorrect]);
  };

  // Event Management: Move to next question
  const nextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setQuizComplete(true); // Conditional Rendering: Show result screen when complete
    }
  };

  // Event Management: Resetting the quiz
  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setQuizComplete(false);
    setAnswers([]);
  };

  // Utility function for dynamic messages based on score
  const getScoreMessage = () => {
    const percentage = (score / quizQuestions.length) * 100;
    if (percentage >= 80) return { message: "Amazing! You're a food expert! 🌟", color: "bg-happy text-happy-foreground" };
    if (percentage >= 60) return { message: "Great job! You know a lot about food! 😊", color: "bg-calm text-calm-foreground" };
    return { message: "Good try! Keep learning about food! 💪", color: "bg-energetic text-energetic-foreground" };
  };

  // Conditional Rendering: Show result screen when quizComplete is true
  if (quizComplete) {
    const scoreMessage = getScoreMessage();
    return (
      // JSX: Returning UI with Tailwind CSS styling
      <div className="min-h-screen bg-gradient-gentle">
        <Navigation /> {/* Nested Component */}
        <div className="max-w-4xl mx-auto px-4 py-8">
          <Card className="text-center border-2 shadow-lg">
            <CardHeader className="bg-gradient-warm text-secondary-foreground">
              <div className="flex justify-center mb-4">
                <Trophy size={64} className="text-yellow-500" /> {/* Icon as component */}
              </div>
              <CardTitle className="text-3xl">Quiz Complete!</CardTitle>
              <CardDescription className="text-secondary-foreground/80 text-lg">
                You answered {score} out of {quizQuestions.length} questions correctly!
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <Badge className={`${scoreMessage.color} text-xl px-6 py-3 mb-6`}>
                {scoreMessage.message}
              </Badge>

              {/* Lists & Keys: Mapping through questions to show correct/incorrect answers */}
              <div className="grid gap-4 mb-8">
                {quizQuestions.map((question, index) => (
                  <div key={question.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted">
                    {answers[index] ? (
                      <CheckCircle className="text-green-500" size={24} /> // Conditional Rendering
                    ) : (
                      <XCircle className="text-red-500" size={24} /> // Conditional Rendering
                    )}
                    <span className="text-foreground">Question {index + 1}</span>
                  </div>
                ))}
              </div>

              {/* Event Management: Button to reset quiz */}
              <Button variant="warm" size="lg" onClick={resetQuiz} className="gap-2">
                <RotateCcw size={20} />
                Try Again
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const question = quizQuestions[currentQuestion];

  return (
    // JSX & Styling: Tailwind classes for layout
    <div className="min-h-screen bg-gradient-gentle">
      <Navigation /> {/* Nested Component */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Conditional Rendering & JSX */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <Badge variant="outline" className="text-lg px-4 py-2">
              Question {currentQuestion + 1} of {quizQuestions.length}
            </Badge>
            <Badge className="bg-primary text-primary-foreground text-lg px-4 py-2">
              Score: {score}
            </Badge>
          </div>
          {/* Progress Bar (Dynamic width) */}
          <div className="w-full bg-muted rounded-full h-3">
            <div
              className="bg-primary h-3 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Card Component for Question */}
        <Card className="border-2 shadow-lg">
          <CardHeader className="bg-gradient-cool text-accent-foreground">
            <CardTitle className="text-2xl">{question.question}</CardTitle>
            <CardDescription className="text-accent-foreground/80">
              Choose the best answer!
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            {/* Lists & Keys: Rendering answer options dynamically */}
            <div className="grid gap-4 mb-6">
              {question.options.map((option, index) => {
                let buttonVariant = "outline";
                let disabled = false;

                // Conditional Rendering for button state & styling
                if (selectedAnswer !== null) {
                  disabled = true;
                  if (index === selectedAnswer) {
                    buttonVariant = option.correct ? "default" : "destructive";
                  } else if (option.correct) {
                    buttonVariant = "default";
                  }
                }

                return (
                  // Event Management: onClick handler for selecting answer
                  <Button
                    key={index} // Keys for list rendering
                    variant={buttonVariant}
                    size="lg"
                    onClick={() => handleAnswerSelect(index)}
                    disabled={disabled}
                    className="h-16 text-left justify-start text-lg relative"
                  >
                    {option.text}
                    {/* Conditional Rendering for icons */}
                    {selectedAnswer !== null && (
                      <div className="absolute right-4">
                        {option.correct ? (
                          <CheckCircle className="text-green-500" size={24} />
                        ) : index === selectedAnswer ? (
                          <XCircle className="text-red-500" size={24} />
                        ) : null}
                      </div>
                    )}
                  </Button>
                );
              })}
            </div>

            {/* Conditional Rendering for explanation */}
            {showExplanation && selectedAnswer !== null && (
              <div className="bg-muted rounded-lg p-4 mb-6">
                <p className="text-foreground font-medium">
                  {question.options[selectedAnswer].explanation}
                </p>
              </div>
            )}

            {/* Conditional Rendering for Next Question button */}
            {showExplanation && (
              <div className="text-center">
                <Button variant="warm" size="lg" onClick={nextQuestion}>
                  {currentQuestion < quizQuestions.length - 1 ? "Next Question" : "See Results"}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
