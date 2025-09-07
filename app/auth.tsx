import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, Alert, StyleSheet } from 'react-native';
import { signInWithEmail, signUpWithEmail } from '@/services/auth';
import { Colors, Typography, Spacing, Radius } from '@/styles/theme';
import { globalStyles } from '@/styles/globalStyles';
import { useRouter } from 'expo-router';

export default function AuthScreen() {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const router = useRouter();

	return (
		<View style={globalStyles.container}>
			<Text style={[Typography.heading, { marginBottom: Spacing.sm }]}>Sign in / Sign up</Text>
			<TextInput placeholder="Email" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} style={[styles.input, { marginBottom: Spacing.sm }]} />
			<TextInput placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} style={styles.input} />
			<View style={{ flexDirection: 'row', marginTop: 12 }}>
				<Pressable
					onPress={async () => {
						try {
							await signInWithEmail(email, password);
							router.back();
						} catch (e: any) {
							Alert.alert('Error', e.message ?? 'Sign in failed');
						}
					}}
					style={globalStyles.buttonPrimary}
				>
					<Text style={{ color: 'white', fontWeight: '700', letterSpacing: 0.5 }}>SIGN IN</Text>
				</Pressable>
				<Pressable
					onPress={async () => {
						try {
							await signUpWithEmail(email, password);
							Alert.alert('Check email', 'Confirm your email if required.');
						} catch (e: any) {
							Alert.alert('Error', e.message ?? 'Sign up failed');
						}
					}}
					style={globalStyles.buttonSecondary}
				>
					<Text style={{ fontWeight: '700', letterSpacing: 0.5 }}>SIGN UP</Text>
				</Pressable>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	input: { borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.md, paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm + 4 },
	secondaryBtn: { paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm + 4, marginLeft: Spacing.sm },
});


