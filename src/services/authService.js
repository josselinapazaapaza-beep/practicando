const authService = {
  login: async (email, password) => {
    // Simulación de API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === '12345678' && password === 'salud2024') {
          resolve({
            user: { id: 1, name: 'Dr. Juan Pérez', email, role: 'Médico' },
            token: 'mock-jwt-token-12345'
          });
        } else {
          reject(new Error('Credenciales inválidas'));
        }
      }, 1000);
    });
  },

  logout: async () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(), 500);
    });
  },

  validateToken: (token) => {
    return token && token.startsWith('mock-jwt-token');
  }
};

export default authService;