import { Text, View, StyleSheet, Button } from 'react-native';
import NativeTurboModulesWorkshops, {
  CustomObject,
} from '../specs/NativeTurboModulesWorkshops';
import { useEffect, useState } from 'react';
import MutableNumber from './MutableNumber';
import MutableText from './MutableText';
import MutableArray from './MutableArray';
import MutableCustomObject from './MutableCustomObject';
import { useScreenOrientation } from '../hooks/useScreenOrientation';

const ExMultiply = () => {
  const [valueA, setValueA] = useState<number>(0);
  const [valueB, setValueB] = useState<number>(0);
  return (
    <View style={styles.container}>
      <Text style={styles.text}>multiply:</Text>
      <MutableNumber initialValue={valueA} onChange={setValueA} />
      <Text style={styles.text}> * </Text>
      <MutableNumber initialValue={valueB} onChange={setValueB} />
      <Text style={styles.text}>
        = {NativeTurboModulesWorkshops.multiply(valueA, valueB)}
      </Text>
    </View>
  );
};

const ExPassString = () => {
  const [passStringArg, setPassStringArg] = useState<string>('');

  return (
    <View style={styles.container}>
      <Text>passString:</Text>
      <MutableText initialValue={passStringArg} onChange={setPassStringArg} />
      <Text>{NativeTurboModulesWorkshops.passString(passStringArg)}</Text>
    </View>
  );
};

const ExPassArray = () => {
  const [passArrayArg, setPassArrayArg] = useState<number[]>([1, 2, 3]);
  return (
    <View style={styles.container}>
      <Text>passArray:</Text>
      <MutableArray initialValue={passArrayArg} onChange={setPassArrayArg} />
      <Text>
        [{NativeTurboModulesWorkshops.passArray(passArrayArg).join(', ')}]
      </Text>
    </View>
  );
};

const ExPassCustomObject = () => {
  const [passCustomObjectArg, setPassCustomObjectArg] = useState<CustomObject>({
    index: 0,
    data: 'CO',
  });

  return (
    <View style={styles.container}>
      <Text>passCustomObject</Text>
      <MutableCustomObject
        initialValue={passCustomObjectArg}
        onChange={setPassCustomObjectArg}
      />
      <Text>
        {JSON.stringify(
          NativeTurboModulesWorkshops.passCustomObject(passCustomObjectArg),
        ).replace(',', ',\n')}
      </Text>
    </View>
  );
};

// const ExGetPromise = () => {
//   //const useE
// };

const ExOrientation = () => {
  useEffect(() => {
    NativeTurboModulesWorkshops.startOrientationChangedSubscription();

    return () => {
      NativeTurboModulesWorkshops.stopOrientationChangedSubscription();
    };
  }, []);
  const orientation = useScreenOrientation();

  const [o, setO] = useState<string | null>(null);
  return (
    <View style={styles.container}>
      <Text>orientation: {orientation}</Text>
      <Button
        title="get orientation"
        onPress={() => setO(NativeTurboModulesWorkshops.getScreenOrientation())}
      />
      <Text>{o}</Text>
    </View>
  );
};

const ExPassHeavyCalculation = () => {
  const handleOnPress = () => {
    NativeTurboModulesWorkshops.passHeavyCalculation((s, n, o) => {
      console.log('string:', s);
      console.log('number:', n);
      console.log('object:', JSON.stringify(o).replace(',', ',\n'));
    });
    console.log('Button pressed');
  };
  return (
    <View>
      <Button title="Pass heavy calculation" onPress={handleOnPress} />
    </View>
  );
};

const ExDoHeavyCalculation = () => {
  const [result, setResult] = useState<CustomObject>({ index: 0, data: '' });
  const handleOnPress = () => {
    const res = NativeTurboModulesWorkshops.doHeavyCalculation(result, 's', 1);
    setResult(res);
    console.log('Button pressed');
  };
  return (
    <View style={styles.container}>
      <Button title="Do heavy calculation" onPress={handleOnPress} />
      <Text>{JSON.stringify(result).replace(',', ',\n')}</Text>
    </View>
  );
};

const TurboModulesWorkshop = () => {
  return (
    <View>
      <Text style={styles.text}>TurboModulesWorkshops</Text>
      <ExMultiply />
      <ExPassString />
      <ExPassArray />
      <ExPassCustomObject />
      <ExPassHeavyCalculation />
      <ExDoHeavyCalculation />
      <ExOrientation />
    </View>
  );
};

export default TurboModulesWorkshop;

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },

  text: {},
});
