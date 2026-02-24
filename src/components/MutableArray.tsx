import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import MutableNumber from './MutableNumber';

type MutableArrayProps = {
  initialValue: number[];
  onChange?: (newValue: number[]) => void;
};

const MutableArray = ({ initialValue, onChange }: MutableArrayProps) => {
  const [value, setValue] = useState<number[]>(initialValue);
  const changeAtIndex = (index: number, newElementValue: number) => {
    const newValue = [...value];
    newValue[index] = newElementValue;
    setValue(newValue);
    if (onChange) {
      onChange(newValue);
    }
  };

  return (
    <View style={styles.container}>
      {value.map((v, i) => (
        <MutableNumber
          key={i}
          initialValue={v}
          onChange={e => changeAtIndex(i, e)}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default MutableArray;
