import React, { useContext, useState } from "react";
import {
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  View,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";

const MOCK_OTP = "1234";

const LoginScreen: React.FC = () => {
  const { login } = useContext(AuthContext);
  const { theme } = useContext(ThemeContext);

  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [mobileError, setMobileError] = useState("");
  const [otpError, setOtpError] = useState("");

  const isValidMobile = /^\d{10}$/.test(mobile);

  const sendOtp = () => {
    if (!isValidMobile) {
      setMobileError("Mobile number must be 10 digits");
      return;
    }
    setMobileError("");
    setOtpSent(true);
    Alert.alert("OTP Sent", "Your OTP is 1234 (mock)");
  };

  const handleLogin = () => {
    if (!otpSent) {
      setOtpError("Please request OTP first");
      return;
    }

    if (otp !== MOCK_OTP) {
      setOtpError("Invalid OTP");
      return;
    }

    setOtpError("");
    login();
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      {/* Curved Purple Wave */}
      <LinearGradient
        colors={theme.gradient}
        style={styles.topWave}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >

          {/* Card */}
          <View
            style={[
              styles.card,
              { backgroundColor: theme.cardBackground },
            ]}
          >
            <Text style={[styles.title, { color: theme.text }]}>
              Welcome
            </Text>

            <TextInput
              placeholder="Mobile Number"
              keyboardType="number-pad"
              maxLength={10}
              value={mobile}
              onChangeText={(text) => {
                setMobile(text);
                if (mobileError) setMobileError("");
              }}
              placeholderTextColor={theme.textSecondary}
              style={[
                styles.input,
                {
                  backgroundColor: theme.inputBackground,
                  color: theme.text,
                  borderColor: theme.textSecondary,
                },
              ]}
            />
            {mobileError && (
              <Text style={[styles.error, { color: theme.errorText }]}>
                {mobileError}
              </Text>
            )}

            <TouchableOpacity
              style={[
                styles.button,
                { backgroundColor: theme.buttonBackground },
              ]}
              onPress={sendOtp}
            >
              <Text style={[styles.btnText, { color: theme.buttonText }]}>
                Send OTP
              </Text>
            </TouchableOpacity>

            <TextInput
              placeholder="Enter OTP"
              keyboardType="number-pad"
              maxLength={4}
              editable={otpSent}
              value={otp}
              onChangeText={(text) => {
                setOtp(text);
                if (otpError) setOtpError("");
              }}
              placeholderTextColor={theme.textSecondary}
              style={[
                styles.input,
                {
                  backgroundColor: theme.inputBackground,
                  color: theme.text,
                  borderColor: theme.textSecondary,
                },
                !otpSent && { opacity: 0.5 },
              ]}
            />
            {otpError && (
              <Text style={[styles.error, { color: theme.errorText }]}>
                {otpError}
              </Text>
            )}

            <TouchableOpacity
              style={[
                styles.button,
                otp.length !== 4 && { opacity: 0.6 },
                { backgroundColor: theme.buttonBackground },
              ]}
              disabled={otp.length !== 4}
              onPress={handleLogin}
            >
              <Text style={[styles.btnText, { color: theme.buttonText }]}>
                Login
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  topWave: {
    position: "absolute",
    top: -140,
    left: -80,
    right: -80,
    height: 470,
    borderBottomLeftRadius: 420,
    borderBottomRightRadius: 420,
  },

  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },

  appTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 30,
  },
image: {
    width: 270,
    height: 420,
  },
  card: {
    width: "100%",
    borderRadius: 28,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 20,
  },

  input: {
    height: 48,
    borderRadius: 12,
    paddingHorizontal: 20,
    fontSize: 14,
    marginBottom: 12,
    borderWidth: 1,
  },

  button: {
    height: 50,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 5,
    marginBottom: 10,
  },

  btnText: {
    fontSize: 15,
    fontWeight: "600",
  },

  error: {
    fontSize: 12,
    marginBottom: 8,
  },
});
