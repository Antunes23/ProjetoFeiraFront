"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from 'next/navigation';
import "./page.css"; 

const API_URL = 'http://localhost:8080/pendentes';

export default function NovaTarefa() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  
  const [form, setForm] = useState({
    nome: "", // Mudado para "nome" para bater com o Java
    talhaoAssociado: "",
    prazo: "",
    descricao: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      
      if (!response.ok) throw new Error('Erro');
      
      alert('Tarefa salva!');
      router.push('/dashboard/tarefas'); 
    } catch (err) {
      alert('Erro ao salvar tarefa.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="tarefa-form-container">
      <div className="tarefa-form-box">
        <h2 className="tarefa-titulo">Nova Tarefa</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="campo-grupo">
            <label>Nome da Tarefa</label>
            <input type="text" name="nome" className="tarefa-input" onChange={handleChange} required />
          </div>
          <div className="campo-grupo">
            <label>Prazo</label>
            <input type="date" name="prazo" className="tarefa-input" onChange={handleChange} required />
          </div>
          <div className="campo-grupo">
            <label>Descrição</label>
            <textarea name="descricao" className="tarefa-input tarefa-textarea" rows={4} onChange={handleChange}></textarea>
          </div>

          <div className="tarefa-botoes">
            <Link href="/dashboard/tarefas" className="btn-cancelar">Cancelar</Link>
            <button type="submit" className="btn-salvar" disabled={isLoading}>
              {isLoading ? 'Salvando...' : 'Salvar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}