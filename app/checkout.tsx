import React, { useState } from 'react';
import { View, Text, Pressable, ActivityIndicator, Alert, StyleSheet } from 'react-native';
import { Card } from '@/components/ui/Card';
import { useCart } from '@/store/CartContext';
import { useAuth } from '@/store/AuthContext';
import { createOrderFromCart } from '@/services/orders';
import { useRouter } from 'expo-router';

export default function CheckoutScreen() {
	const { total, clear } = useCart();
	const { userId } = useAuth();
	const [loading, setLoading] = useState(false);
	const router = useRouter();

	return (
		<View style={styles.container}>
			<Text style={styles.heading}>Checkout</Text>
			<Card>
				<Text style={styles.baseText}>Payment Method</Text>
				<View style={{ marginTop: 8 }}>
					<Text style={[styles.baseText, { fontWeight: '600' }]}>Cash on Delivery</Text>
				</View>
			</Card>
			<Card style={{ marginTop: 12 }}>
				<Text style={styles.baseText}>Total Amount</Text>
				<Text style={styles.total}>${total.toFixed(2)}</Text>
			</Card>
			<Pressable
				onPress={async () => {
					if (!userId) {
						Alert.alert('Login required', 'Please sign in to place order.');
						return;
					}
					setLoading(true);
					try {
						await createOrderFromCart(userId, 0.07);
						await clear();
						Alert.alert('Success', 'Order placed!');
						router.replace('/(tabs)/orders');
					} catch (e: any) {
						Alert.alert('Error', e.message ?? 'Failed to checkout');
					} finally {
						setLoading(false);
					}
				}}
				style={styles.primaryBtn}
				disabled={loading}
			>
				{loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.primaryBtnText}>Confirm Payment</Text>}
			</Pressable>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, padding: 16 },
	heading: { fontSize: 18, fontWeight: '600' },
	baseText: { fontSize: 16 },
	total: { fontSize: 20, fontWeight: '700', marginTop: 4 },
	primaryBtn: { backgroundColor: '#4F46E5', borderRadius: 16, paddingVertical: 12, paddingHorizontal: 16, marginTop: 16 },
	primaryBtnText: { color: '#fff', textAlign: 'center', fontWeight: '600' },
});


