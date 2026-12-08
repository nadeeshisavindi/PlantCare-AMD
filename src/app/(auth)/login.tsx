import { useState } from "react"
import { Text, TouchableOpacity, View } from "react-native"
import { useRouter } from "expo-router"
import { Button, Field, Icon, Screen } from "@/components/ui"
import { authErrorMessage, login } from "@/service/auth.service"
import { useLoader } from "@/hooks/useLoader"

const LoginScreen = () => {
  const router = useRouter()
  const { showLoader, hideLoader } = useLoader()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({})

  const handleLogin = async () => {
    const e: typeof errors = {}
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) e.email = "Enter a valid email"
    if (!password) e.password = "Password is required"
    setErrors(e)
    if (Object.keys(e).length) return

    try {
      showLoader()
      await login(email, password)
      // AuthContext picks up the user and the layouts redirect to /home
    } catch (err) {
      setErrors({ form: authErrorMessage(err) })
    } finally {
      hideLoader()
    }
  }

  return (
    <Screen title="PlantCare" subtitle="Sign in to look after your plants">
      <View className="mb-6 items-center">
        <Icon name="local-florist" size={72} color="#059669" />
      </View>
      {errors.form ? (
        <Text className="mb-3 rounded-xl bg-red-100 p-3 text-red-700">{errors.form}</Text>
      ) : null}
      <Field
        label="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        placeholder="you@example.com"
        error={errors.email}
      />
      <Field
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        placeholder="••••••••"
        error={errors.password}
      />
      <Button title="Sign In" onPress={handleLogin} />
      <TouchableOpacity onPress={() => router.push("/register")} className="items-center py-2">
        <Text className="text-emerald-700">
          No account yet? <Text className="font-bold">Register</Text>
        </Text>
      </TouchableOpacity>
    </Screen>
  )
}

export default LoginScreen
