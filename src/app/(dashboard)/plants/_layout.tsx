import { Stack } from "expo-router"

const PlantsLayout = () => (
  <Stack screenOptions={{ headerShown: false, animation: "slide_from_right" }}>
    <Stack.Screen name="index" />
    <Stack.Screen name="form" />
    <Stack.Screen name="[id]" />
  </Stack>
)

export default PlantsLayout
