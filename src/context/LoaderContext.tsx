import React, { createContext, useCallback, useMemo, useState, ReactNode } from "react"
import { View, ActivityIndicator } from "react-native"

interface LoaderContextProps {
  showLoader: () => void
  hideLoader: () => void
  isLoading: boolean
}

export const LoaderContext = createContext<LoaderContextProps>({
  showLoader: () => {},
  hideLoader: () => {},
  isLoading: false
})

export const LoaderProvider = ({ children }: { children: ReactNode }) => {
  const [isLoading, setIsLoading] = useState(false)
  const showLoader = useCallback(() => setIsLoading(true), [])
  const hideLoader = useCallback(() => setIsLoading(false), [])
  const value = useMemo(
    () => ({ showLoader, hideLoader, isLoading }),
    [showLoader, hideLoader, isLoading]
  )

  return (
    <LoaderContext.Provider value={value}>
      {children}
      {isLoading && (
        <View
          className="absolute top-0 left-0 right-0 bottom-0 justify-center items-center bg-black/30"
          style={{ zIndex: 50, elevation: 50 }}
        >
          <View className="bg-white p-6 rounded-2xl shadow-lg">
            <ActivityIndicator size="large" color="#059669" />
          </View>
        </View>
      )}
    </LoaderContext.Provider>
  )
}
