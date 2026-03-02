import React, { createContext, useState } from "react";
import { questions as defaultQuestions } from "../components/ui/questions";

export const QuizContext = createContext<any>(null);

export const QuizProvider = ({ children }: any) => {
  const [questions, setQuestions] = useState(defaultQuestions);
  const [timer, setTimer] = useState(60); // default 60 seconds
  const [highestScore, setHighestScore] = useState(0);

  const addQuestion = (newQuestion: any) => setQuestions([...questions, newQuestion]);
  const deleteQuestion = (id: number) => setQuestions(questions.filter((q: any) => q.id !== id));
  const editQuestion = (id: number, updatedQuestion: any) =>
    setQuestions(questions.map((q: any) => (q.id === id ? updatedQuestion : q)));

  return (
    <QuizContext.Provider
      value={{
        questions,
        setQuestions,
        addQuestion,
        deleteQuestion,
        editQuestion,
        timer,
        setTimer,
        highestScore,
        setHighestScore,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
};