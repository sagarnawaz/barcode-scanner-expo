import React from 'react';
import { View, ViewProps, StyleSheet } from 'react-native';

export function Card({ children, style, ...props }: ViewProps) {
	return (
		<View {...props} style={[styles.card, style]}>
			{children}
		</View>
	);
}

const styles = StyleSheet.create({
	card: {
		backgroundColor: '#ffffff',
		borderRadius: 16,
		shadowColor: '#000',
		shadowOpacity: 0.08,
		shadowRadius: 6,
		shadowOffset: { width: 0, height: 3 },
		elevation: 2,
		padding: 16,
	},
});


