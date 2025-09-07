import React from 'react';
import { Image, Text, View, StyleSheet } from 'react-native';
import { QuantitySelector } from './ui/QuantitySelector';

type Props = {
	name: string;
	price: number;
	quantity: number;
	thumbnailUrl?: string;
	onQuantityChange: (q: number) => void;
};

export function ProductItem({ name, price, quantity, thumbnailUrl, onQuantityChange }: Props) {
	return (
		<View style={styles.row}> 
			<View style={styles.thumb}>
				{thumbnailUrl ? (
					<Image source={{ uri: thumbnailUrl }} style={styles.thumbImage} />
				) : null}
			</View>
			<View style={styles.flex1}>
				<Text style={styles.name}>{name}</Text>
				<Text style={styles.price}>${price.toFixed(2)}</Text>
			</View>
			<QuantitySelector value={quantity} onChange={onQuantityChange} />
		</View>
	);
}

const styles = StyleSheet.create({
	row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
	thumb: { width: 48, height: 48, backgroundColor: '#f3f4f6', borderRadius: 12, overflow: 'hidden', marginRight: 12 },
	thumbImage: { width: '100%', height: '100%' },
	flex1: { flex: 1 },
	name: { fontSize: 16, fontWeight: '600', color: '#111827' },
	price: { fontSize: 13, color: '#6b7280' },
});


