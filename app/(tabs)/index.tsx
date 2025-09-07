import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Link } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { globalStyles } from '@/styles/globalStyles';
import { Gradients } from '@/styles/theme';

export default function HomeScreen() {
	return (
		<LinearGradient colors={Gradients.lightBackground} style={globalStyles.container}>
			<View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
				<Text style={{ fontSize: 22, fontWeight: '700', marginBottom: 12 }}>Barcode Shopper</Text>
				<Text style={{ textAlign: 'center', marginBottom: 20 }}>
					Scan barcodes to add products to your cart and checkout.
				</Text>
				<Link href="/(tabs)/scanner" asChild>
					<Pressable style={globalStyles.buttonPrimary}>
						<Text style={globalStyles.buttonText}>OPEN SCANNER</Text>
					</Pressable>
				</Link>
				<Link href="/(tabs)/cart" asChild>
					<Pressable style={[globalStyles.buttonSecondary, { marginTop: 12 }]}>
						<Text style={globalStyles.buttonText}>VIEW CART</Text>
					</Pressable>
				</Link>
			</View>
		</LinearGradient>
	);
}
