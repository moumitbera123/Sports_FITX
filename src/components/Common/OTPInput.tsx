import React, { useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  TextInput as RNTextInput,
  Dimensions,
} from 'react-native';
import { colors, spacing } from '../../theme';

interface OTPInputProps {
  length?: number;
  onComplete: (otp: string) => void;
  onChangeText?: (otp: string) => void;
}

const OTPInput: React.FC<OTPInputProps> = ({ length = 6, onComplete, onChangeText }) => {
  const [otp, setOtp] = useState<string[]>(Array(length).fill(''));
  const inputRefs = useRef<(RNTextInput | null)[]>([]);

  const handleChangeText = (text: string, index: number) => {
    const newOtp = [...otp];

    if (text.length > 1) {
      // Handle paste
      const pastedText = text.slice(0, length - index);
      for (let i = 0; i < pastedText.length; i++) {
        if (index + i < length) {
          newOtp[index + i] = pastedText[i];
        }
      }
      setOtp(newOtp);
      const otpString = newOtp.join('');
      onChangeText?.(otpString);
      if (newOtp.every(val => val !== '')) {
        onComplete(otpString);
      }
      inputRefs.current[length - 1]?.focus();
    } else {
      newOtp[index] = text;
      setOtp(newOtp);
      onChangeText?.(newOtp.join(''));

      if (text !== '' && index < length - 1) {
        inputRefs.current[index + 1]?.focus();
      }

      if (newOtp.every(val => val !== '')) {
        onComplete(newOtp.join(''));
      }
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && otp[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <View style={styles.container}>
      {otp.map((value, index) => (
        <RNTextInput
          key={index}
          ref={ref => {
            if (ref) {
              inputRefs.current[index] = ref;
            }
          }}
          style={styles.input}
          maxLength={1}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          value={value}
          onChangeText={text => handleChangeText(text, index)}
          onKeyPress={e => handleKeyPress(e, index)}
          placeholderTextColor={colors.placeholder}
        />
      ))}
    </View>
  );
};

const inputSize = (Dimensions.get('window').width - spacing.lg * 2 - spacing.md * 5) / 6;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginVertical: spacing.lg,
  },
  input: {
    width: inputSize,
    height: inputSize,
    borderWidth: 1.5,
    borderColor: colors.gray[300],
    borderRadius: 8,
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    color: colors.gray[900],
    backgroundColor: colors.white,
  },
});

export default OTPInput;
