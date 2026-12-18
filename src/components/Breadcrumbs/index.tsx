import { useLocation } from 'react-router-dom';
import './style.css';
import { isJogoPath } from '../../pages/Jogos/jogosConfig';
import { abaDoProgresso } from '../../pages/Progresso/Progresso';

function Breadcrumbs() {
  const location = useLocation();

  const path = location.pathname;

  if (path === '/') return null;

  const segments = path.split('/').filter(Boolean);
  const first = segments[0];
  if (['contagem', 'jogo', 'final'].includes(first)) return null;

  const labelMap: Record<string, string> = {
    '': 'Início',
    'selecionarjogo': 'Selecionar Jogo',
    'ranking': 'Ranking',
    'progresso': 'Meu progresso',
    'jogo2048': 'Jogo 2048',
    'jogos': 'Jogos',
    'memoria-da-tabuada': 'Memória da tabuada',
    'maior-ou-menor': 'Maior ou menor',
    'teste-de-qi': 'Teste de QI com Números',
    'corrida-contra-o-robo': 'Corrida contra o robô',
    'contando-bichinhos': 'Contando bichinhos',
    'sudoku': 'Sudoku',
    'que-horas-sao': 'Que horas são?',
    'personalizar': 'Personalizar',
    'instrucoes': 'Instruções',
    'historico': 'Histórico',
    'privacidade': 'Privacidade',
    'sobre': 'Sobre',
    'contato': 'Contato',
    'contribua': 'Contribua',
    'mais': 'Mais',
    'artigos': 'Artigos',
    'tabuada': 'Tabuada',
  };

  const artigosLabelMap: Record<string, string> = {
    'aprender-matematica-com-jogos': 'Aprender matemática com jogos',
    'historia-da-tabuada': 'História da tabuada',
    'beneficios-jogos-educacionas': 'Benefícios dos jogos educacionais',
    'dicas-para-ensinar-matematica-em-casa': 'Dicas para ensinar matemática em casa',
    'expressoes-numericas': 'Expressões numéricas',
    'porcentagem': 'Porcentagem',
    'regra-de-tres': 'Regra de três',
    'tabuada-metodos-antigos-x-modernos': 'Tabuada: métodos antigos x modernos',
  };

  const parts = segments.map((seg, idx) => {
    const href = '/' + segments.slice(0, idx + 1).join('/');
    let label = labelMap[seg];

    if (!label && segments[0] === 'artigos' && idx === 1) {
      label = artigosLabelMap[seg];
    }

    if (!label) {
      label = decodeURIComponent(seg).replace(/-/g, ' ');
      label = label.charAt(0).toUpperCase() + label.slice(1);
    }

    return { href, label };
  });

  if (isJogoPath(path) && first !== 'jogos') {
    parts.unshift({ href: '/jogos', label: 'Jogos' });
  }

  if (first.startsWith('tabuada-do-')) {
    parts.unshift({ href: '/tabuada', label: 'Tabuada' });
  }

  if (first === 'progresso') {
    const aba = abaDoProgresso(new URLSearchParams(location.search).get('aba'));
    parts.push({ href: `/progresso?aba=${aba}`, label: aba === 'conquistas' ? 'Conquistas' : 'Resultados' });
  }

  const homeCrumb = { href: '/', label: 'Início' };

  return (
    <nav className="breadcrumbs" aria-label="breadcrumb">
      <div className="breadcrumbs__container">
        <a className="breadcrumbs__link" href={homeCrumb.href}>{homeCrumb.label}</a>
        {parts.map((p, i) => (
          <span className="breadcrumbs__item" key={p.href}>
            <span className="breadcrumbs__separator">›</span>
            {i === parts.length - 1 ? (
              <span className="breadcrumbs__current" aria-current="page">{p.label}</span>
            ) : (
              <a className="breadcrumbs__link" href={p.href}>{p.label}</a>
            )}
          </span>
        ))}
      </div>
    </nav>
  );
}

export default Breadcrumbs;
