import { Text, View } from 'react-native';
import NativeTurboModulesWorkshops from '../specs/NativeTurboModulesWorkshops';

const TurboModulesWorkshop = () => {
  return (
    <View>
      <Text>TurboModulesWorkshops</Text>
      <Text>multiply: {NativeTurboModulesWorkshops.multiply(11, 3)}</Text>
    </View>
  );
};

export default TurboModulesWorkshop;
