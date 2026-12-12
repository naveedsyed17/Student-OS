import { create } from 'zustand';
import api from '../api/axios';

const calculateScores = (finance, academic, placement) => {
    let acadScore = 0;
    if (academic?.subjects?.length > 0) {
        const totalClasses = academic.subjects.reduce((sum, s) => sum + s.totalClasses, 0);
        const attended = academic.subjects.reduce((sum, s) => sum + s.attendedClasses, 0);
        acadScore = totalClasses > 0 ? Math.round((attended / totalClasses) * 100) : 0;
    }

    let finScore = 0;
    if (finance) {
        const inc = finance.income?.reduce((a, c) => a + c.amount, 0) || 0;
        const exp = finance.expenses?.reduce((a, c) => a + c.amount, 0) || 0;
        const target = finance.monthlyGoal || 5000;
        const saved = inc - exp;
        if (target > 0) {
            finScore = Math.min(100, Math.max(0, Math.round((saved / target) * 100)));
        }
    }

    let placeScore = 0;
    if (placement) {
        const applied = placement.companiesPreparing?.filter(c => c.status !== 'Preparing').length || 0;
        placeScore = Math.min(100, applied * 10);
    }

    const overall = Math.round((acadScore + finScore + placeScore) / 3);
    return { overall, academic: acadScore, finance: finScore, placement: placeScore };
};

const useStore = create((set) => ({
    user: null,
    token: localStorage.getItem('token') || null,
    isLoading: false,
    error: null,
    finance: null,
    academic: null,
    placement: null,
    lifeBalance: null,
    scores: { overall: 0, academic: 0, finance: 0, placement: 0 },

    // Auth actions
    register: async (userData) => {
        set({ isLoading: true, error: null });
        try {
            const { data } = await api.post('/auth/register', userData);
            localStorage.setItem('token', data.token);
            set({ user: data, token: data.token, isLoading: false });
            return data;
        } catch (error) {
            set({
                error: error.response?.data?.message || error.message,
                isLoading: false,
            });
            throw error;
        }
    },

    login: async (userData) => {
        set({ isLoading: true, error: null });
        try {
            const { data } = await api.post('/auth/login', userData);
            localStorage.setItem('token', data.token);
            set({ user: data, token: data.token, isLoading: false });
            return data;
        } catch (error) {
            set({
                error: error.response?.data?.message || error.message,
                isLoading: false,
            });
            throw error;
        }
    },

    updateProfile: async (userData) => {
        set({ isLoading: true, error: null });
        try {
            const { data } = await api.put('/auth/profile', userData);
            set({ user: data, isLoading: false });
            return data;
        } catch (error) {
            set({
                error: error.response?.data?.message || error.message,
                isLoading: false,
            });
            throw error;
        }
    },

    logout: () => {
        localStorage.removeItem('token');
        set({
            user: null,
            token: null,
            finance: null,
            academic: null,
            placement: null,
            lifeBalance: null,
            scores: { overall: 0, academic: 0, finance: 0, placement: 0 },
        });
    },

    fetchUser: async () => {
        set({ isLoading: true, error: null });
        try {
            const { data } = await api.get('/auth/me');
            set({ user: data, isLoading: false });
        } catch (error) {
            set({
                error: error.response?.data?.message || error.message,
                isLoading: false,
            });
            // Don't throw here, just clear user if token is invalid
            localStorage.removeItem('token');
            set({ token: null });
        }
    },

    // Module Fetching actions
    fetchModules: async () => {
        set({ isLoading: true, error: null });
        try {
            const [finRes, acadRes, placeRes, lifeRes] = await Promise.all([
                api.get('/finance'),
                api.get('/academic'),
                api.get('/placement'),
                api.get('/life'),
            ]);

            set({
                finance: finRes.data,
                academic: acadRes.data,
                placement: placeRes.data,
                lifeBalance: lifeRes.data,
                scores: calculateScores(finRes.data, acadRes.data, placeRes.data),
                isLoading: false,
            });
        } catch (error) {
            set({
                error: error.response?.data?.message || 'Error fetching modules',
                isLoading: false,
            });
        }
    },

    // Helper to re-fetch specific module after update
    refetchFinance: async () => {
        const { data } = await api.get('/finance');
        set((state) => ({ finance: data, scores: calculateScores(data, state.academic, state.placement) }));
    },
    refetchAcademic: async () => {
        const { data } = await api.get('/academic');
        set((state) => ({ academic: data, scores: calculateScores(state.finance, data, state.placement) }));
    },
    refetchPlacement: async () => {
        const { data } = await api.get('/placement');
        set((state) => ({ placement: data, scores: calculateScores(state.finance, state.academic, data) }));
    },
    refetchLife: async () => {
        const { data } = await api.get('/life');
        set({ lifeBalance: data });
    },
}));

export default useStore;
