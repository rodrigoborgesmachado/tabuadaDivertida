import { useNavigate } from 'react-router-dom';
import robo from '../../assets/robot-happy.svg';
import configData from '../../Config.json';
import { registrarEvento } from '../../services/analytics';
import { ehApp } from '../../services/plataforma';
import { contasDoNumero, DICAS, NUMEROS, rotaDaTabuada, vizinhos } from './logic';
import './TabuadaNumero.css';

interface TabuadaNumeroProps {
  numero: number;
}

function TabuadaNumero({ numero }: TabuadaNumeroProps) {
  const navigate = useNavigate();
  const { resumo, dicas } = DICAS[numero];

  const praticar = () => {
    const contas = contasDoNumero(numero);
    registrarEvento('practice_times_table', { numero });
    localStorage.setItem(configData.TREINO, JSON.stringify(contas));
    localStorage.setItem(configData.QUANTIDADE_PARAM, String(contas.length));
    navigate('/contagem/T');
  };

  const imprimir = () => {
    registrarEvento('print_times_table', { numero });
    window.print();
  };

  return (
    <main className='global-pageContainer options-preview tabuada-numero'>
      <div className='tabuada-numero__impressao'>
        <img src={robo} alt='' />
        <strong>Tabuada Divertida</strong>
        <span>www.tabuadadivertida.com</span>
      </div>

      <h1 className='tabuada-title'>Tabuada do {numero}</h1>
      <p className='tabuada-numero__resumo'>{resumo}</p>

      <div className='tabuada-numero__acoes'>
        <button type='button' className='global-button' onClick={praticar}>
          <span className='option-link'>🎯 Praticar a tabuada do {numero}</span>
        </button>
        {!ehApp() && (
          <button type='button' className='global-button global-button--back' onClick={imprimir}>
            <span className='option-link'>🖨️ Imprimir</span>
          </button>
        )}
      </div>

      <div className='tabuada-cards-wrapper'>
        <section className='tabuada-card'>
          <h2 className='tabuada-card-title'>Multiplicação</h2>
          <ul className='tabuada-list'>
            {NUMEROS.map((fator) => (
              <li key={fator} className='tabuada-item'>{numero} × {fator} = {numero * fator}</li>
            ))}
          </ul>
        </section>
        <section className='tabuada-card'>
          <h2 className='tabuada-card-title'>Divisão</h2>
          <ul className='tabuada-list'>
            {NUMEROS.map((fator) => (
              <li key={fator} className='tabuada-item'>{numero * fator} ÷ {numero} = {fator}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className='tabuada-description tabuada-numero__dicas'>
        <h2>💡 Dicas para memorizar a tabuada do {numero}</h2>
        <ul>
          {dicas.map((dica) => <li key={dica}>{dica}</li>)}
        </ul>
      </section>

      <nav className='tabuada-numero__links' aria-label='Outras tabuadas'>
        {vizinhos(numero).map((vizinho) => (
          <a key={vizinho} href={rotaDaTabuada(vizinho)}>Tabuada do {vizinho}</a>
        ))}
        <a href='/tabuada'>Tabuada completa de 1 a 10</a>
      </nav>
    </main>
  );
}

export default TabuadaNumero;
