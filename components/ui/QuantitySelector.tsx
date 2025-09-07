import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

type Props = {
	value: number;
	onChange: (next: number) => void;
	min?: number;
	max?: number;
};

export function QuantitySelector({ value, onChange, min = 1, max = 999 }: Props) {
	return (
		<View style={styles.row}>
			<Pressable style={styles.circle} onPress={() => onChange(Math.max(min, value - 1))}>
				<Text style={styles.symbol}>-</Text>
			</Pressable>
			<Text style={styles.value}>{value}</Text>
			<Pressable style={styles.circle} onPress={() => onChange(Math.min(max, value + 1))}>
				<Text style={styles.symbol}>+</Text>
			</Pressable>
		</View>
	);
}

const styles = StyleSheet.create({
	row: { flexDirection: 'row', alignItems: 'center' },
	circle: {
		width: 40,
		height: 40,
		borderRadius: 20,
		backgroundColor: '#f3f4f6',
		alignItems: 'center',
		justifyContent: 'center',
	},
	symbol: { fontSize: 18 },
	value: { marginHorizontal: 12, fontSize: 16, fontWeight: '500' },
});


