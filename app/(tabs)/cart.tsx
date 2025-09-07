import React from 'react';
import { View, Text, FlatList, Pressable, TextInput, StyleSheet } from 'react-native';
import { useCart } from '@/store/CartContext';
import { Link } from 'expo-router';
import { Card } from '@/components/ui/Card';

export default function CartScreen() {
	const { cart, subtotal, tax, total, updateItem, removeItem } = useCart();

	return (
		<View style={styles.container}>
			<FlatList
				data={cart}
				keyExtractor={(item) => item.id}
				ListEmptyComponent={<Text>Your cart is empty</Text>}
				renderItem={({ item }) => (
					<View style={{ paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee' }}>
						<Text style={{ fontSize: 16, fontWeight: '500' }}>{item.product?.name ?? 'Product'}</Text>
						<Text style={{ marginTop: 4 }}>${(item.product?.price ?? 0).toFixed(2)}</Text>
						<View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
							<Text style={{ marginRight: 8 }}>Qty</Text>
							<TextInput
								defaultValue={String(item.quantity)}
								keyboardType="numeric"
								onEndEditing={(e) => {
									const q = parseInt(e.nativeEvent.text || '1', 10) || 1;
									updateItem(item.id, q);
								}}
								style={{ borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 8, minWidth: 80 }}
							/>
							<Pressable onPress={() => removeItem(item.id)} style={{ marginLeft: 12 }}>
								<Text style={{ color: 'red' }}>Remove</Text>
							</Pressable>
						</View>
					</View>
				)}
			/>
			<View style={styles.stickyBar}>
				<Card>
					<Text style={styles.baseText}>Subtotal: ${subtotal.toFixed(2)}</Text>
					<Text style={styles.baseText}>Tax: ${tax.toFixed(2)}</Text>
					<Text style={styles.totalText}>Total: ${total.toFixed(2)}</Text>
					{cart.length > 0 && (
						<Link href="/checkout" asChild>
							<Pressable style={styles.primaryBtn}>
								<Text style={styles.primaryBtnText}>Proceed to Checkout</Text>
							</Pressable>
						</Link>
					)}
				</Card>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, padding: 16 },
	stickyBar: { position: 'absolute', left: 0, right: 0, bottom: 0, padding: 16, backgroundColor: '#fff' },
	primaryBtn: { backgroundColor: '#4F46E5', borderRadius: 16, paddingVertical: 12, paddingHorizontal: 16, marginTop: 12 },
	primaryBtnText: { color: '#fff', textAlign: 'center', fontWeight: '600' },
	baseText: { fontSize: 16 },
	totalText: { fontSize: 18, fontWeight: '600' },
});


