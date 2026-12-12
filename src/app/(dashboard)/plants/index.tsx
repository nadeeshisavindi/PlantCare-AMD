import PlantCard from "@/components/PlantCard"
import { EmptyState, ErrorBanner, HeaderButton, Icon, Loading, Screen } from "@/components/ui"
import { useData } from "@/hooks/useData"
import { Plant } from "@/types"
import { useRouter } from "expo-router"
import { useCallback, useMemo, useState } from "react"
import { FlatList, TextInput, View } from "react-native"

const PlantsScreen = () => {
  const router = useRouter()
  const { plants, loading, error } = useData()
  const [search, setSearch] = useState("")

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return plants
    return plants.filter(
      (p) => p.name.toLowerCase().includes(q) || p.species.toLowerCase().includes(q)
    )
  }, [plants, search])

  const open = useCallback(
    (p: Plant) => router.push({ pathname: "/plants/[id]", params: { id: p.id } } as any),
    [router]
  )

  return (
    <Screen
      title="My Plants"
      scroll={false}
      right={<HeaderButton icon="add" onPress={() => router.push("/plants/form" as any)} />}
    >
      {error ? <ErrorBanner message={error} /> : null}
      <View className="mx-4 mb-3 flex-row items-center rounded-xl border border-emerald-200 bg-white px-3">
        <Icon name="search" color="#6ee7b7" />
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search by name or species"
          placeholderTextColor="#9ca3af"
          className="ml-2 flex-1 py-3 text-base text-gray-900"
        />
      </View>
      {loading ? (
        <Loading />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(p) => p.id}
          renderItem={({ item }) => <PlantCard plant={item} onPress={open} />}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24 }}
          ListEmptyComponent={
            <EmptyState
              icon="local-florist"
              title={search ? "No matches" : "No plants yet"}
              message={search ? "Try a different search." : "Tap + to add your first plant."}
            />
          }
        />
      )}
    </Screen>
  )
}

export default PlantsScreen
