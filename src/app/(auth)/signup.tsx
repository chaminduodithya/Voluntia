import { useState } from "react";
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { router } from "expo-router";
import { colors } from "../../theme";

const ROLES = ["Volunteer", "Community Organizer"] as const;
type Role = (typeof ROLES)[number];

type FieldProps = {
    label: string;
    placeholder: string;
    value: string;
    onChangeText: (text: string) => void;
    keyboardType?: "default" | "email-address" | "phone-pad";
    select?: boolean;
};

function Field({ label, placeholder, value, onChangeText, keyboardType, select }: FieldProps) {
    return (
        <View>
            <Text style={styles.label}>{label}</Text>
            <View>
                <TextInput
                    style={styles.input}
                    placeholder={placeholder}
                    placeholderTextColor="#9CA3AF"
                    value={value}
                    onChangeText={onChangeText}
                    keyboardType={keyboardType ?? "default"}
                    autoCapitalize="none"
                    autoCorrect={false}
                />
                {select ? <Text style={styles.chevron}>⌄</Text> : null}
            </View>
        </View>
    );
}

export default function SignupScreen() {
    const [role, setRole] = useState<Role>("Volunteer");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [organizationName, setOrganizationName] = useState("");
    const [organizationType, setOrganizationType] = useState("");
    const [officialEmail, setOfficialEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [district, setDistrict] = useState("");

    const isVolunteer = role === "Volunteer";

    const createAccount = () => {
        const missing = isVolunteer
            ? !name.trim() || !email.trim() || !phone.trim() || !district.trim()
            : !organizationName.trim() ||
            !organizationType.trim() ||
            !phone.trim() ||
            !officialEmail.trim() ||
            !district.trim();

        if (missing) {
            Alert.alert("Missing details", "Please fill in every field.");
            return;
        }

        Alert.alert("Account created", "Welcome to Voluntia!", [
            //   { text: "Continue", onPress: () => router.replace("/home") },
        ]);
    };

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
            <Pressable style={styles.backButton} onPress={() => router.back()}>
                <Text style={styles.backText}>‹</Text>
            </Pressable>

            <Text style={styles.title}>
                {isVolunteer ? "Create Account" : "Create Organizer Account"}
            </Text>
            <Text style={styles.subtitle}>Join your neighborhood's circle of care.</Text>

            <View style={styles.roleRow}>
                {ROLES.map((item) => (
                    <Pressable
                        key={item}
                        style={[styles.roleButton, role === item && styles.roleButtonActive]}
                        onPress={() => setRole(item)}
                    >
                        <Text style={[styles.roleText, role === item && styles.roleTextActive]}>
                            {item}
                        </Text>
                    </Pressable>
                ))}
            </View>

            {isVolunteer ? (
                <>
                    <Field label="Full Name" placeholder="Maya Lin" value={name} onChangeText={setName} />
                    <Field
                        label="Email"
                        placeholder="maya.lin@example.org"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                    />
                </>
            ) : (
                <>
                    <Field
                        label="Organization Name"
                        placeholder="OceanCare Foundation"
                        value={organizationName}
                        onChangeText={setOrganizationName}
                    />
                    <Field
                        label="Organization Type"
                        placeholder="Select your type"
                        value={organizationType}
                        onChangeText={setOrganizationType}
                        select
                    />
                </>
            )}

            <Field
                label="Phone Number"
                placeholder="(555) 234-5678"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
            />

            {!isVolunteer ? (
                <Field
                    label="Official Email Address"
                    placeholder="sarah@oceancare.org"
                    value={officialEmail}
                    onChangeText={setOfficialEmail}
                    keyboardType="email-address"
                />
            ) : null}

            <Field
                label="District/City"
                placeholder="Select your neighborhood"
                value={district}
                onChangeText={setDistrict}
                select
            />

            {!isVolunteer ? (
                <>
                    <Text style={styles.label}>Verification Document</Text>
                    <Pressable
                        style={styles.uploadBox}
                        onPress={() =>
                            Alert.alert("Prototype", "Document upload is shown as a placeholder in this build.")
                        }
                    >
                        <Text style={styles.uploadIcon}>☁</Text>
                        <Text style={styles.uploadText}>Upload Registration / NIC Proof</Text>
                    </Pressable>
                </>
            ) : null}

            <Pressable style={styles.button} onPress={createAccount}>
                <Text style={styles.buttonText}>Create Account</Text>
            </Pressable>

            <View style={styles.footerRow}>
                <Text style={styles.footerText}>Already have an account? </Text>
                <Pressable onPress={() => router.back()}>
                    <Text style={styles.footerLink}>Log In</Text>
                </Pressable>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.bg
    },

    content: {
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
        marginBottom: 24 
    },

    roleRow: { 
        flexDirection: "row", 
        gap: 10, 
        marginBottom: 24 
    },

    roleButton: {
        flex: 1,
        minHeight: 48,
        borderRadius: 999,
        backgroundColor: colors.input,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 8,
    },

    roleButtonActive: { 
        backgroundColor: colors.tealDark 
    },

    roleText: { 
        fontSize: 14, 
        fontWeight: "700", 
        color: colors.ink, 
        textAlign: "center" 
    },

    roleTextActive: { 
        color: "#FFFFFF" 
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

    chevron: {
        position: "absolute",
        right: 20,
        top: 12,
        fontSize: 22,
        color: colors.muted,
    },

    uploadBox: {
        minHeight: 112,
        borderRadius: 24,
        backgroundColor: colors.input,
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
        marginBottom: 18,
    },

    uploadIcon: { 
        fontSize: 30, 
        color: colors.tealDark, 
        marginBottom: 8 
    },

    uploadText: { 
        fontSize: 15, 
        fontWeight: "700", 
        color: colors.ink, 
        textAlign: "center" 
    },

    button: {
        height: 56,
        borderRadius: 999,
        backgroundColor: colors.tealDark,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 6,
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