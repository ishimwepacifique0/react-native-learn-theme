import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { TextInput } from "react-native-paper";

export function LoginScreen({navigation}) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#0d1117" }}>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          paddingHorizontal: 24,
          backgroundColor: "#0d1117",
        }}
      >
        {/* Logo / Avatar */}
        <View style={{ alignItems: "center", marginBottom: 40 }}>
          <Image
            source={require("../assets/avatar.png")}
            style={{
              width: 150,
              height: 150,
              borderRadius: 50,
            }}
            resizeMode=""
          />
          <Text
            style={{
              color: "#fff",
              fontSize: 24,
              fontWeight: "bold",
              marginTop: 16,
            }}
          >
            Welcome Back
          </Text>
          <Text style={{ color: "#9ba3af", fontSize: 14 }}>
            Please login to continue
          </Text>
        </View>

        {/* Email Input */}
        <TextInput
          mode="outlined"
          label="Email"
          placeholder="Enter your email"
          left={<TextInput.Icon icon="email" />}
          style={{ marginBottom: 16, backgroundColor: "#161b22" }}
          textColor="#fff"
          theme={{
            colors: {
              primary: "#58a6ff",
              placeholder: "#9ba3af",
            },
          }}
        />

        {/* Password Input */}
        <TextInput
          mode="outlined"
          label="Password"
          secureTextEntry
          right={<TextInput.Icon icon="eye" />}
          left={<TextInput.Icon icon="lock" />}
          style={{ marginBottom: 24, backgroundColor: "#161b22" }}
          textColor="#fff"
          theme={{
            colors: {
              primary: "#58a6ff",
              placeholder: "#9ba3af",
            },
          }}
        />

        {/* Login Button */}
        <TouchableOpacity
        onPress={() => navigation.navigate("Welcome")}
          style={{
            backgroundColor: "#58a6ff",
            paddingVertical: 16,
            borderRadius: 8,
            alignItems: "center",
            shadowColor: "#58a6ff",
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 3,
          }}
        >
          <Text
            style={{
              color: "#fff",
              fontWeight: "bold",
              fontSize: 16,
            }}
          >
            Login
          </Text>
        </TouchableOpacity>

        {/* Footer */}
        <View
          style={{
            alignItems: "center",
            marginTop: 24,
          }}
        >
          <Text style={{ color: "#9ba3af" }}>
            Don’t have an account?{" "}
            <TouchableOpacity onPress={() => navigation.navigate("SignUp")}>
            <Text style={{ color: "#58a6ff", fontWeight: "bold" }}>
              Sign Up
            </Text>
            </TouchableOpacity>
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
