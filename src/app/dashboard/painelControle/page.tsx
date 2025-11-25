/** @format */
'use client';
import "./page.css";
import { useState, useEffect } from 'react';
import { db } from '../../lib/firebaseConfig';
import { ref, onValue } from "firebase/database";
import Link from 'next/link';

// Interface alinhada com seu backend MySQL
interface Talhao {
  idTalhao: number;
  nomeTalhao: string;
  cultura: string;
  variedade: string;
  estagioIni: string;
  dataPlantio: string;
  dataColheita: string;
  notasAdicionais?: string;
}

export default function DashboardPage() {

  const [talhoesList, setTalhoesList] = useState<Talhao[]>([]);
  const [loadingTalhoes, setLoadingTalhoes] = useState(true);

  // Estados dos sensores
  const [dados, setDados] = useState<any>(null);   // NPK
  const [dados2, setDados2] = useState<any>(null); // Temperatura
  const [dados3, setDados3] = useState<any>(null); // PH
  const [dados4, setDados4] = useState<any>(null); // Umidade

  const [loadingDados, setLoadingDados] = useState(true);
  const [loadingDados2, setLoadingDados2] = useState(true);
  const [loadingDados3, setLoadingDados3] = useState(true);
  const [loadingDados4, setLoadingDados4] = useState(true);

  // BUSCAR TALHÕES DO BACKEND
  useEffect(() => {
    const fetchTalhoes = async () => {
      try {
        const response = await fetch('http://localhost:8080/talhao');

        if (response.ok) {
          const data = await response.json();
          setTalhoesList(data || []);
        } else {
          console.error("Erro ao buscar talhões:", response.status);
          setTalhoesList([]);
        }
      } catch (error) {
        console.error("Erro de conexão com backend:", error);
        setTalhoesList([]);
      } finally {
        setLoadingTalhoes(false);
      }
    };

    fetchTalhoes();
  }, []);

  // BUSCAR DADOS FIREBASE SE HOUVER TALHÕES
  useEffect(() => {
    if (loadingTalhoes) return;

    if (talhoesList.length === 0) {
      setLoadingDados(false);
      setLoadingDados2(false);
      setLoadingDados3(false);
      setLoadingDados4(false);
      return;
    }

    setLoadingDados(true);
    setLoadingDados2(true);
    setLoadingDados3(true);
    setLoadingDados4(true);

    const u1 = onValue(ref(db, 'dados'), snapshot => {
      setDados(snapshot.val());
      setLoadingDados(false);
    });

    const u2 = onValue(ref(db, 'dados2'), snapshot => {
      setDados2(snapshot.val());
      setLoadingDados2(false);
    });

    const u3 = onValue(ref(db, 'dados3'), snapshot => {
      setDados3(snapshot.val());
      setLoadingDados3(false);
    });

    const u4 = onValue(ref(db, 'dados4'), snapshot => {
      setDados4(snapshot.val());
      setLoadingDados4(false);
    });

    return () => { u1(); u2(); u3(); u4(); };
  }, [loadingTalhoes, talhoesList.length]);


  // LOADING DOS TALHÕES
  if (loadingTalhoes) {
    return (
      <div className="fallback-container">
        <div className="fallback-card">
          <h1 className="fallback-title">Carregando seus talhões...</h1>
        </div>
      </div>
    );
  }

  // CASO NÃO HAJA TALHÕES
  if (talhoesList.length === 0) {
    return (
      <div className="fallback-container">
        <div className="fallback-card">
          <h1 className="fallback-title">Comece cadastrando uma plantação</h1>
          <p className="fallback-text">
            Você ainda não possui nenhum talhão cadastrado.
          </p>
          <Link href="/dashboard/talhao/novo-talhao" className="fallback-button">
            Criar Minha Primeira Plantação
          </Link>
        </div>
      </div>
    );
  }

  const isDataLoading =
    loadingDados || loadingDados2 || loadingDados3 || loadingDados4;

  return (
    <>
     

      {/* LOOP DOS TALHÕES */}
      {talhoesList.map((talhao) => (
        <div key={talhao.idTalhao} className="talhao-section">

          {/* AQUI MOSTRAMOS NOME + CULTURA */}
          <h2 className="talhao-header">
            {talhao.nomeTalhao} — {talhao.cultura}
          </h2>

          {/* SENSORES */}
          <div className="data-cards-grid">

            {/* NPK */}
            <div className="card">
              <p className="card-title">NPK</p>
              <p className="card-npk-values">
                N: {isDataLoading ? '...' : dados?.N || '-'} |
                P: {isDataLoading ? '...' : dados?.P || '-'} |
                K: {isDataLoading ? '...' : dados?.K || '-'}
              </p>
            </div>

            {/* Temperatura */}
            <div className="card">
              <p className="card-title">Temperatura</p>
              <div className="card-main">
                <span className="card-main-value">
                  {isDataLoading ? '...' :
                    dados2?.temperatura !== undefined
                      ? `${dados2.temperatura}° C`
                      : '-'}
                </span>
              </div>
            </div>

            {/* Umidade */}
            <div className="card">
              <p className="card-title">Umidade</p>
              <div className="card-main">
                <span className="card-main-value">
                  {isDataLoading ? '...' :
                    dados4?.umidade !== undefined
                      ? `${dados4.umidade} %`
                      : '-'}
                </span>
              </div>
            </div>

            {/* PH */}
            <div className="card">
              <p className="card-title">PH</p>
              <div className="card-main">
                <span className="card-main-value">
                  {isDataLoading ? '...' : dados3?.ph || '-'}
                </span>
              </div>
            </div>

          </div>
        </div>
      ))}
    </>
  );
}
