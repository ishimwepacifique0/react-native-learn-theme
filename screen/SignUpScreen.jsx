import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ActivityIndicator, TextInput } from "react-native-paper";
import { signUp } from "../services/signupService";

export function SignUpScreen({ navigation }) {
    const [email, setEmail] = React.useState('')
    const [password, setPassword] = React.useState('')
    const [showPassword, setShowPassword] = React.useState(false)
    const [isLoading, setIsLoading] = React.useState(false)

    const handleSignUp = async  () => {
        setIsLoading(true)
       const response = await signUp(email,password)
         setIsLoading(false)
       console.log(response)
    }
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "#0d1117" }}>
            <View
                style={{
                    flex: 1,
                    justifyContent: "center",
                    paddingHorizontal: 24,
                }}
            >
                <Text
                    style={{
                        color: "#fff",
                        fontSize: 28,
                        fontWeight: "bold",
                        marginBottom: 24,
                        textAlign: "center",
                    }}
                >
                    Create Account
                </Text>

                {/* Full Name */}
                <TextInput
                    mode="outlined"
                    label="Full Name"
                    left={<TextInput.Icon icon="account" />}
                    style={{ marginBottom: 16, backgroundColor: "#161b22" }}
                    textColor="#fff"
                    theme={{
                        colors: {
                            primary: "#58a6ff",
                            placeholder: "#9ba3af",
                        },
                    }}
                />

                {/* Email */}
                <TextInput
                    mode="outlined"
                    label="Email"
                    onChangeText={(text) => setEmail(text)}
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

                {/* Password */}
                <TextInput
                    mode="outlined"
                    label="Password"
                    onChangeText={(text) => setPassword(text)}
                    secureTextEntry={ showPassword? true: false}
                    left={<TextInput.Icon icon="lock" />}
                    right={<TextInput.Icon icon="eye" onPress={()=>{setShowPassword(prev=>!prev)}} />}
                    style={{ marginBottom: 24, backgroundColor: "#161b22" }}
                    textColor="#fff"
                    theme={{
                        colors: {
                            primary: "#58a6ff",
                            placeholder: "#9ba3af",
                        },
                    }}
                />

                {/* Sign Up Button */}
                <TouchableOpacity
                    style={{
                        backgroundColor: "#58a6ff",
                        paddingVertical: 16,
                        borderRadius: 8,
                        alignItems: "center",
                        marginBottom: 16,
                    }} 
                    onPress={handleSignUp}
                >
                    { isLoading ? (
                       <ActivityIndicator  animating={isLoading}  />
                    ) : (
                    <Text
                        style={{
                            color: "#fff",
                            fontWeight: "bold",
                            fontSize: 16,
                        }}
                    >
                        Sign Up
                    </Text>
                    )}
                </TouchableOpacity>

                {/* Go to Login */}
                <TouchableOpacity
                    onPress={() => navigation.navigate("Login")}
                    style={{ alignItems: "center" }}
                >
                    <Text style={{ color: "#9ba3af" }}>
                        Already have an account?{" "}
                        <Text style={{ color: "#58a6ff", fontWeight: "bold" }}>Login</Text>
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
