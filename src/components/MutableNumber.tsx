import { useState } from 'react';
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';

type MutableNumberProps = {
  initialValue?: number;
  onChange?: (newValue: number) => void;
};

const MutableNumber = ({ initialValue = 0, onChange }: MutableNumberProps) => {
  const [value, setValue] = useState<number>(initialValue);
  const incrementValue = () => {
    const newValue = value + 1;
    setValue(newValue);
    if (onChange) {
      onChange(newValue);
    }
  };
  const decrementValue = () => {
    const newValue = value - 1;
    setValue(newValue);
    if (onChange) {
      onChange(newValue);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={decrementValue} style={styles.button}>
        <Text style={styles.text}> - </Text>
      </TouchableOpacity>
      <Text style={styles.value}>{value}</Text>
      <TouchableOpacity onPress={incrementValue} style={styles.button}>
        <Text style={styles.text}> + </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 2,
    borderColor: 'black',
    borderWidth: 1,
    borderRadius: 5,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  value: {
    margin: 2,
    padding: 2,
    borderRadius: 5,
  },
  button: {
    backgroundColor: 'gray',
    borderRadius: 20,
    padding: 5,
    alignItems: 'center',
  },
  text: {},
});

export default MutableNumber;
