import { useLocalSearchParams } from "expo-router";
import { useContext } from "react";
import { StyleSheet, Text, View } from "react-native";
import { QuizContext } from "../context/QuizContext";

export default function Result() {
  const { score } = useLocalSearchParams();
  const { highestScore } = useContext(QuizContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quiz Completed!</Text>
      <Text>Your Score: {score}</Text>
      <Text>Highest Score: {highestScore}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, marginBottom: 20 },
});