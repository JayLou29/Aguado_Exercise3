import { router } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { QuizContext } from "../../context/QuizContext";

export default function PreviewQuiz() {
  const { questions, timer, highestScore, setHighestScore } =
    useContext(QuizContext);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [timeLeft, setTimeLeft] = useState<number>(timer); // ✅ Typed as number

  const currentQuestion = questions[currentIndex];

  // Reset timer when timer changes
  useEffect(() => {
    setTimeLeft(timer);
  }, [timer]);

  // Countdown logic
  useEffect(() => {
    if (timeLeft === 0) {
      calculateScore();
      return;
    }

    const interval = setInterval(() => setTimeLeft((prev: number) => prev - 1), 1000); // ✅ typed prev
    return () => clearInterval(interval);
  }, [timeLeft]);

  // Handle selecting an answer
  const handleAnswer = (choice: string) => {
    setAnswers({ ...answers, [currentQuestion.id]: choice });
  };

  // Calculate score
  const calculateScore = () => {
    let score = 0;

    questions.forEach((q: { id: number; answer: string }) => { // ✅ typed q
      if (answers[q.id] === q.answer) score++;
    });

    if (score > highestScore) setHighestScore(score);

    router.push({
      pathname: "/result",
      params: { score },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.timer}>Time Left: {timeLeft}s</Text>

      <Text style={styles.question}>
        {currentIndex + 1}. {currentQuestion.question}
      </Text>

      {Object.entries(currentQuestion.choices).map(([key, value]) => {
        const choiceText = value as string; // ✅ assert string
        const isSelected = answers[currentQuestion.id] === key;

        return (
          <Pressable
            key={key}
            onPress={() => handleAnswer(key)}
            style={({ pressed }) => [
              styles.choice,
              isSelected && styles.selectedChoice,
              pressed && styles.pressedChoice,
            ]}
          >
            <Text style={isSelected ? styles.selectedText : undefined}>
              {key}. {choiceText}
            </Text>
          </Pressable>
        );
      })}

      <View style={styles.nav}>
        {currentIndex > 0 && (
          <Pressable
            style={styles.btn}
            onPress={() => setCurrentIndex(currentIndex - 1)}
          >
            <Text>Previous</Text>
          </Pressable>
        )}

        {currentIndex < questions.length - 1 ? (
          <Pressable
            style={styles.btn}
            onPress={() => setCurrentIndex(currentIndex + 1)}
          >
            <Text>Next</Text>
          </Pressable>
        ) : (
          <Pressable style={styles.submit} onPress={calculateScore}>
            <Text style={{ color: "#fff" }}>Submit</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  timer: { fontSize: 18, marginBottom: 10, color: "red" },
  question: { fontSize: 18, marginBottom: 20 },
  choice: {
    padding: 12,
    borderWidth: 1,
    marginBottom: 10,
    borderRadius: 6,
    borderColor: "#ccc",
    backgroundColor: "#fff",
  },
  selectedChoice: {
    backgroundColor: "#90ee90", // ✅ green highlight for selected
    borderColor: "green",
  },
  pressedChoice: {
    backgroundColor: "#ddd", // ✅ gray when pressing
  },
  selectedText: {
    fontWeight: "bold",
  },
  nav: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  btn: {
    padding: 10,
    backgroundColor: "#ddd",
    borderRadius: 6,
  },
  submit: {
    padding: 10,
    backgroundColor: "green",
    borderRadius: 6,
  },
});