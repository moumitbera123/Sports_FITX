import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, NAVIGATION } from '../../constants/navigation';
import { STRINGS } from '../../constants/strings';
import { colors, spacing } from '../../theme';
import { TextInput, Button, ScreenHeader } from '../../components/Common';
import { useAuthStore } from '../../store';

type PhoneSignupScreenProps = NativeStackScreenProps<RootStackParamList, 'PhoneSignup'>;

const PhoneSignupScreen: React.FC<PhoneSignupScreenProps> = ({ navigation }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState<string | undefined>();
  const { signupWithPhone } = useAuthStore();

  const handleNext = async () => {
    setError(undefined);

    try {
      // Call signup API
      const { sessionId } = await signupWithPhone(phoneNumber);

      // Navigate to OTP screen
      navigation.navigate('OTPVerification', {
        phoneNumber,
        sessionId,
      });
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <ScreenHeader
            title={STRINGS.enterPhoneNumber}
            subtitle="You'll receive an OTP code for verification"
          />

          <View style={styles.formContainer}>
            <TextInput
              label={STRINGS.phoneNumber}
              placeholder={STRINGS.phoneHint}
              keyboardType="phone-pad"
              value={phoneNumber}
              onChangeText={text => {
                setPhoneNumber(text);
                setError(undefined);
              }}
              error={error}
              editable={true}
            />
          </View>

          <Button
            label={STRINGS.next}
            onPress={handleNext}
            disabled={false}
            fullWidth
            style={styles.button}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
    justifyContent: 'center',
  },
  formContainer: {
    marginVertical: spacing.xl,
  },
  button: {
    marginTop: spacing.xl,
  },
});

export default PhoneSignupScreen;
