import { View } from 'react-native';

import BotaoEnviar from '../components/BotaoEnviar';
import CampoTexto from '../components/CampoTexto';
import ChaveSeletora from '../components/ChaveSeletora';

export default function Index() {
  return (
    <View>
      <CampoTexto placeholder="Digite aqui" />
      <BotaoEnviar label="Enviar" />
      <ChaveSeletora valor={true} />
    </View>
  );
}