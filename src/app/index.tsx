// App.js

import React from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StatusBar,
} from "react-native";
import { Stack } from "expo-router";

import { Ionicons, FontAwesome } from "@expo/vector-icons";

export default function App() {
  return (
    <>

    <Stack.Screen
      options={{
        headerShown: false,
      }}
    />
      <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f7f7f7" />

      <View style={styles.screen}>

        {/* Top Bar */}
        <View style={styles.topRow}>
          <Text style={styles.time}>9:41</Text>

          <View style={styles.iconsRow}>
            <Ionicons name="cellular" size={14} color="#111" />
            <Ionicons name="wifi" size={14} color="#111" />
            <Ionicons name="battery-full" size={16} color="#111" />
          </View>
        </View>

        {/* Logo */}
        <View style={styles.logo}>
          <View style={[styles.dot, styles.topDot]} />
          <View style={[styles.dot, styles.leftDot]} />
          <View style={[styles.dot, styles.rightDot]} />
          <View style={[styles.dot, styles.bottomDot]} />
        </View>

        {/* Heading */}
        <Text style={styles.title}>Sign In</Text>

        <Text style={styles.subtitle}>
          Let’s experience the joy of telecare AI.
        </Text>

        {/* Email */}
        <Text style={styles.label}>Email Address</Text>

        <View style={[styles.inputBox, styles.activeInput]}>
          <Ionicons name="mail-outline" size={18} color="#666" />

          <TextInput
            placeholder="elementary221b@gmail.com"
            placeholderTextColor="#888"
            style={styles.input}
          />
        </View>

        {/* Password */}
        <Text style={styles.label}>Password</Text>

        <View style={styles.inputBox}>
          <Ionicons name="lock-closed-outline" size={18} color="#666" />

          <TextInput
            placeholder="Enter your password..."
            placeholderTextColor="#999"
            secureTextEntry
            style={styles.input}
          />

          <Ionicons name="eye-off-outline" size={18} color="#bbb" />
        </View>

        {/* Button */}
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Sign In →</Text>
        </TouchableOpacity>

        {/* Social Buttons */}
        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialBtn}>
            <FontAwesome name="facebook" size={18} color="#222" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.socialBtn}>
            <FontAwesome name="google" size={18} color="#222" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.socialBtn}>
            <FontAwesome name="instagram" size={18} color="#222" />
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <Text style={styles.bottomText}>
          Don’t have an account?{" "}
          <Text style={styles.greenText}>Sign Up.</Text>
        </Text>

        <Text style={styles.forgotText}>
          Forgot your password?
        </Text>

        {/* Bottom Home Indicator */}
        <View style={styles.bottomBar} />
      </View>
    </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f7f7",
  },

  screen: {
    flex: 1,
    backgroundColor: "#f7f7f7",
    paddingHorizontal: 22,
    paddingTop: 10,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 55,
  },

  time: {
    fontSize: 12,
    fontWeight: "600",
    color: "#111",
  },

  iconsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  /* LOGO */
  logo: {
    width: 80,
    height: 80,
    alignSelf: "center",
    marginBottom: 20,
    position: "relative",
  },

  dot: {
    backgroundColor: "#84d313",
    borderRadius: 5,
    position: "absolute",
  },

  topDot: {
    top: 8,
    left: 32,
    width: 16,
    height: 24,
  },

  leftDot: {
    top: 32,
    left: 8,
    width: 24,
    height: 16,
  },

  rightDot: {
    top: 32,
    right: 8,
    width: 24,
    height: 16,
  },

  bottomDot: {
    bottom: 8,
    left: 32,
    width: 16,
    height: 24,
  },

  title: {
    fontSize: 34,
    fontWeight: "700",
    textAlign: "center",
    color: "#222",
    marginBottom: 8,
  },

  subtitle: {
    textAlign: "center",
    color: "#494646",
    fontSize: 16,
    marginTop: 8,
    marginBottom: 40,
  },

  label: {
    fontSize: 11,
    color: "#333",
    marginBottom: 8,
    fontWeight: "600",
  },

  inputBox: {
    height: 54,
    backgroundColor: "#fff",
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 18,
    borderWidth: 2,
    borderColor: "transparent",
  },

  activeInput: {
    borderColor: "#b9e86b",
  },

  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 13,
    color: "#222",
  },

  button: {
    height: 54,
    backgroundColor: "#84d313",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 20,
  },

  buttonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
  },

  socialRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 32,
    marginBottom: 42,
  },

  socialBtn: {
    width: 62,
    height: 62,
    backgroundColor: "#fff",
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 8,
    borderWidth : 1,
    borderColor: "#aca5a5",
  },

  bottomText: {
    textAlign: "center",
    color: "#000000",
    fontSize: 14,
  },

  greenText: {
    color: "#84d313",
    fontWeight: "700",
  },

  forgotText: {
    textAlign: "center",
    color: "#84d313",
    fontSize: 14,
    marginTop: 8,
  },

  bottomBar: {
    width: 120,
    height: 5,
    backgroundColor: "#111",
    borderRadius: 10,
    alignSelf: "center",
    position: "absolute",
    bottom: 10,
  },
});