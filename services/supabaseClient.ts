import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL as string;
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY as string;

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
	auth: {
		autoRefreshToken: true,
		detectSessionInUrl: false,
		persistSession: true,
		storage: {
			getItem: (key: string) => AsyncStorage.getItem(key),
			setItem: (key: string, value: string) => AsyncStorage.setItem(key, value),
			removeItem: (key: string) => AsyncStorage.removeItem(key),
		},
	},
});

export type Tables = {
	products: {
		id: string;
		barcode: string;
		name: string;
		price: number;
		stock: number;
		created_at: string;
	};
	cart_items: {
		id: string;
		user_id: string;
		product_id: string;
		quantity: number;
		created_at: string;
	};
	orders: {
		id: string;
		user_id: string;
		total_amount: number;
		tax_amount: number;
		status: 'pending' | 'paid' | 'cod' | 'cancelled';
		created_at: string;
	};
	order_items: {
		id: string;
		order_id: string;
		product_id: string;
		quantity: number;
		unit_price: number;
	};
};


