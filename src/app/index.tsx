import { Redirect } from "expo-router"
import { ActivityIndicator, View } from "react-native"
import { useAuth } from "@/hooks/useAuth"

const IndexScreen = () => {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-emerald-50">
        <ActivityIndicator size="large" color="#059669" />
      </View>
    )
  }
  return <Redirect href={user ? "/home" : "/login"} />
}

export default IndexScreen
