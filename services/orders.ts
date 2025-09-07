import { supabase } from './supabaseClient';

export type Order = {
	id: string;
	user_id: string;
	total_amount: number;
	tax_amount: number;
	status: 'pending' | 'paid' | 'cod' | 'cancelled';
	created_at: string;
	items?: Array<{
		id: string;
		order_id: string;
		product_id: string;
		quantity: number;
		unit_price: number;
		product?: { id: string; name: string };
	}>;
};

export async function createOrderFromCart(userId: string, taxRate = 0.07) {
	const { data, error } = await supabase.rpc('create_order_from_cart', {
		p_user_id: userId,
		p_tax_rate: taxRate,
		p_status: 'cod',
	});
	if (error) throw error;
	return data;
}

export async function listOrders(userId: string): Promise<Order[]> {
	const { data, error } = await supabase
		.from('orders')
		.select('id, user_id, total_amount, tax_amount, status, created_at, order_items(id, order_id, product_id, quantity, unit_price, products:product_id(id, name))')
		.eq('user_id', userId)
		.order('created_at', { ascending: false });

	if (error) throw error;
	return (data || []).map((row: any) => ({
		...row,
		items: (row.order_items || []).map((it: any) => ({
			...it,
			product: it.products ? { id: it.products.id, name: it.products.name } : undefined,
		})),
	}));
}


