import { useState } from "react"
import { Text, TouchableOpacity } from "react-native"
import { useRouter } from "expo-router"
import { Button, Field, Screen } from "@/components/ui"
import { authErrorMessage, register } from "@/service/auth.service"
import { useLoader } from "@/hooks/useLoader"

const RegisterScreen = () => {
  const router = useRouter()
  const { showLoader, hideLoader } = useLoader()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [conPassword, setConPassword] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleRegister = async () => {
    const e: Record<string, string> = {}
    if (name.trim().length < 2) e.name = "Name must be at least 2 characters"
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) e.email = "Enter a valid email"
    if (password.length < 6) e.password = "Password must be at least 6 characters"
    if (conPassword !== password) e.conPassword = "Passwords do not match"
    setErrors(e)
    if (Object.keys(e).length) return

    try {
      showLoader()
      await register(name, email, password)
    } catch (err) {
      setErrors({ form: authErrorMessage(err) })
    } finally {
      hideLoader()
    }
  }

  return (
    <Screen title="Create account" onBack={() => router.back()}>
      {errors.form ? (
        <Text className="mb-3 rounded-xl bg-red-100 p-3 text-red-700">{errors.form}</Text>
      ) : null}
      <Field label="Name" value={name} onChangeText={setName} placeholder="Your name" error={errors.name} />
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
        placeholder="At least 6 characters"
        error={errors.password}
      />
      <Field
        label="Confirm password"
        value={conPassword}
        onChangeText={setConPassword}
        secureTextEntry
        placeholder="Repeat password"
        error={errors.conPassword}
      />
      <Button title="Register" onPress={handleRegister} />
      <TouchableOpacity onPress={() => router.back()} className="items-center py-2">
        <Text className="text-emerald-700">
          Already registered? <Text className="font-bold">Sign in</Text>
        </Text>
      </TouchableOpacity>
    </Screen>
  )
}

export default RegisterScreen
