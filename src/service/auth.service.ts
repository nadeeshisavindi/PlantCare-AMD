import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile
} from "firebase/auth"
import { auth } from "./firebase"

export const register = async (name: string, email: string, password: string) => {
  const cred = await createUserWithEmailAndPassword(auth, email.trim(), password)
  await updateProfile(cred.user, { displayName: name.trim() })
  return cred.user
}

export const login = async (email: string, password: string) => {
  const cred = await signInWithEmailAndPassword(auth, email.trim(), password)
  return cred.user
}

export const logout = () => signOut(auth)

export const authErrorMessage = (err: unknown): string => {
  const code = (err as { code?: string })?.code ?? ""
  switch (code) {
    case "auth/email-already-in-use":
      return "An account with this email already exists."
    case "auth/invalid-email":
      return "Please enter a valid email address."
    case "auth/weak-password":
      return "Password must be at least 6 characters."
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Invalid email or password."
    case "auth/too-many-requests":
      return "Too many attempts. Please try again later."
    case "auth/network-request-failed":
      return "Network error. Check your internet connection."
    default:
      return "Something went wrong. Please try again."
  }
}
