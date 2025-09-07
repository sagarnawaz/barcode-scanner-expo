import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Card } from '@/components/ui/Card';
import { useAuth } from '@/store/AuthContext';
import { listOrders, Order } from '@/services/orders';

export default function OrdersScreen() {
	const { userId } = useAuth();
	const [orders, setOrders] = useState<Order[]>([]);

	useEffect(() => {
		let mounted = true;
		(async () => {
			if (!userId) return;
			const data = await listOrders(userId);
			if (mounted) setOrders(data);
		})();
		return () => {
			mounted = false;
		};
	}, [userId]);

	return (
		<View style={styles.container}>
			<FlatList
				data={orders}
				keyExtractor={(o) => o.id}
				ListEmptyComponent={<Text>No orders yet</Text>}
				renderItem={({ item }) => (
					<Card style={{ marginBottom: 12 }}>
						<View style={styles.rowBetween}>
							<Text style={styles.orderTitle}>Order #{item.id.slice(0, 8)}</Text>
							<Text style={[styles.badge, (item.status === 'cod' || item.status === 'pending') ? styles.badgeWarn : styles.badgeOk]}>{item.status}</Text>
						</View>
						<Text style={{ marginTop: 8 }}>Total: ${item.total_amount.toFixed(2)}</Text>
						{item.items && item.items.length > 0 && (
							<View style={{ marginTop: 8 }}>
								{item.items.map((it) => (
									<Text key={it.id} style={styles.itemLine}>
										{it.product?.name ?? 'Item'} x {it.quantity}
									</Text>
								))}
							</View>
						)}
					</Card>
				)}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, padding: 16 },
	rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
	orderTitle: { fontWeight: '600' },
	badge: { color: '#fff', fontSize: 12, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999 },
	badgeWarn: { backgroundColor: '#eab308' },
	badgeOk: { backgroundColor: '#16a34a' },
	itemLine: { fontSize: 13, color: '#6b7280' },
});


