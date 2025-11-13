import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, NAVIGATION } from '../../constants/navigation';
import { STRINGS } from '../../constants/strings';
import * as AppConstants from '../../constants/app';
import { colors, spacing, typography } from '../../theme';
import { OTPInput, Button, ScreenHeader } from '../../components/Common';
import { useAuthStore } from '../../store';

type OTPVerificationScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'OTPVerification'
>;

const OTPVerificationScreen: React.FC<OTPVerificationScreenProps> = ({
  route,
  navigation,
}) => {
  const { phoneNumber, sessionId } = route.params;
  const [otp, setOtp] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [resendTimer, setResendTimer] = useState(AppConstants.OTP_RESEND_TIMEOUT);
  const [canResend, setCanResend] = useState(false);
  const { verifyOTP } = useAuthStore();

  // Timer for resend OTP
  useEffect(() => {
    if (resendTimer <= 0) {
      setCanResend(true);
      return;
    }

    const timer = setTimeout(() => {
      setResendTimer((prev: number) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [resendTimer]);

  const handleVerify = async () => {
    setError(undefined);

    try {
      // Call verify API
      await verifyOTP(sessionId, otp);

      // Navigate to Main app
      navigation.replace('Main');
    } catch (err: any) {
      setError(err.message || STRINGS.error);
    }
  };

  const handleResend = async () => {
    if (!canResend) return;

    try {
      setError(undefined);
      // Call resend OTP API
      await new Promise(resolve => setTimeout(resolve, 1500));
      setResendTimer(AppConstants.OTP_RESEND_TIMEOUT);
      setCanResend(false);
      setOtp('');
    } catch (err: any) {
      setError(err.message || STRINGS.error);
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
            title={STRINGS.otpTitle}
            subtitle={`${STRINGS.otpSubtitle} ${phoneNumber}`}
          />

          <View style={styles.otpContainer}>
            <OTPInput
              length={AppConstants.OTP_LENGTH}
              onChangeText={setOtp}
              onComplete={setOtp}
            />
            {error && <Text style={styles.errorText}>{error}</Text>}
          </View>

          <Button
            label={STRINGS.verify}
            onPress={handleVerify}
            disabled={false}
            fullWidth
            style={styles.button}
          />

          <View style={styles.resendContainer}>
            <Button
              label={canResend ? STRINGS.otpResend : `${STRINGS.otpResendIn} ${resendTimer}s`}
              variant="outlined"
              onPress={handleResend}
              disabled={!canResend}
              fullWidth
              style={styles.resendButton}
            />
          </View>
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
  otpContainer: {
    marginVertical: spacing.xl,
    alignItems: 'center',
  },
  errorText: {
    color: colors.error,
    fontSize: typography.fontSize.body,
    marginTop: spacing.md,
    textAlign: 'center',
    fontWeight: '500',
  },
  button: {
    marginTop: spacing.xl,
  },
  resendContainer: {
    marginTop: spacing.xl,
  },
  resendButton: {
    marginTop: spacing.md,
  },
});

export default OTPVerificationScreen;
