import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from './AuthContext';
import { getCart, upsertCartItem, removeCartItem, clearCart, CartItem } from '@/services/cart';

type CartContextValue = {
	cart: CartItem[];
	isSyncing: boolean;
	subtotal: number;
	tax: number;
	total: number;
	addToCart: (productId: string, quantity: number) => Promise<void>;
	updateItem: (cartItemId: string, quantity: number) => Promise<void>;
	removeItem: (cartItemId: string) => Promise<void>;
	refresh: () => Promise<void>;
	clear: () => Promise<void>;
};

const CartContext = createContext<CartContextValue>({
	cart: [],
	isSyncing: false,
	subtotal: 0,
	tax: 0,
	total: 0,
	addToCart: async () => {},
	updateItem: async () => {},
	removeItem: async () => {},
	refresh: async () => {},
	clear: async () => {},
});

const TAX_RATE = 0.07;

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	const { userId } = useAuth();
	const [cart, setCart] = useState<CartItem[]>([]);
	const [isSyncing, setIsSyncing] = useState(false);

	const computeSubtotal = useCallback((items: CartItem[]) =>
		items.reduce((sum, item) => sum + (item.product?.price ?? 0) * item.quantity, 0),
	[]);

	const loadCache = useCallback(async () => {
		const cache = await AsyncStorage.getItem('cart_cache');
		if (cache) {
			try {
				const parsed: CartItem[] = JSON.parse(cache);
				setCart(parsed);
			} catch {}
		}
	}, []);

	const saveCache = useCallback(async (items: CartItem[]) => {
		await AsyncStorage.setItem('cart_cache', JSON.stringify(items));
	}, []);

	const refresh = useCallback(async () => {
		if (!userId) {
			await loadCache();
			return;
		}
		setIsSyncing(true);
		try {
			const items = await getCart(userId);
			setCart(items);
			await saveCache(items);
		} finally {
			setIsSyncing(false);
		}
	}, [userId, loadCache, saveCache]);

	useEffect(() => {
		refresh();
	}, [refresh]);

	const addToCart = useCallback(async (productId: string, quantity: number) => {
		if (!userId) {
			const tmp: CartItem = {
				id: `local-${productId}`,
				user_id: 'local',
				product_id: productId,
				quantity,
				created_at: new Date().toISOString(),
				product: { id: productId, name: 'Product', price: 0 },
			};
			const next = [...cart.filter(c => c.product_id !== productId), tmp];
			setCart(next);
			await saveCache(next);
			return;
		}
		await upsertCartItem(userId, productId, quantity);
		await refresh();
	}, [userId, cart, refresh, saveCache]);

	const updateItem = useCallback(async (cartItemId: string, quantity: number) => {
		if (!userId) {
			const next = cart.map(c => (c.id === cartItemId ? { ...c, quantity } : c));
			setCart(next);
			await saveCache(next);
			return;
		}
		// For simplicity, use upsert here too
		const item = cart.find(c => c.id === cartItemId);
		if (item) {
			await upsertCartItem(userId, item.product_id, quantity);
			await refresh();
		}
	}, [userId, cart, refresh, saveCache]);

	const removeItemFn = useCallback(async (cartItemId: string) => {
		if (!userId) {
			const next = cart.filter(c => c.id !== cartItemId);
			setCart(next);
			await saveCache(next);
			return;
		}
		await removeCartItem(cartItemId);
		await refresh();
	}, [userId, cart, refresh, saveCache]);

	const clear = useCallback(async () => {
		if (!userId) {
			setCart([]);
			await saveCache([]);
			return;
		}
		await clearCart(userId);
		await refresh();
	}, [userId, refresh, saveCache]);

	const subtotal = useMemo(() => computeSubtotal(cart), [cart, computeSubtotal]);
	const tax = useMemo(() => subtotal * TAX_RATE, [subtotal]);
	const total = useMemo(() => subtotal + tax, [subtotal, tax]);

	const value = useMemo<CartContextValue>(
		() => ({ cart, isSyncing, subtotal, tax, total, addToCart, updateItem, removeItem: removeItemFn, refresh, clear }),
		[cart, isSyncing, subtotal, tax, total, addToCart, updateItem, removeItemFn, refresh, clear]
	);

	return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext);


