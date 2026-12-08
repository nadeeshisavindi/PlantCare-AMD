import * as ImageManipulator from "expo-image-manipulator"
import * as ImagePicker from "expo-image-picker"

export type PhotoSource = "camera"

export const pickPlantPhoto = async (source: PhotoSource): Promise<string | null> => {
  const permission =
    source === "camera"
      ? await ImagePicker.requestCameraPermissionsAsync()
      : await ImagePicker.requestMediaLibraryPermissionsAsync()
  if (!permission.granted) throw new Error("permission-denied")

  const options: ImagePicker.ImagePickerOptions = {
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.7
  }
  const result =
    source === "camera"
      ? await ImagePicker.launchCameraAsync(options)
      : await ImagePicker.launchImageLibraryAsync({ ...options, mediaTypes: ["images"] })
  if (result.canceled || !result.assets?.length) return null

  const small = await ImageManipulator.manipulateAsync(
    result.assets[0].uri,
    [{ resize: { width: 480 } }],
    { compress: 0.5, format: ImageManipulator.SaveFormat.JPEG, base64: true }
  )
  return `data:image/jpeg;base64,${small.base64}`
}
