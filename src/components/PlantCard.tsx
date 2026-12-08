import React, { memo } from "react"
import { Image, Text, TouchableOpacity, View } from "react-native"
import { Plant } from "@/types"
import { Icon } from "./ui"

const PlantCard = ({ plant, onPress }: { plant: Plant; onPress: (p: Plant) => void }) => (
  <TouchableOpacity
    onPress={() => onPress(plant)}
    className="mb-3 flex-row items-center rounded-2xl bg-white p-3"
  >
    {plant.imageUrl ? (
      <Image
        source={{ uri: plant.imageUrl }}
        style={{ width: 64, height: 64, borderRadius: 14 }}
      />
    ) : (
      <View className="h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100">
        <Icon name="local-florist" size={32} color="#059669" />
      </View>
    )}
    <View className="ml-3 flex-1">
      <Text className="text-lg font-bold text-emerald-950">{plant.name}</Text>
      <Text className="text-emerald-700">{plant.species}</Text>
      {plant.location ? (
        <Text className="text-xs text-gray-500">{plant.location}</Text>
      ) : null}
    </View>
    <Icon name="chevron-right" color="#6ee7b7" />
  </TouchableOpacity>
)

export default memo(PlantCard)
