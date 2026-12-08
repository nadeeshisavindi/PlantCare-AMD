import { useEffect, useState } from "react"
import { Alert, Image, Text, TouchableOpacity } from "react-native"
import { useLocalSearchParams, useRouter } from "expo-router"
import { Button, Field, Screen, Segmented } from "@/components/ui"
import { useAuth } from "@/hooks/useAuth"
import { useData } from "@/hooks/useData"
import { useLoader } from "@/hooks/useLoader"
import { addPlant, updatePlant } from "@/service/plant.service"
import { LightLevel } from "@/types"
import { isValidDate, todayISO } from "@/utils/date"
import { pickPlantPhoto, PhotoSource } from "@/utils/image"

const PlantFormScreen = () => {
  const router = useRouter()
  const { id } = useLocalSearchParams<{ id?: string }>()
  const { user } = useAuth()
  const { plants } = useData()
  const { showLoader, hideLoader } = useLoader()
  const editing = plants.find((p) => p.id === id)

  const [name, setName] = useState("")
  const [species, setSpecies] = useState("")
  const [imageUrl, setImageUrl] = useState("")
  const [location, setLocation] = useState("")
  const [plantingDate, setPlantingDate] = useState(todayISO())
  const [light, setLight] = useState<LightLevel>("medium")
  const [wateringTips, setWateringTips] = useState("")
  const [description, setDescription] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (!editing) return
    setName(editing.name)
    setSpecies(editing.species)
    setImageUrl(editing.imageUrl)
    setLocation(editing.location)
    setPlantingDate(editing.plantingDate)
    setLight(editing.light)
    setWateringTips(editing.wateringTips)
    setDescription(editing.description)
  }, [editing?.id])

  const choosePhoto = async (source: PhotoSource) => {
    try {
      const photo = await pickPlantPhoto(source)
      if (photo) setImageUrl(photo)
    } catch {
      Alert.alert("Permission needed", "Allow camera access in Settings to take a photo.")
    }
  }

  const save = async () => {
    const e: Record<string, string> = {}
    if (name.trim().length < 2) e.name = "Name must be at least 2 characters"
    if (!species.trim()) e.species = "Species is required"
    if (imageUrl.trim() && !/^(https?:\/\/.+|data:image\/)/i.test(imageUrl.trim()))
      e.imageUrl = "Must be a valid http(s) URL"
    if (!isValidDate(plantingDate)) e.plantingDate = "Use format YYYY-MM-DD"
    else if (plantingDate > todayISO()) e.plantingDate = "Planting date cannot be in the future"
    setErrors(e)
    if (Object.keys(e).length || !user) return

    const data = {
      name: name.trim(),
      species: species.trim(),
      imageUrl: imageUrl.trim(),
      location: location.trim(),
      plantingDate,
      light,
      wateringTips: wateringTips.trim(),
      description: description.trim()
    }
    try {
      showLoader()
      if (editing) await updatePlant(editing.id, data)
      else await addPlant(user.uid, data)
      router.back()
    } catch {
      Alert.alert("Error", "Could not save the plant. Please try again.")
    } finally {
      hideLoader()
    }
  }

  return (
    <Screen title={editing ? "Edit Plant" : "Add Plant"} onBack={() => router.back()}>
      <Field label="Name *" value={name} onChangeText={setName} placeholder="e.g. Kitchen Basil" error={errors.name} />
      <Field label="Species *" value={species} onChangeText={setSpecies} placeholder="e.g. Ocimum basilicum" error={errors.species} />
      <Text className="mb-1 font-semibold text-emerald-900">Photo</Text>
      {imageUrl ? (
        <Image
          source={{ uri: imageUrl }}
          style={{ width: "100%", height: 200, borderRadius: 16, marginBottom: 8 }}
          resizeMode="cover"
        />
      ) : null}
      <TouchableOpacity
        onPress={() => choosePhoto("camera")}
        className="mb-3 items-center rounded-xl bg-emerald-600 py-3"
      >
        <Text className="font-semibold text-white">📷 Take photo</Text>
      </TouchableOpacity>
      {imageUrl ? (
        <TouchableOpacity onPress={() => setImageUrl("")} className="mb-3 items-center">
          <Text className="text-red-500">Remove photo</Text>
        </TouchableOpacity>
      ) : null}
      {!imageUrl.startsWith("data:") ? (
        <Field
          label="…or image URL"
          value={imageUrl}
          onChangeText={setImageUrl}
          autoCapitalize="none"
          placeholder="https://..."
          error={errors.imageUrl}
        />
      ) : null}
      <Field label="Location" value={location} onChangeText={setLocation} placeholder="e.g. Balcony" />
      <Field
        label="Planting date *"
        value={plantingDate}
        onChangeText={setPlantingDate}
        placeholder="YYYY-MM-DD"
        error={errors.plantingDate}
      />
      <Segmented
        label="Light requirement"
        value={light}
        onChange={setLight}
        options={[
          { value: "low", label: "Low" },
          { value: "medium", label: "Medium" },
          { value: "high", label: "High" }
        ]}
      />
      <Field label="Watering tips" value={wateringTips} onChangeText={setWateringTips} placeholder="e.g. Keep soil moist" multiline />
      <Field label="Description" value={description} onChangeText={setDescription} placeholder="Notes about this plant" multiline />
      <Button title={editing ? "Save changes" : "Add plant"} onPress={save} />
    </Screen>
  )
}

export default PlantFormScreen
