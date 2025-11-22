import { Text, TouchableOpacity } from 'react-native';
export default function Button({ title, onPress }) {
 return (
 <TouchableOpacity
 className="bg-blue-500 px-6 py-3 rounded-lg active:bg-blue-600"
 onPress={onPress}
 >
 <Text className="text-white font-bold text-center text-lg">
 {title}
 </Text>
 </TouchableOpacity>
 );
}