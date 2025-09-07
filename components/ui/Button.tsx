import React from 'react';
import { Pressable, Text, ViewStyle, StyleSheet } from 'react-native';

type Props = {
	label: string;
	onPress?: () => void;
	variant?: 'primary' | 'secondary' | 'outline';
	disabled?: boolean;
	style?: ViewStyle;
};

export function Button({ label, onPress, variant = 'primary', disabled, style }: Props) {
	const backgroundStyle =
		variant === 'primary'
			? styles.primary
			: variant === 'secondary'
			? styles.outline
			: styles.outline;
	const textStyle = variant === 'primary' ? styles.textLight : styles.textDark;
	return (
		<Pressable onPress={onPress} disabled={disabled} style={[styles.base, backgroundStyle, style]}>
			<Text style={[styles.label, textStyle]}>{label.toUpperCase()}</Text>
		</Pressable>
	);
}

const styles = StyleSheet.create({
	base: {
		borderRadius: 16,
		paddingHorizontal: 16,
		paddingVertical: 12,
		alignItems: 'center',
		justifyContent: 'center',
	},
	primary: { backgroundColor: '#4F46E5' },
	secondary: { backgroundColor: '#10B981' },
	outline: { borderWidth: 1, borderColor: '#e5e7eb' },
	label: { fontWeight: '700', letterSpacing: 0.5 },
	textLight: { color: '#ffffff' },
	textDark: { color: '#111827' },
});


