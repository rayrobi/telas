import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import axios from "axios";


export default function HomeScreen({ navigation }) {
const [pokemon, setPokemon] = useState("");
const [error, setError] = useState(null);


const buscarPokemon = async () => {
try {
setError(null);
const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${pokemon.toLowerCase()}`);
navigation.navigate("Pokemon", { data: response.data });
} catch (err) {
setError("Pokémon não encontrado!");
}
};

return (
<View className="flex-1 items-center justify-center p-4 bg-white">
<Text className="text-2xl font-bold mb-4">Buscar Pokémon</Text>
<TextInput
placeholder="ID ou nome"
value={pokemon}
onChangeText={setPokemon}
className="w-full border p-3 rounded-xl mb-4 bg-gray-100"
/>
{error && <Text className="text-red-500 mb-2">{error}</Text>}
<TouchableOpacity onPress={buscarPokemon} className="bg-blue-500 px-5 py-3 rounded-xl">
<Text className="text-white text-lg font-semibold">Ir</Text>
</TouchableOpacity>
</View>
);
}