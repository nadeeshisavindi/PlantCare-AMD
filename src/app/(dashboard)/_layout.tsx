import { Redirect, Tabs } from "expo-router"
import { Icon } from "@/components/ui"
import { useAuth } from "@/hooks/useAuth"

const tabIcon =
  (name: string) =>
  ({ color, size }: { color: any; size: number }) => (
    <Icon name={name} color={String(color)} size={size} />
  )

const DashboardLayout = () => {
  const { user, loading } = useAuth()
  if (!loading && !user) return <Redirect href="/login" />

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#059669",
        tabBarInactiveTintColor: "#9ca3af"
      }}
    >
      <Tabs.Screen name="home" options={{ title: "Home", tabBarIcon: tabIcon("home") }} />
      <Tabs.Screen name="plants" options={{ title: "Plants", tabBarIcon: tabIcon("local-florist") }} />
      <Tabs.Screen name="tasks" options={{ title: "Care Tasks", tabBarIcon: tabIcon("checklist") }} />
      <Tabs.Screen name="profile" options={{ title: "Profile", tabBarIcon: tabIcon("person") }} />
    </Tabs>
  )
}

export default DashboardLayout
