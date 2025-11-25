'use client';

import { useState } from 'react';
import Swal from 'sweetalert2';
import api from '../lib/api';

export function useLogin() {
  const [form, setForm] = useState({ name: '', password: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleLogin = async (): Promise<boolean> => {
    const { name, password } = form;

    try {
      const response = await api.post('/users/auth', { name, password });
      localStorage.setItem('logged', 'true');
      localStorage.setItem('userName', response.data.name);
      return true; // ✅ login bem-sucedido
    } catch (error) {
      Swal.fire('Erro', 'Usuário ou senha incorretos!', 'error');
      return false; // ❌ erro no login
    }
  };

  return { form, handleChange, handleLogin };
}
