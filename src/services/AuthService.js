import api from './api';

const AuthService = {
    login: async (email, password) => {
        const response = await api.post('login/', { email, password });
        if (response.data.access) {
            localStorage.setItem('token', response.data.access);
            localStorage.setItem('user', JSON.stringify(response.data.user));
        }
        return response.data;
    },

    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
    },

    deleteAccount: async () => {
        const response = await api.delete('delete-account/');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        return response.data;
    }
};

export default AuthService;
