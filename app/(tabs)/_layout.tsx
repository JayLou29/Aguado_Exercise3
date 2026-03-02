import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: "Preview Quiz" }} />
      <Tabs.Screen name="settings" options={{ title: "Quiz Settings" }} />
    </Tabs>
  );
}