import type { Mock } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { Capacitor } from '@capacitor/core';
import configData from '../../Config.json';
import TabuadaNumero from './TabuadaNumero';

vi.mock('@capacitor/core', () => ({ Capacitor: { isNativePlatform: vi.fn(() => false) } }));

const nativo = Capacitor.isNativePlatform as Mock;

const renderTabuada = (numero: number) => render(
  <MemoryRouter initialEntries={['/tabuada']}>
    <Routes>
      <Route path='/tabuada' element={<TabuadaNumero numero={numero} />} />
      <Route path='/contagem/T' element={<p>Contagem do treino</p>} />
    </Routes>
  </MemoryRouter>
);

describe('TabuadaNumero', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.gtag = vi.fn();
    nativo.mockReturnValue(false);
  });

  afterEach(() => {
    delete window.gtag;
  });

  it('shows the multiplication, the division and the links of the number', () => {
    renderTabuada(7);

    expect(screen.getByRole('heading', { level: 1, name: 'Tabuada do 7' })).toBeTruthy();
    expect(screen.getByText('7 × 8 = 56')).toBeTruthy();
    expect(screen.getByText('56 ÷ 7 = 8')).toBeTruthy();
    expect(screen.getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual(['/tabuada-do-6', '/tabuada-do-8', '/tabuada']);
  });

  it('starts the training only with the questions of the number', () => {
    renderTabuada(7);

    fireEvent.click(screen.getByRole('button', { name: /Praticar a tabuada do 7/ }));

    const treino: { texto: string }[] = JSON.parse(window.localStorage.getItem(configData.TREINO) || '[]');
    expect(treino).toHaveLength(20);
    expect(treino.every(({ texto }) => /^7x\d+$|^\d+÷7$/.test(texto))).toBe(true);
    expect(window.localStorage.getItem(configData.QUANTIDADE_PARAM)).toBe('20');
    expect(window.gtag).toHaveBeenCalledWith('event', 'practice_times_table', { numero: 7 });
    expect(screen.getByText('Contagem do treino')).toBeTruthy();
  });

  it('prints the page', () => {
    const print = vi.spyOn(window, 'print').mockImplementation(() => {});
    renderTabuada(7);

    fireEvent.click(screen.getByRole('button', { name: /Imprimir/ }));

    expect(print).toHaveBeenCalledTimes(1);
    expect(window.gtag).toHaveBeenCalledWith('event', 'print_times_table', { numero: 7 });
  });

  it('hides the print button in the app', () => {
    nativo.mockReturnValue(true);
    renderTabuada(7);

    expect(screen.queryByRole('button', { name: /Imprimir/ })).toBeNull();
  });
});
