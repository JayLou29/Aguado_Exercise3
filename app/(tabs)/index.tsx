import { router } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { QuizContext } from "../../context/QuizContext";

export default function PreviewQuiz() {
  const { questions, timer, highestScore, setHighestScore } =
    useContext(QuizContext);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<any>({});
  const [timeLeft, setTimeLeft] = useState(timer);

  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    setTimeLeft(timer);
  }, [timer]);

  useEffect(() => {
    if (timeLeft <= 0) {
      calculateScore();
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prev: number) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft]);

  const handleAnswer = (choice: string) => {
    setAnswers({ ...answers, [currentQuestion.id]: choice });
  };

  const calculateScore = () => {
    let score = 0;

    questions.forEach((q: any) => {
      if (answers[q.id] === q.answer) score++;
    });

    if (score > highestScore) {
      setHighestScore(score);
    }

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

      {Object.entries(currentQuestion.choices).map(
        ([key, value]: any) => (
          <Pressable
            key={key}
            style={styles.choice}
            onPress={() => handleAnswer(key)}
          >
            <Text>{key}. {value}</Text>
          </Pressable>
        )
      )}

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
          <Pressable
            style={styles.submit}
            onPress={calculateScore}
          >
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