import { useContext, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { QuizContext } from "../../context/QuizContext";

// Define the type for a question
type Question = {
  id: number;
  type: string;
  question: string;
  choices: Record<string, string>;
  answer: string;
};

export default function QuizSettings() {
  const { questions, addQuestion, deleteQuestion, timer, setTimer } = useContext(QuizContext);

  const [newQuestionText, setNewQuestionText] = useState<string>("");
  const [editingId, setEditingId] = useState<number | null>(null);

  const handleAdd = () => {
    if (!newQuestionText) return;

    if (editingId !== null) {
      // Edit existing question
      const questionToEdit = questions.find((q: Question) => q.id === editingId);
      if (questionToEdit) {
        // Replace question in array
        const updatedQuestion: Question = {
          ...questionToEdit,
          question: newQuestionText,
        };
        const updatedQuestions = questions.map((q: Question) =>
          q.id === editingId ? updatedQuestion : q
        );
        // Update context
        addQuestion(updatedQuestion); // or create a setQuestions function in context
        setEditingId(null);
      }
    } else {
      // Add new question
      const newQuestion: Question = {
        id: Date.now(),
        type: "multiple",
        question: newQuestionText,
        choices: {
          A: "Option A",
          B: "Option B",
          C: "Option C",
          D: "Option D",
        },
        answer: "A",
      };
      addQuestion(newQuestion);
    }

    setNewQuestionText("");
  };

  const handleEdit = (id: number) => {
    const q = questions.find((q: Question) => q.id === id);
    if (q) {
      setNewQuestionText(q.question);
      setEditingId(id);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quiz Timer (seconds)</Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={timer.toString()}
        onChangeText={(text) => setTimer(Number(text))}
      />

      <Text style={styles.title}>{editingId !== null ? "Edit Question" : "Add Question"}</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter question"
        value={newQuestionText}
        onChangeText={setNewQuestionText}
      />

      <Pressable style={styles.addBtn} onPress={handleAdd}>
        <Text style={{ color: "#fff" }}>{editingId !== null ? "Save Question" : "Add Question"}</Text>
      </Pressable>

      <Text style={styles.title}>All Questions</Text>

      <FlatList
        data={questions}
        keyExtractor={(item: Question) => item.id.toString()}
        renderItem={({ item }: { item: Question }) => (
          <View style={styles.item}>
            <Text>{item.question}</Text>
            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
              <Pressable onPress={() => handleEdit(item.id)}>
                <Text style={{ color: "blue" }}>Edit</Text>
              </Pressable>
              <Pressable onPress={() => deleteQuestion(item.id)}>
                <Text style={{ color: "red" }}>Delete</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 16, fontWeight: "bold", marginTop: 15 },
  input: {
    borderWidth: 1,
    padding: 10,
    marginVertical: 10,
    borderRadius: 6,
  },
  addBtn: {
    backgroundColor: "#007bff",
    padding: 12,
    borderRadius: 6,
    alignItems: "center",
  },
  item: {
    marginVertical: 8,
    padding: 10,
    borderWidth: 1,
    borderRadius: 6,
  },
});