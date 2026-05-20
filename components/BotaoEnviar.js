import { Text, TouchableOpacity } from 'react-native';

export default function BotaoEnviar(props) {
  return (
    <TouchableOpacity>
      <Text>{props.label}</Text>
    </TouchableOpacity>
  );
}