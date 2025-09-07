import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '@/services/supabaseClient';

type AuthContextValue = {
	userId: string | null;
	isLoading: boolean;
	signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue>({ userId: null, isLoading: true, signOut: async () => {} });

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	const [userId, setUserId] = useState<string | null>(null);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		let mounted = true;
		(async () => {
			const { data } = await supabase.auth.getSession();
			if (!mounted) return;
			setUserId(data.session?.user?.id ?? null);
			setIsLoading(false);
		})();
		const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
			setUserId(session?.user?.id ?? null);
		});
		return () => {
			sub.subscription.unsubscribe();
			mounted = false;
		};
	}, []);

	const value = useMemo<AuthContextValue>(() => ({
		userId,
		isLoading,
		signOut: async () => {
			await supabase.auth.signOut();
			await AsyncStorage.removeItem('cart_cache');
		},
	}), [userId, isLoading]);

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);


