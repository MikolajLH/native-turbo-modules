import { useState } from 'react';
import { TextInput, View, StyleSheet } from 'react-native';

type MutableTextProps = {
  initialValue?: string;
  onChange?: (newValue: string) => void;
};

const MutableText = ({ initialValue = '', onChange }: MutableTextProps) => {
  const [value, setValue] = useState<string>(initialValue);
  const handleChange = (newValue: string) => {
    setValue(newValue);
    if (onChange) {
      onChange(newValue);
    }
  };
  return (
    <View>
      <TextInput
        onChangeText={handleChange}
        value={value}
        style={styles.input}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
});

export default MutableText;
