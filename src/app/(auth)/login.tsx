import { useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { router } from "expo-router";
import { colors } from "../../theme";

export default function LoginScreen() {
    const [emailOrPhone, setEmailOrPhone] = useState("");
    const [password, setPassword] = useState("");

    const logIn = () => {
        if (!emailOrPhone.trim() || !password) {
            Alert.alert("Missing details", "Enter your email or phone and password.");
            return;
        }
        // router.replace("/home");
    };

    return (
        <KeyboardAvoidingView
            style={styles.screen}
        >
            <View style={styles.content}>
                <Pressable
                    style={styles.backButton}
                    onPress={() => router.canGoBack() && router.back()}
                >
                    <Text style={styles.backText}>‹</Text>
                </Pressable>

                <Text style={styles.title}>Welcome Back</Text>
                <Text style={styles.subtitle}>
                    Sign in to continue your impact journey with your community.
                </Text>

                <Text style={styles.label}>Email or Phone</Text>
                <TextInput
                    style={styles.input}
                    placeholder="alex@Voluntia.org or (555) 012-3456"
                    placeholderTextColor="#9CA3AF"
                    value={emailOrPhone}
                    onChangeText={setEmailOrPhone}
                    autoCapitalize="none"
                    autoCorrect={false}
                />

                <Text style={styles.label}>Password</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter Password"
                    placeholderTextColor="#9CA3AF"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />

                <View style={styles.spacer} />

                <Pressable style={styles.button} onPress={logIn}>
                    <Text style={styles.buttonText}>Log In</Text>
                </Pressable>

                <View style={styles.footerRow}>
                    <Text style={styles.footerText}>Don't have an account? </Text>
                    <Pressable onPress={() => router.push("/signup")}>
                        <Text style={styles.footerLink}>Sign Up</Text>
                    </Pressable>
                </View>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.bg
    },

    content: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 56,
        paddingBottom: 32
    },

    backButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: colors.input,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 28,
    },

    backText: {
        fontSize: 30,
        lineHeight: 32,
        color: colors.ink
    },

    title: {
        fontSize: 32,
        fontWeight: "800",
        color: colors.ink
    },

    subtitle: {
        fontSize: 16,
        lineHeight: 23,
        color: colors.muted,
        marginTop: 8,
        marginBottom: 28
    },

    label: {
        fontSize: 14,
        fontWeight: "700",
        color: colors.ink,
        marginBottom: 8
    },

    input: {
        height: 56,
        borderRadius: 999,
        backgroundColor: colors.input,
        paddingHorizontal: 20,
        fontSize: 16,
        color: colors.ink,
        marginBottom: 18,
    },

    spacer: { flex: 1 },

    button: {
        height: 56,
        borderRadius: 999,
        backgroundColor: colors.tealDark,
        alignItems: "center",
        justifyContent: "center",
    },

    buttonText: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "700"
    },

    footerRow: {
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 18
    },

    footerText: {
        fontSize: 14,
        color: colors.muted
    },

    footerLink: {
        fontSize: 14,
        fontWeight: "800",
        color: colors.tealDark
    },
});