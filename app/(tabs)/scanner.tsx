import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View, Text, Modal, Pressable, TextInput, ActivityIndicator, Animated, Easing, StyleSheet } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Colors } from '@/styles/theme';
import { getProductByBarcode } from '@/services/products';
import { useCart } from '@/store/CartContext';

export default function ScannerScreen() {
	const [permission, requestPermission] = useCameraPermissions();
	const [isFetching, setIsFetching] = useState(false);
	const [modalVisible, setModalVisible] = useState(false);
	const [product, setProduct] = useState<{ id: string; name: string; price: number } | null>(null);
	const [quantity, setQuantity] = useState('1');
	const processingRef = useRef(false);
	const { addToCart } = useCart();

	// Always create animation refs/effects before any conditional returns to keep hook order stable
	const anim = useRef(new Animated.Value(0)).current;
	useEffect(() => {
		Animated.loop(
			Animated.sequence([
				Animated.timing(anim, { toValue: 1, duration: 1800, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
				Animated.timing(anim, { toValue: 0, duration: 1800, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
			])
		).start();
	}, [anim]);

	const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [0, 200] });

	const onBarcodeScanned = useCallback(async (result: any) => {
		if (processingRef.current) return;
		processingRef.current = true;
		try {
			setIsFetching(true);
			const barcode = result?.data ?? result?.rawValue ?? '';
			if (!barcode) return;
			const prod = await getProductByBarcode(barcode);
			if (prod) {
				setProduct({ id: prod.id, name: prod.name, price: prod.price });
				setQuantity('1');
				setModalVisible(true);
			}
		} finally {
			setIsFetching(false);
			setTimeout(() => {
				processingRef.current = false;
			}, 1200);
		}
	}, []);

	// After hooks are declared, handle permission-based UI
	if (!permission) {
		return (
			<View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
				<ActivityIndicator />
			</View>
		);
	}

	if (!permission.granted) {
		return (
			<View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
				<Text style={{ fontSize: 18, marginBottom: 12 }}>We need your permission to use the camera</Text>
				<Pressable onPress={requestPermission} style={{ backgroundColor: '#111', padding: 12, borderRadius: 8 }}>
					<Text style={{ color: 'white' }}>Grant Permission</Text>
				</Pressable>
			</View>
		);
	}

	return (
		<View style={styles.container}>
			<CameraView
				style={{ flex: 1 }}
				onBarcodeScanned={onBarcodeScanned}
				barcodeScannerSettings={{ barcodeTypes: ['qr', 'ean13', 'ean8', 'upc_a', 'upc_e'] }}
			/>
			{/* Overlay */}
			<View pointerEvents="none" style={styles.overlayCenter}>
				<View style={styles.scanFrame}>
					<Animated.View style={[styles.scanLine, { transform: [{ translateY }] }]} />
				</View>
			</View>
			{/* Bottom floating button */}
			<View style={styles.bottomBar}>
				<Pressable style={styles.primaryBtn} onPress={() => {}}>
					<Text style={styles.primaryBtnText}>VIEW CART</Text>
				</Pressable>
			</View>

			<Modal visible={modalVisible} transparent animationType="slide" onRequestClose={() => setModalVisible(false)}>
				<View style={styles.modalBackdrop}>
					<View style={styles.sheet}>
						<Text style={styles.sheetTitle}>Add to cart?</Text>
						{product ? (
							<View style={{ marginTop: 8 }}>
								<Text style={{ fontSize: 16, fontWeight: '500' }}>{product.name}</Text>
								<Text style={{ marginTop: 4, fontSize: 16 }}>${product.price.toFixed(2)}</Text>
								<View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 12 }}>
									<Text style={{ marginRight: 8 }}>Quantity</Text>
									<TextInput value={quantity} onChangeText={setQuantity} keyboardType="numeric" style={styles.qtyInput} />
								</View>
								<Text style={{ marginTop: 8 }}>Total: ${(product.price * (parseInt(quantity || '1', 10) || 1)).toFixed(2)}</Text>
								<View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginTop: 16 }}>
									<Pressable onPress={() => setModalVisible(false)} style={{ paddingHorizontal: 12, paddingVertical: 8, marginRight: 8 }}>
										<Text>Cancel</Text>
									</Pressable>
									<Pressable onPress={async () => { if (!product) return; await addToCart(product.id, parseInt(quantity || '1', 10) || 1); setModalVisible(false); }} style={styles.primarySm}>
										<Text style={styles.primarySmText}>Add</Text>
									</Pressable>
								</View>
							</View>
						) : (
							<View style={{ paddingVertical: 12 }}>
								<Text style={{ color: 'red' }}>Product not found</Text>
							</View>
						)}
					</View>
				</View>
			</Modal>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, backgroundColor: Colors.background },
	overlayCenter: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' },
	scanFrame: { width: 288, height: 224, borderRadius: 16, borderWidth: 2, borderColor: 'rgba(255,255,255,0.8)', overflow: 'hidden' },
	scanLine: { width: '100%', height: 2, backgroundColor: '#4F46E5' },
	bottomBar: { position: 'absolute', left: 0, right: 0, bottom: 32, alignItems: 'center' },
	primaryBtn: { backgroundColor: '#4F46E5', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 16 },
	primaryBtnText: { color: '#fff', fontWeight: '600' },
	modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
	sheet: { backgroundColor: '#fff', padding: 16, borderTopLeftRadius: 16, borderTopRightRadius: 16 },
	sheetTitle: { fontSize: 18, fontWeight: '600' },
	qtyInput: { borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8, minWidth: 80 },
	primarySm: { backgroundColor: '#4F46E5', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12 },
	primarySmText: { color: '#fff' },
});


