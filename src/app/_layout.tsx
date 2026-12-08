import "../global.css"
import { Slot } from "expo-router"
import { StatusBar } from "expo-status-bar"
import { AuthProvider } from "@/context/AuthContext"
import { DataProvider } from "@/context/DataContext"
import { LoaderProvider } from "@/context/LoaderContext"

const RootLayout = () => {
  return (
    <LoaderProvider>
      <AuthProvider>
        <DataProvider>
          <StatusBar style="dark" />
          <Slot />
        </DataProvider>
      </AuthProvider>
    </LoaderProvider>
  )
}

export default RootLayout
