import './Artigos.css';

function Porcentagem() {
    const equivalencias = [
        { porcentagem: '100%', significado: 'O valor inteiro' },
        { porcentagem: '75%', significado: 'Três quartos (3/4) ou 0,75' },
        { porcentagem: '50%', significado: 'Metade (1/2) ou 0,5' },
        { porcentagem: '25%', significado: 'Um quarto (1/4) ou 0,25' },
        { porcentagem: '20%', significado: 'Um quinto (1/5) ou 0,2' },
        { porcentagem: '10%', significado: 'Um décimo (1/10) ou 0,1' }
    ];

    const atalhos = [
        { porcentagem: '50%', regra: 'divida por 2', exemplo: '50% de 80 = 40' },
        { porcentagem: '25%', regra: 'divida por 4', exemplo: '25% de 80 = 20' },
        { porcentagem: '20%', regra: 'divida por 5', exemplo: '20% de 80 = 16' },
        { porcentagem: '10%', regra: 'divida por 10', exemplo: '10% de 80 = 8' },
        { porcentagem: '5%', regra: 'calcule 10% e pegue a metade', exemplo: '5% de 80 = 4' },
        { porcentagem: '1%', regra: 'divida por 100', exemplo: '1% de 80 = 0,8' }
    ];

    const desafios = [
        { pergunta: 'Quanto é 10% de 90?', resposta: '90 ÷ 10 = 9' },
        { pergunta: 'Quanto é 25% de 80?', resposta: '80 ÷ 4 = 20' },
        { pergunta: 'Quanto é 30% de 60?', resposta: '10% de 60 é 6, e 3 x 6 = 18' },
        { pergunta: 'Quanto é 15% de 200?', resposta: '10% é 20 e 5% é 10, então 20 + 10 = 30' },
        { pergunta: 'Quanto é 16% de 25?', resposta: 'É o mesmo que 25% de 16: 16 ÷ 4 = 4' },
        { pergunta: 'Um tênis de R$ 150 está com 20% de desconto. Quanto ele vai custar?', resposta: '20% de 150 é 30, e 150 - 30 = R$ 120' },
        { pergunta: 'Ana acertou 27 de 36 questões. Qual foi a porcentagem de acertos?', resposta: '27/36 = 3/4 = 75%' },
        { pergunta: 'Com 10% de desconto, uma blusa custa R$ 45. Qual era o preço antes?', resposta: 'R$ 45 são 90% do preço. Então 10% é 45 ÷ 9 = 5, e 100% é 10 x 5 = R$ 50' }
    ];

    return (
        <main className='global-pageContainer options-preview'>
            <article className='article-content expressoes-article'>
                <header className='expressoes-hero'>
                    <span className='expressoes-badge'>📄 Artigo Especial</span>
                    <h1>💯 Porcentagem: como calcular de cabeça usando a tabuada</h1>
                    <p>
                        Desconto na loja, bateria do celular, nota da prova: a porcentagem está em todo lugar. A boa notícia é que
                        quem sabe a tabuada já tem quase tudo de que precisa para calculá-la sem calculadora. Neste artigo, você
                        vai entender o que ela significa, aprender atalhos e treinar com desafios resolvidos.
                    </p>
                </header>

                <section>
                    <h2>🤔 O que é porcentagem?</h2>
                    <p>
                        Porcentagem quer dizer <strong>“de cada cem”</strong>. Imagine uma barra de chocolate com 100 quadradinhos:
                        se você comer 25, comeu <strong>25%</strong> da barra. O símbolo <strong>%</strong> é um jeito curto de
                        escrever uma fração com denominador 100.
                    </p>
                    <p className='expressoes-highlight'>25% = 25/100 = 1/4 = 0,25</p>
                    <p>
                        Porcentagem, fração e número decimal são três formas de dizer a mesma coisa. Vale a pena guardar as mais comuns:
                    </p>
                    <div className='expressoes-operations-grid'>
                        {equivalencias.map((item) => (
                            <div key={item.porcentagem} className='expressoes-op-card'>
                                <h3>{item.porcentagem}</h3>
                                <p>{item.significado}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section>
                    <h2>⚡ Atalhos para calcular de cabeça</h2>
                    <p>Algumas porcentagens viram uma divisão simples. Veja todas aplicadas ao número 80:</p>
                    <div className='expressoes-operations-grid'>
                        {atalhos.map((item) => (
                            <div key={item.porcentagem} className='expressoes-op-card'>
                                <h3>{item.porcentagem}: {item.regra}</h3>
                                <p>{item.exemplo}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className='expressoes-rule-box'>
                    <h2>✖️ Onde entra a tabuada</h2>
                    <p>
                        O segredo é começar sempre pelos <strong>10%</strong>. Depois, basta multiplicar: 20% são 2 vezes os 10%,
                        30% são 3 vezes, 70% são 7 vezes, e assim por diante. Veja quanto é <strong>30% de 70</strong>:
                    </p>
                    <div className='expressoes-steps'>
                        <div className='expressoes-step'>
                            <span>1</span>
                            <p>Ache os 10%: 70 ÷ 10 = 7.</p>
                        </div>
                        <div className='expressoes-step'>
                            <span>2</span>
                            <p>30% são 3 vezes os 10%: 3 x 7 = 21.</p>
                        </div>
                    </div>
                    <p>
                        Percebeu? <strong>30% de 70</strong> é a conta <strong>3 x 7</strong> da tabuada. Do mesmo jeito, 40% de 60
                        é 4 x 6 = 24, e 80% de 90 é 8 x 9 = 72. Se algum desses resultados ainda demora a vir, revise
                        a <a href='/artigos/tabuada'>tabuada de 1 a 10</a>.
                    </p>
                </section>

                <section>
                    <h2>🧩 Como calcular qualquer porcentagem</h2>
                    <p>
                        Quando o número não é redondo, quebre a porcentagem em pedaços fáceis e some. Para
                        calcular <strong>35% de 80</strong>:
                    </p>
                    <ul>
                        <li>10% de 80 = 8</li>
                        <li>30% de 80 = 3 x 8 = 24</li>
                        <li>5% de 80 = metade de 8 = 4</li>
                        <li>35% de 80 = 24 + 4 = <strong>28</strong></li>
                    </ul>
                    <p>
                        No papel, dá para usar a regra geral: multiplique o valor pela porcentagem e divida por 100.
                    </p>
                    <p className='expressoes-highlight'>35% de 80 = (35 x 80) ÷ 100 = 2.800 ÷ 100 = 28</p>
                </section>

                <section className='expressoes-parenteses'>
                    <h2>🔄 O truque de inverter os números</h2>
                    <p>
                        Na multiplicação, a ordem não muda o resultado: 3 x 7 é igual a 7 x 3. Com a porcentagem acontece o mesmo,
                        e isso transforma contas chatas em contas fáceis.
                    </p>
                    <p className='expressoes-highlight'>8% de 50 = 50% de 8 = 4</p>
                    <p className='expressoes-highlight'>12% de 25 = 25% de 12 = 3</p>
                </section>

                <section>
                    <h2>🛍️ Descontos e aumentos</h2>
                    <p>
                        <strong>Desconto:</strong> uma mochila de R$ 120 está com 25% de desconto. Como 25% de 120 é 120 ÷ 4 = 30,
                        você paga 120 - 30 = <strong>R$ 90</strong>.
                    </p>
                    <p>
                        <strong>Aumento:</strong> um lanche de R$ 40 subiu 15%. Como 10% de 40 é 4 e 5% é 2, o aumento é de R$ 6 e
                        o novo preço é 40 + 6 = <strong>R$ 46</strong>.
                    </p>
                    <p>
                        <strong>Atalho:</strong> pense direto no que sobra. Com 30% de desconto, você paga 70% do preço. Em um
                        brinquedo de R$ 60, são 7 x 6 = <strong>R$ 42</strong>.
                    </p>
                </section>

                <section>
                    <h2>🎯 Como descobrir quanto por cento é</h2>
                    <p>
                        Às vezes temos os números e queremos a porcentagem. Divida a parte pelo total e multiplique por 100. Se você
                        acertou 18 de 20 questões:
                    </p>
                    <p className='expressoes-highlight'>18 ÷ 20 = 0,9 e 0,9 x 100 = 90%</p>
                    <p>
                        Outro caminho é transformar o total em 100. Como 20 x 5 = 100, multiplique os acertos também por 5:
                        18 x 5 = 90, ou seja, 90%.
                    </p>
                    <p>
                        Para saber quanto um preço subiu ou caiu, compare a diferença com o <strong>valor inicial</strong>. De R$ 40
                        para R$ 50, a diferença é 10, e 10 ÷ 40 = 0,25. O aumento foi de <strong>25%</strong>.
                    </p>
                </section>

                <section>
                    <h2>🔍 Como achar o preço antes do desconto</h2>
                    <p>
                        Depois de um desconto de 20%, um jogo custa R$ 64. Qual era o preço original? Se tiraram 20%, os R$ 64 são
                        80% do preço:
                    </p>
                    <ul>
                        <li>80% = R$ 64</li>
                        <li>10% = 64 ÷ 8 = R$ 8</li>
                        <li>100% = 10 x 8 = <strong>R$ 80</strong></li>
                    </ul>
                    <p>
                        Cuidado: somar 20% aos R$ 64 daria R$ 76,80, que está errado, porque o desconto foi calculado sobre o preço
                        original e não sobre o preço final.
                    </p>
                </section>

                <section className='expressoes-rule-box'>
                    <h2>⚠️ Pegadinhas que enganam muita gente</h2>
                    <p><strong>Dois descontos de 10% não são 20%.</strong> O segundo desconto vale sobre o preço que já caiu:</p>
                    <div className='expressoes-example-grid'>
                        <div className='expressoes-example is-wrong'>
                            <h3>❌ Jeito errado</h3>
                            <p>R$ 100 - 20% = R$ 80</p>
                            <small>Somou os dois descontos como se fossem um só.</small>
                        </div>
                        <div className='expressoes-example is-right'>
                            <h3>✅ Jeito certo</h3>
                            <p>R$ 100 → R$ 90 → R$ 81</p>
                            <small>O segundo desconto é 10% de 90. No total, o desconto foi de 19%.</small>
                        </div>
                    </div>
                    <p>
                        <strong>Subir 20% e descer 20% não volta ao começo.</strong> R$ 100 com aumento de 20% viram R$ 120. Com 20%
                        de desconto sobre R$ 120, saem R$ 24 e o preço final é R$ 96.
                    </p>
                    <p>
                        <strong>Ponto percentual não é a mesma coisa que porcentagem.</strong> Se uma taxa passa de 8% para 10%, ela
                        subiu 2 pontos percentuais. Mas, comparada com os 8% do início, aumentou 25%, porque 2 ÷ 8 = 0,25.
                    </p>
                </section>

                <section>
                    <h2>🏠 Como ensinar porcentagem em casa e na escola</h2>
                    <ul>
                        <li><strong>Malha de 100 quadradinhos:</strong> desenhe um quadrado 10 x 10 e peça para a criança pintar 10%, 25% e 50%. Ela enxerga o “de cada cem”.</li>
                        <li><strong>Bateria do celular:</strong> pergunte quanto já foi gasto e quanto falta para 100%.</li>
                        <li><strong>Folheto de mercado:</strong> escolham um produto em promoção e calculem juntos o valor do desconto.</li>
                        <li><strong>Cofrinho:</strong> combinem guardar 10% da mesada e acompanhem o total crescer.</li>
                    </ul>
                    <p>
                        Comece por 50%, 25% e 10%, que podem ser vistos e dobrados no papel, e só depois avance para os outros
                        valores. Veja mais ideias nas <a href='/artigos/dicas-para-ensinar-matematica-em-casa'>dicas para ensinar
                        matemática em casa</a>.
                    </p>
                </section>

                <section>
                    <h2>🏋️ Desafios para treinar</h2>
                    <p>Tente resolver de cabeça antes de olhar a resposta:</p>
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
                    <h3>Como calcular porcentagem na calculadora?</h3>
                    <p>Multiplique o valor pela porcentagem e divida por 100. Para 15% de 240: 240 x 15 ÷ 100 = 36.</p>
                    <h3>Existe porcentagem maior que 100%?</h3>
                    <p>Sim. 200% de um valor é o dobro dele. Se uma coleção passou de 10 para 20 figurinhas, agora ela tem 200% do que tinha, ou seja, cresceu 100%.</p>
                    <h3>O que preciso saber antes de aprender porcentagem?</h3>
                    <p>A tabuada, a divisão por 10 e por 100 e a ideia de fração. Com isso, a maioria das contas sai de cabeça.</p>
                </section>

                <section className='expressoes-final'>
                    <h2>🚀 Agora é com você!</h2>
                    <p>
                        Para lembrar: ache os 10%, use a tabuada para chegar aos outros valores e confira sempre sobre qual número a
                        porcentagem está sendo calculada. Quanto mais rápida a sua tabuada, mais fácil fica.
                    </p>
                    <p>
                        Está estudando para o ENEM, vestibular ou concurso? Pratique com <a target='_blank' rel='noreferrer' href='https://www.questoesaqui.com/materias/1287/matematica-porcentagem'>questões de porcentagem no Questões Aqui</a>.
                    </p>
                    <div className='expressoes-actions'>
                        <a className='global-button global-button--full-width' href='/contagem/M'>
                            <span className='option-link'>Treinar a tabuada</span>
                        </a>
                        <a className='global-button global-button--full-width global-button--basic' href='/jogos/maior-ou-menor'>
                            <span className='option-link'>Jogar Maior ou Menor</span>
                        </a>
                    </div>
                </section>
            </article>
        </main>
    );
}

export default Porcentagem;
