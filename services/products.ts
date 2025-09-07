import { supabase } from './supabaseClient';

export type Product = {
	id: string;
	barcode: string;
	name: string;
	price: number;
	stock: number;
};

export async function getProductByBarcode(barcode: string): Promise<Product | null> {
	const { data, error } = await supabase
		.from('products')
		.select('id, barcode, name, price, stock')
		.eq('barcode', barcode)
		.maybeSingle();

	if (error) throw error;
	return data as Product | null;
}

export async function getProductById(productId: string): Promise<Product | null> {
	const { data, error } = await supabase
		.from('products')
		.select('id, barcode, name, price, stock')
		.eq('id', productId)
		.maybeSingle();

	if (error) throw error;
	return data as Product | null;
}


