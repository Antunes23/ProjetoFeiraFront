'use client'; 
import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link'; 

const SUA_API_URL = 'http://localhost:8080/talhao';

interface Talhao {
  idTalhao: number; nomeTalhao: string; cultura: string; variedade: string;
  estagioIni: string; dataPlantio: string; dataColheita: string; notasAdicionais?: string;
  progresso?: number; corProgresso?: 'green'; 
}

export default function DashboardPage() {
  const [talhoes, setTalhoes] = useState<Talhao[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTalhoes = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(SUA_API_URL);
      if (response.ok) {
        const data: Talhao[] = await response.json();
        const mappedData = data.map(talhao => ({
          ...talhao, progresso: 50, corProgresso: 'green' as const,
        }));
        setTalhoes(mappedData);
      }
    } catch (err) { console.error(err); } finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchTalhoes(); }, [fetchTalhoes]);

  const handleDeleteTalhao = async (id: number) => {
    if (!window.confirm('Excluir este talhão?')) return;
    try {
      setLoading(true);
      await fetch(`${SUA_API_URL}/${id}`, { method: 'DELETE' });
      fetchTalhoes();
    } catch (err) { alert('Erro ao excluir.'); setLoading(false); }
  };

  if (loading && talhoes.length === 0) return <div className="th_loading">Carregando...</div>;

  return (
    <div className="th_content_area">
      {talhoes.length === 0 ? (
        <div className="th_empty_container">
          <Link href="/dashboard/talhao/novo-talhao" className="th_add_card_empty">
            <i className="fas fa-plus"></i>
            <span>Adicionar Novo Talhão</span>
          </Link>
        </div>
      ) : (
        <div className="th_grid">
          {talhoes.map((talhao) => (
            <div className="th_card" key={talhao.idTalhao}>
               <button className="th_delete_btn" onClick={() => handleDeleteTalhao(talhao.idTalhao)}>
                <i className="fas fa-trash-alt"></i>
              </button>
              <div className="th_card_header">
                <span className="th_card_title">{talhao.nomeTalhao}</span>
                <span className="th_card_status">Ativo</span>
              </div>
              <div>
                <p><strong>Cultura:</strong> {talhao.cultura}</p>
                <p><strong>Variedade:</strong> {talhao.variedade}</p>
              </div>
              <div className="th_progress_container">
                <div className="th_progress" style={{ width: `${talhao.progresso}%` }}></div>
              </div>
              <div className="th_card_dates">
                <span>Plantio: {String(talhao.dataPlantio).split('T')[0]}</span>
                <span>Colheita: {String(talhao.dataColheita).split('T')[0]}</span>
              </div>
            </div>
          ))}
          <Link href="/dashboard/talhao/novo-talhao" className="th_add_card_small">
            <i className="fas fa-plus"></i>
            <span>Novo Talhão</span>
          </Link>
        </div>
      )}
    </div>
  );
}