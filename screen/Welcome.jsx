import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function WelcomeScreen({ navigation }) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#0d1117" }}>
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          paddingHorizontal: 24,
        }}
      >
        <Image
          source={require("../assets/avatar.png")}
          style={{
            width: 120,
            height: 120,
            borderRadius: 60,
            borderWidth: 2,
            borderColor: "#58a6ff",
            marginBottom: 24,
          }}
          resizeMode="cover"
        />
        <Text
          style={{
            color: "#fff",
            fontSize: 28,
            fontWeight: "bold",
            marginBottom: 12,
          }}
        >
          Welcome to Muvi App
        </Text>
        <Text style={{ color: "#9ba3af", fontSize: 15, textAlign: "center" }}>
          Enjoy smooth access to all your favorite features.  
          Login or create an account to get started.
        </Text>

        <TouchableOpacity
          style={{
            backgroundColor: "#58a6ff",
            paddingVertical: 16,
            borderRadius: 8,
            alignItems: "center",
            width: "100%",
            marginTop: 40,
          }}
          onPress={() => navigation.navigate("Login")}
        >
          <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 16 }}>
            Login
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            borderWidth: 1,
            borderColor: "#58a6ff",
            paddingVertical: 16,
            borderRadius: 8,
            alignItems: "center",
            width: "100%",
            marginTop: 16,
          }}
          onPress={() => navigation.navigate("SignUp")}
        >
          <Text style={{ color: "#58a6ff", fontWeight: "bold", fontSize: 16 }}>
            Create Account
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
