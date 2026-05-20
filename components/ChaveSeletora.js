import { Switch } from 'react-native';

export default function ChaveSeletora(props) {
  return (
    <Switch
      value={props.valor}
    />
  );
}