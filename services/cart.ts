import { supabase } from './supabaseClient';

export type CartItem = {
	id: string;
	user_id: string;
	product_id: string;
	quantity: number;
	created_at: string;
	product?: {
		id: string;
		name: string;
		price: number;
	};
};

export async function getCart(userId: string): Promise<CartItem[]> {
	const { data, error } = await supabase
		.from('cart_items')
		.select('id, user_id, product_id, quantity, created_at, products:product_id(id, name, price)')
		.eq('user_id', userId)
		.order('created_at', { ascending: false });

	if (error) throw error;
	return (data || []).map((row: any) => ({
		...row,
		product: row.products ? {
			id: row.products.id,
			name: row.products.name,
			price: row.products.price,
		} : undefined,
	}));
}

export async function upsertCartItem(userId: string, productId: string, quantity: number) {
	const { data, error } = await supabase.rpc('upsert_cart_item', {
		p_user_id: userId,
		p_product_id: productId,
		p_quantity: quantity,
	});
	if (error) throw error;
	return data;
}

export async function removeCartItem(cartItemId: string) {
	const { error } = await supabase.from('cart_items').delete().eq('id', cartItemId);
	if (error) throw error;
}

export async function clearCart(userId: string) {
	const { error } = await supabase.from('cart_items').delete().eq('user_id', userId);
	if (error) throw error;
}


