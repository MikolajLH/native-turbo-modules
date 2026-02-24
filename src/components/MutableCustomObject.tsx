import { View } from 'react-native';
import { CustomObject } from '../specs/NativeTurboModulesWorkshops';
import { useEffect, useState } from 'react';
import MutableNumber from './MutableNumber';
import MutableText from './MutableText';

type MutableArrayProps = {
  initialValue: CustomObject;
  onChange?: (newValue: CustomObject) => void;
};

const MutableCustomObject = ({ initialValue, onChange }: MutableArrayProps) => {
  const [indexValue, setIndexValue] = useState<number>(initialValue.index);
  const [dataValue, setdataValue] = useState<string>(initialValue.data);

  useEffect(() => {
    if (onChange) {
      onChange({ index: indexValue, data: dataValue });
    }
  }, [indexValue, dataValue, onChange]);

  return (
    <View>
      <MutableNumber initialValue={indexValue} onChange={setIndexValue} />
      <MutableText initialValue={dataValue} onChange={setdataValue} />
    </View>
  );
};

export default MutableCustomObject;
