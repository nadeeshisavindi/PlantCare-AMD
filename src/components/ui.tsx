import { CareType } from "@/types"
import MaterialIcons from "@react-native-vector-icons/material-icons"
import { ReactNode } from "react"
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View
} from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

export const careIcon: Record<CareType, string> = {
  watering: "water-drop",
  fertilizing: "eco",
  pruning: "content-cut"
}

export const careLabel: Record<CareType, string> = {
  watering: "Watering",
  fertilizing: "Fertilizing",
  pruning: "Pruning"
}

export const Icon = ({
  name,
  size = 22,
  color = "#065f46"
}: {
  name: string
  size?: number
  color?: string
}) => <MaterialIcons name={name as any} size={size} color={color} />

interface ScreenProps {
  title: string
  subtitle?: string
  onBack?: () => void
  right?: ReactNode
  scroll?: boolean
  children: ReactNode
}

export const Screen = ({
  title,
  subtitle,
  onBack,
  right,
  scroll = true,
  children
}: ScreenProps) => {
  const insets = useSafeAreaInsets()
  return (
    <KeyboardAvoidingView
      className="flex-1 bg-emerald-50"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ paddingTop: insets.top }}
    >
      <View className="flex-row items-center px-4 py-3">
        {onBack && (
          <TouchableOpacity onPress={onBack} className="mr-3 p-1">
            <Icon name="arrow-back" size={26} />
          </TouchableOpacity>
        )}
        <View className="flex-1">
          <Text className="text-2xl font-bold text-emerald-900">{title}</Text>
          {subtitle ? <Text className="text-emerald-700">{subtitle}</Text> : null}
        </View>
        {right}
      </View>
      {scroll ? (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
        >
          {children}
        </ScrollView>
      ) : (
        <View className="flex-1">{children}</View>
      )}
    </KeyboardAvoidingView>
  )
}

export const HeaderButton = ({
  icon,
  onPress
}: {
  icon: string
  onPress: () => void
}) => (
  <TouchableOpacity
    onPress={onPress}
    className="h-11 w-11 items-center justify-center rounded-full bg-emerald-600"
  >
    <Icon name={icon} color="#fff" size={24} />
  </TouchableOpacity>
)

interface ButtonProps {
  title: string
  onPress: () => void
  variant?: "primary" | "danger" | "outline"
  loading?: boolean
  disabled?: boolean
}

export const Button = ({
  title,
  onPress,
  variant = "primary",
  loading,
  disabled
}: ButtonProps) => {
  const styles =
    variant === "primary"
      ? "bg-emerald-600"
      : variant === "danger"
        ? "bg-red-500"
        : "border border-emerald-600 bg-transparent"
  const text = variant === "outline" ? "text-emerald-700" : "text-white"
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      className={`mb-3 items-center rounded-xl py-3.5 ${styles} ${disabled || loading ? "opacity-60" : ""}`}
    >
      {loading ? (
        <ActivityIndicator color={variant === "outline" ? "#059669" : "#fff"} />
      ) : (
        <Text className={`text-base font-semibold ${text}`}>{title}</Text>
      )}
    </TouchableOpacity>
  )
}

export const Field = ({
  label,
  error,
  ...props
}: TextInputProps & { label: string; error?: string }) => (
  <View className="mb-4">
    <Text className="mb-1 font-semibold text-emerald-900">{label}</Text>
    <TextInput
      placeholderTextColor="#9ca3af"
      className={`rounded-xl border bg-white px-4 py-3 text-base text-gray-900 ${error ? "border-red-400" : "border-emerald-200"}`}
      {...props}
    />
    {error ? <Text className="mt-1 text-sm text-red-500">{error}</Text> : null}
  </View>
)

export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange
}: {
  label?: string
  options: { value: T; label: string }[]
  value: T
  onChange: (v: T) => void
}) {
  return (
    <View className="mb-4">
      {label ? (
        <Text className="mb-1 font-semibold text-emerald-900">{label}</Text>
      ) : null}
      <View className="flex-row rounded-xl bg-emerald-100 p-1">
        {options.map((o) => {
          const active = o.value === value
          return (
            <TouchableOpacity
              key={o.value}
              onPress={() => onChange(o.value)}
              className={`flex-1 items-center rounded-lg py-2.5 ${active ? "bg-emerald-600" : ""}`}
            >
              <Text
                className={`text-sm font-semibold ${active ? "text-white" : "text-emerald-800"}`}
              >
                {o.label}
              </Text>
            </TouchableOpacity>
          )
        })}
      </View>
    </View>
  )
}

export const EmptyState = ({
  icon,
  title,
  message
}: {
  icon: string
  title: string
  message?: string
}) => (
  <View className="items-center px-8 py-12">
    <Icon name={icon} size={56} color="#6ee7b7" />
    <Text className="mt-3 text-lg font-bold text-emerald-900">{title}</Text>
    {message ? (
      <Text className="mt-1 text-center text-emerald-700">{message}</Text>
    ) : null}
  </View>
)

export const ErrorBanner = ({ message }: { message: string }) => (
  <View className="mx-4 mb-3 rounded-xl bg-red-100 p-3">
    <Text className="text-red-700">{message}</Text>
  </View>
)

export const Loading = () => (
  <View className="flex-1 items-center justify-center py-16">
    <ActivityIndicator size="large" color="#059669" />
  </View>
)
