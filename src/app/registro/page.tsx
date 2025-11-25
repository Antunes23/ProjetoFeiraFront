'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation'; 
import { useRegistro } from '@/app/hooks/useRegistro';

export default function Registro() {
  const { form, handleChange, handleRegister } = useRegistro();
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState(''); 
  const router = useRouter();


  const isFormValid =
    form.name.trim() !== '' &&
    form.email.trim() !== '' &&
    form.password.trim() !== '' &&
    confirmPassword.trim() !== '' &&
    form.password === confirmPassword &&
    acceptedTerms;

  const handleTermsClick = (e: React.MouseEvent) => {
    e.preventDefault();
    router.push('/registro/termos');
  };

  return (
    <main className="page-cad">
      <div
        style={{
          textAlign: 'center',
          marginTop: '200px',
          fontSize: '1.5rem',
          fontFamily: 'Gill Sans, Gill Sans MT, Calibri, Trebuchet MS, sans-serif',
        }}
      >
        <h1>
          <b>CRIE SUA CONTA</b>
        </h1>

        <form onSubmit={(e) => {
          if (!isFormValid) {
            e.preventDefault();
            return;
          }
          handleRegister(e); 
        }} style={{ marginTop: '20px' }}>
          <div style={{ marginBottom: '10px', padding: '6px' }}>
            <div style={{ marginBottom: '10px', padding: '10px' }}>
              <input
                type="text"
                name="name"
                placeholder="Nome"
                value={form.name}
                onChange={handleChange}
                className="border p-2 rounded w-64 text-black" 
                required
              />
            </div>
            <input
              type="email"
              name="email"
              placeholder="Seu email"
              value={form.email}
              onChange={handleChange}
              className="border p-2 rounded w-64 text-black"
              required
            />
          </div>

          <div style={{ marginBottom: '10px' }}>
            <input
              type="password"
              name="password"
              placeholder="Senha"
              value={form.password}
              onChange={handleChange}
              className="border p-2 rounded w-64 text-black"
              required
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <input
              type="password"
              placeholder="Confirme sua senha"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="border p-2 rounded w-64 text-black"
              required
            />
          </div>

          <div style={{ marginBottom: '20px', textAlign: 'left', display: 'flex', alignItems: 'start' }}>
            <input
              type="checkbox"
              id="acceptTerms"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              className={`mr-1 mt-1 w-5 h-5 rounded border-gray-300 focus:ring-green-500 ${
                acceptedTerms ? 'bg-green-500 border-green-500 checked:bg-green-500' : 'bg-white'
              }`}
              required
              style={{ transform: 'scale(1.2)', marginRight: '0.25rem' }} 
            />
            <label 
              htmlFor="acceptTerms" 
              className="text-base text-gray-800 cursor-pointer font-medium leading-relaxed"
              style={{ 
                lineHeight: '1.5', 
                fontSize: '16px',
                color: 'white' 
              }}
            >
              Li e aceito os{' '}
              <Link
                href="/registro/termos"
                onClick={handleTermsClick}
                className="text-blue-600 hover:underline font-semibold" 
                style={{ textDecoration: 'underline' }} 
              >
                Termos de Uso
              </Link>{' '}
              e Política de Privacidade
            </label>
          </div>

          <button
            type="submit"
            disabled={!isFormValid}
            className={`rounded cursor-pointer px-6 py-2 text-white ${
              isFormValid
                ? 'bg-green-700 hover:bg-green-500'
                : 'bg-green-400 cursor-not-allowed opacity-50'
            }`}
          >
            Cadastrar
          </button>
        </form>

        <div style={{ marginTop: '20px' }}>
          <Link href="/" className="text-blue-600 hover:underline">
            Já tem uma conta? Faça o login
          </Link>
        </div>
      </div>
    </main>
  );
}