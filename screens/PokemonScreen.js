import { View, Text, Image, TouchableOpacity } from "react-native";


export default function PokemonScreen({ route, navigation }) {
const { data } = route.params;


return (
<View className="flex-1 items-center justify-center p-4 bg-white">
<Text className="text-3xl font-bold mb-4 capitalize">{data.name}</Text>
<Image
source={{ uri: data.sprites.other["official-artwork"].front_default }}
className="w-56 h-56"
resizeMode="contain"
/>
<Text className="text-xl font-medium mt-4">Tipos:</Text>
<View className="flex-row gap-3 mt-2">
{data.types.map((t) => (
<Text key={t.type.name} className="px-3 py-1 bg-gray-200 rounded-full capitalize">
{t.type.name}
</Text>
))}
</View>
<TouchableOpacity onPress={() => navigation.goBack()} className="mt-6 bg-red-500 px-5 py-3 rounded-xl">
<Text className="text-white text-lg font-semibold">Voltar</Text>
</TouchableOpacity>
</View>
);
}