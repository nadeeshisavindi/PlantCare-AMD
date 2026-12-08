import { Alert, Text, View } from "react-native"
import { Button, Icon, Screen } from "@/components/ui"
import { useAuth } from "@/hooks/useAuth"
import { useData } from "@/hooks/useData"
import { logout } from "@/service/auth.service"

const ProfileScreen = () => {
  const { user } = useAuth()
  const { plants, tasks } = useData()
  const done = tasks.filter((t) => t.status === "completed").length

  const confirmLogout = () =>
    Alert.alert("Sign out", "Do you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      { text: "Sign out", style: "destructive", onPress: () => logout() }
    ])

  return (
    <Screen title="Profile">
      <View className="mb-6 items-center rounded-2xl bg-white p-6">
        <View className="mb-3 h-20 w-20 items-center justify-center rounded-full bg-emerald-100">
          <Icon name="person" size={44} color="#059669" />
        </View>
        <Text className="text-xl font-bold text-emerald-950">{user?.displayName ?? "Plant lover"}</Text>
        <Text className="text-gray-500">{user?.email}</Text>
      </View>
      <View className="mb-6 rounded-2xl bg-white p-4">
        <Text className="text-emerald-900">🌿 Plants: {plants.length}</Text>
        <Text className="mt-1 text-emerald-900">✅ Tasks completed: {done}</Text>
        <Text className="mt-1 text-emerald-900">⏳ Tasks pending: {tasks.length - done}</Text>
      </View>
      <Button title="Sign out" variant="danger" onPress={confirmLogout} />
    </Screen>
  )
}

export default ProfileScreen
