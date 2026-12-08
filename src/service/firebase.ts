import { getApp, getApps, initializeApp } from "firebase/app"
// @ts-ignore - exported at runtime by the React Native build of firebase/auth
import { firebaseConfig } from "@/config/firebaseConfig"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { getAuth, getReactNativePersistence, initializeAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore"

const app = getApps().length ? getApp() : initializeApp(firebaseConfig)

// initializeAuth throws on fast-refresh when already initialised -> fall back to getAuth
const createAuth = () => {
  try {
    return initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage)
    })
  } catch {
    return getAuth(app)
  }
}

export const auth = createAuth()
export const db = getFirestore(app)
