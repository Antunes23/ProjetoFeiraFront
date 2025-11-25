"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from 'next/navigation';
// Importando o CSS com as novas classes
import "../page.css";

const SUA_API_URL = 'http://localhost:8080/talhao';

export default function NovoTalhao() {
  const router = useRouter(); 
  const [isLoading, setIsLoading] = useState(false); 

  const [form, setForm] = useState({
    nomeTalhao: "",      
    cultura: "",
    variedade: "",
    estagioIni: "",      
    dataPlantio: "",     
    dataColheita: "",    
    notasAdicionais: "", 
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); 
    setIsLoading(true); 

    try {
      const response = await fetch(SUA_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form), 
      });

      if (!response.ok) throw new Error('Falha ao salvar.');

      alert('Talhão salvo com sucesso!');
      router.push('/dashboard/talhao'); 

    } catch (err) {
        alert('Erro ao salvar o talhão.');
    } finally {
      setIsLoading(false); 
    }
  };

  return (
    /* Classes atualizadas para th_... */
    <div className="th_form_center">
      <div className="th_form_box">
        <h2 className="th_form_title">Adicionar Novo Talhão</h2>
        
        <form onSubmit={handleSubmit}>
          <label className="th_label">Nome do talhão</label>
          <input type="text" name="nomeTalhao" className="th_input" onChange={handleChange} required />

          <label className="th_label">Cultura</label>
          <input type="text" name="cultura" className="th_input" onChange={handleChange} required />

          <label className="th_label">Variedade</label>
          <input type="text" name="variedade" className="th_input" onChange={handleChange} required />

          <label className="th_label">Estágio Inicial</label>
          <input type="text" name="estagioIni" className="th_input" onChange={handleChange} required />

          <div className="th_group_double">
            <div className="th_group_item">
              <label className="th_label">Data do Plantio</label>
              <input type="date" name="dataPlantio" className="th_input" onChange={handleChange} required />
            </div>
            <div className="th_group_item">
              <label className="th_label">Data da Colheita</label>
              <input type="date" name="dataColheita" className="th_input" onChange={handleChange} required />
            </div>
          </div>

          

          <div className="th_buttons">
            <Link href="/dashboard/talhao" className="th_btn th_btn_cancel">Cancelar</Link>
            <button type="submit" className="th_btn th_btn_save" disabled={isLoading}>
              {isLoading ? 'Salvando...' : 'Salvar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}