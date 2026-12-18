import './Artigos.css';

function RegraDeTres() {
    const situacoes = [
        { titulo: '⬆️⬆️ Direta', descricao: 'Mais pães, maior o preço' },
        { titulo: '⬆️⬇️ Inversa', descricao: 'Mais pessoas trabalhando, menos tempo' },
        { titulo: '⬆️⬆️ Direta', descricao: 'Mais litros de gasolina, mais quilômetros' },
        { titulo: '⬆️⬇️ Inversa', descricao: 'Mais velocidade, menos tempo de viagem' }
    ];

    const desafios = [
        { pergunta: '4 canetas custam R$ 12. Quanto custam 7 canetas?', resposta: 'Cada uma custa 12 ÷ 4 = 3, e 7 x 3 = R$ 21' },
        { pergunta: '2 pacotes têm 16 biscoitos. Quantos biscoitos há em 9 pacotes?', resposta: 'Cada pacote tem 16 ÷ 2 = 8, e 9 x 8 = 72 biscoitos' },
        { pergunta: 'Um carro anda 60 km com 5 litros. Quantos quilômetros anda com 8 litros?', resposta: 'São 60 ÷ 5 = 12 km por litro, e 8 x 12 = 96 km' },
        { pergunta: '3 torneiras iguais enchem um tanque em 8 horas. Em quanto tempo 4 torneiras enchem o mesmo tanque?', resposta: 'É inversa: 3 x 8 = 24, e 24 ÷ 4 = 6 horas' },
        { pergunta: 'Em um mapa, 1 cm representa 6 km. Quantos centímetros representam 54 km?', resposta: '54 ÷ 6 = 9 cm' },
        { pergunta: 'Um saco de ração dura 12 dias para 2 cachorros iguais. Quantos dias dura para 3?', resposta: 'É inversa: 2 x 12 = 24, e 24 ÷ 3 = 8 dias' },
        { pergunta: 'Para 3 bolos são usados 6 ovos. Quantos ovos são usados em 7 bolos?', resposta: 'São 6 ÷ 3 = 2 ovos por bolo, e 7 x 2 = 14 ovos' },
        { pergunta: '5 camisetas estendidas no varal secam em 3 horas. Em quanto tempo secam 10 camisetas, se todas couberem no varal?', resposta: 'Em 3 horas! Elas secam ao mesmo tempo, então aqui não se usa regra de três' }
    ];

    return (
        <main className='global-pageContainer options-preview'>
            <article className='article-content expressoes-article'>
                <header className='expressoes-hero'>
                    <span className='expressoes-badge'>📄 Artigo Especial</span>
                    <h1>⚖️ Regra de três: como fazer, passo a passo, com a tabuada</h1>
                    <p>
                        Se 3 cadernos custam R$ 24, quanto custam 5? Você conhece três números e quer descobrir o quarto: é daí que
                        vem o nome <strong>regra de três</strong>. Neste artigo, você vai entender a ideia por trás dela, aprender a
                        diferença entre direta e inversa e treinar com desafios resolvidos.
                    </p>
                </header>

                <section>
                    <h2>🤔 Antes de tudo: razão e proporção</h2>
                    <p>
                        <strong>Razão</strong> é uma comparação entre dois números por meio de uma divisão. Se um suco leva 2 copos de
                        polpa para 3 de água, a razão entre polpa e água é 2/3.
                    </p>
                    <p>
                        <strong>Proporção</strong> é a igualdade entre duas razões. Para fazer 4 vezes mais suco com o mesmo sabor,
                        multiplique os dois números por 4:
                    </p>
                    <p className='expressoes-highlight'>2/3 = 8/12</p>
                    <p>
                        Em toda proporção, a <strong>multiplicação em cruz</strong> dá o mesmo resultado: 2 x 12 = 24 e 3 x 8 = 24. É
                        essa propriedade que faz a regra de três funcionar.
                    </p>
                </section>

                <section className='expressoes-rule-box'>
                    <h2>📝 Regra de três passo a passo</h2>
                    <p>Vamos resolver a pergunta do começo: <strong>3 cadernos custam R$ 24. Quanto custam 5?</strong></p>
                    <div className='expressoes-steps'>
                        <div className='expressoes-step'>
                            <span>1</span>
                            <p>Organize: 3 cadernos → R$ 24 e 5 cadernos → R$ x.</p>
                        </div>
                        <div className='expressoes-step'>
                            <span>2</span>
                            <p>Pense: mais cadernos, maior o preço. É direta.</p>
                        </div>
                        <div className='expressoes-step'>
                            <span>3</span>
                            <p>Multiplique em cruz: 3 vezes x é igual a 5 x 24, que dá 120.</p>
                        </div>
                        <div className='expressoes-step'>
                            <span>4</span>
                            <p>Divida: x = 120 ÷ 3 = 40. Os 5 cadernos custam R$ 40.</p>
                        </div>
                    </div>
                </section>

                <section>
                    <h2>⚡ Dois atalhos que usam só a tabuada</h2>
                    <p>
                        <strong>Descobrir quanto vale um:</strong> se 3 cadernos custam R$ 24, cada um custa 24 ÷ 3 = 8. Então 5
                        cadernos custam 5 x 8 = R$ 40. O resultado é o mesmo, com contas menores.
                    </p>
                    <p>
                        <strong>Ver quantas vezes aumentou:</strong> 4 pacotes têm 20 figurinhas. Quantas há em 12 pacotes? De 4 para
                        12 são 3 vezes mais, então são 3 x 20 = 60 figurinhas.
                    </p>
                    <p>
                        Com a <a href='/artigos/tabuada'>tabuada</a> na ponta da língua, você percebe na hora qual dos dois atalhos
                        deixa a conta mais fácil.
                    </p>
                </section>

                <section>
                    <h2>🔀 Direta ou inversa?</h2>
                    <p>Antes de calcular, pergunte: se uma quantidade aumenta, o que acontece com a outra?</p>
                    <div className='expressoes-operations-grid'>
                        {situacoes.map((item) => (
                            <div key={item.descricao} className='expressoes-op-card'>
                                <h3>{item.titulo}</h3>
                                <p>{item.descricao}</p>
                            </div>
                        ))}
                    </div>
                    <p>
                        Na <strong>direta</strong>, as duas crescem juntas: se uma dobra, a outra também dobra.
                        Na <strong>inversa</strong>, se uma dobra, a outra cai pela metade.
                    </p>
                </section>

                <section className='expressoes-parenteses'>
                    <h2>🔄 Como resolver a regra de três inversa</h2>
                    <p>
                        <strong>6 pedreiros fazem um muro em 10 dias. Em quantos dias 4 pedreiros fazem o mesmo muro?</strong>
                    </p>
                    <p>
                        Com menos pedreiros, o trabalho demora mais, então é inversa. Nesse caso, não multiplique em cruz:
                        multiplique os números da <strong>mesma linha</strong>.
                    </p>
                    <p className='expressoes-highlight'>6 x 10 = 60 e 60 ÷ 4 = 15 dias</p>
                    <p>
                        O 60 é o tamanho do trabalho: um pedreiro sozinho levaria 60 dias. Dividindo esse trabalho entre 4, cada um
                        trabalha 15 dias. A conta supõe que todos trabalham no mesmo ritmo.
                    </p>
                </section>

                <section>
                    <h2>🌎 Regra de três no dia a dia</h2>
                    <ul>
                        <li><strong>Receita:</strong> para 4 pessoas são 200 g de macarrão. Cada pessoa come 50 g, então para 10 pessoas são 10 x 50 = 500 g.</li>
                        <li><strong>Mapa:</strong> se 1 cm representa 5 km, uma estrada de 7 cm no mapa tem 7 x 5 = 35 km.</li>
                        <li><strong>Viagem:</strong> a 60 km/h, o passeio dura 4 horas. A 80 km/h, é inversa: 60 x 4 = 240, e 240 ÷ 80 = 3 horas.</li>
                        <li><strong>Porcentagem:</strong> para achar 35% de 80, pense que 100% são 80 e 35% são x. Então x = 35 x 80 ÷ 100 = 28.</li>
                    </ul>
                    <p>
                        Quer se aprofundar nesse último caso? Veja como <a href='/artigos/porcentagem'>calcular porcentagem de
                        cabeça</a>.
                    </p>
                </section>

                <section>
                    <h2>🧠 E a regra de três composta?</h2>
                    <p>
                        Ela aparece quando há três ou mais quantidades. <strong>2 impressoras fazem 60 páginas em 3 minutos. Quantas
                        páginas 5 impressoras fazem em 4 minutos?</strong> Um bom caminho é descobrir quanto faz uma impressora em um
                        minuto:
                    </p>
                    <ul>
                        <li>1 impressora em 3 minutos: 60 ÷ 2 = 30 páginas</li>
                        <li>1 impressora em 1 minuto: 30 ÷ 3 = 10 páginas</li>
                        <li>5 impressoras em 1 minuto: 5 x 10 = 50 páginas</li>
                        <li>5 impressoras em 4 minutos: 4 x 50 = <strong>200 páginas</strong></li>
                    </ul>
                </section>

                <section className='expressoes-rule-box'>
                    <h2>⚠️ Pegadinhas que enganam muita gente</h2>
                    <p><strong>Tratar a inversa como se fosse direta.</strong> Veja o caso dos 6 pedreiros e 10 dias:</p>
                    <div className='expressoes-example-grid'>
                        <div className='expressoes-example is-wrong'>
                            <h3>❌ Jeito errado</h3>
                            <p>4 x 10 ÷ 6 = 6,66... dias</p>
                            <small>Menos gente terminaria antes? Não faz sentido.</small>
                        </div>
                        <div className='expressoes-example is-right'>
                            <h3>✅ Jeito certo</h3>
                            <p>6 x 10 ÷ 4 = 15 dias</p>
                            <small>Menos gente, mais dias. A resposta combina com a situação.</small>
                        </div>
                    </div>
                    <p>
                        <strong>Misturar unidades.</strong> Se 2 kg de uva custam R$ 18, quanto custam 500 g? Primeiro deixe tudo na
                        mesma unidade: 2 kg são 2.000 g. Como 500 g são 2.000 ÷ 4, o preço é 18 ÷ 4 = R$ 4,50.
                    </p>
                    <p>
                        <strong>Usar onde não há proporção.</strong> Uma criança de 5 anos com 1,10 m não terá 2,20 m aos 10 anos.
                        Idade e altura crescem juntas, mas não na mesma proporção.
                    </p>
                </section>

                <section>
                    <h2>🏠 Como ensinar em casa e na escola</h2>
                    <ul>
                        <li><strong>Na cozinha:</strong> dobrem ou reduzam uma receita e calculem juntos cada ingrediente.</li>
                        <li><strong>No mercado:</strong> comparem embalagens de tamanhos diferentes e descubram qual sai mais barata por unidade.</li>
                        <li><strong>Com tampinhas:</strong> montem grupos iguais para mostrar que 2 para 3 é o mesmo que 4 para 6.</li>
                        <li><strong>Com mapas:</strong> meçam um trajeto com a régua e usem a escala para achar a distância real.</li>
                    </ul>
                    <p>
                        Comece por descobrir o valor de um e só depois apresente a multiplicação em cruz. Assim a criança entende a
                        conta em vez de apenas decorar o método. Veja mais ideias
                        nas <a href='/artigos/dicas-para-ensinar-matematica-em-casa'>dicas para ensinar matemática em casa</a>.
                    </p>
                </section>

                <section>
                    <h2>🏋️ Desafios para treinar</h2>
                    <p>Antes de calcular, decida se é direta ou inversa. Cuidado com o último!</p>
                    <ol className='expressoes-challenge-list'>
                        {desafios.map((desafio) => (
                            <li key={desafio.pergunta}>{desafio.pergunta}</li>
                        ))}
                    </ol>

                    <details className='expressoes-answers'>
                        <summary>✅ Ver respostas</summary>
                        <ol className='expressoes-answer-list'>
                            {desafios.map((desafio) => (
                                <li key={desafio.pergunta}>{desafio.resposta}</li>
                            ))}
                        </ol>
                    </details>
                </section>

                <section>
                    <h2>❓ Perguntas frequentes</h2>
                    <h3>Como saber se a regra de três é direta ou inversa?</h3>
                    <p>Imagine uma das quantidades dobrando. Se a outra também dobra, é direta. Se cai pela metade, é inversa.</p>
                    <h3>Importa qual quantidade fica em cada coluna?</h3>
                    <p>Não, desde que cada coluna tenha sempre o mesmo tipo de quantidade: cadernos com cadernos, reais com reais.</p>
                    <h3>Como conferir se acertei?</h3>
                    <p>Na direta, a divisão entre as quantidades é igual nas duas linhas: 24 ÷ 3 = 8 e 40 ÷ 5 = 8. Na inversa, o que se repete é a multiplicação: 6 x 10 = 60 e 4 x 15 = 60.</p>
                </section>

                <section className='expressoes-final'>
                    <h2>🚀 Agora é com você!</h2>
                    <p>
                        Para lembrar: organize os dados, decida se é direta ou inversa, calcule e veja se a resposta faz sentido. Como
                        tudo se resume a multiplicar e dividir, treinar a tabuada deixa a regra de três muito mais rápida.
                    </p>
                    <p>
                        Está estudando para o ENEM, vestibular ou concurso? Pratique com <a target='_blank' rel='noreferrer' href='https://www.questoesaqui.com/materias/1837/matematica-razao-e-proporcao'>questões de razão e proporção no Questões Aqui</a>.
                    </p>
                    <div className='expressoes-actions'>
                        <a className='global-button global-button--full-width' href='/contagem/M'>
                            <span className='option-link'>Treinar multiplicação</span>
                        </a>
                        <a className='global-button global-button--full-width global-button--basic' href='/contagem/D'>
                            <span className='option-link'>Treinar divisão</span>
                        </a>
                    </div>
                </section>
            </article>
        </main>
    );
}

export default RegraDeTres;
