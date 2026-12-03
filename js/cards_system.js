const conteinerPai = document.getElementById('content');

const informacoes = [
    {
        img: './img/bolsa.png',
        imgAlt: 'Bolsa elegante para volta ás aulas',
        name: 'Bolsa do ôniqui',
        text: 'Uma bolsa do ôniqui. Você tem que comprar.',
        price: 59.99
    },
    {
        img: './img/controle.png',
        imgAlt: 'Controle da sony do ps3',
        name: 'Controle da Sony',
        text: 'Um controle da Sony. Ainda funciona.',
        price: 5.50
    },
    {
        img: './img/perfume.png',
        imgAlt: 'Perfume árabe',
        name: 'Perfume árabe',
        text: 'Um perfume árabe para sair cheiroso na rua.',
        price: 179.99
    },
    {
        img: './img/gta_ironman.webp',
        imgAlt: 'GTA GOAT',
        name: 'Jogo do GTA',
        text: 'O Jogo do GTA para jogar em tudo que tem tela.',
        price: 39.49
    },
    {
        img: './img/pato_banana.jpg',
        imgAlt: 'Pato Banana',
        name: 'Pato Banana',
        text: 'Não sei para que serve, mas é legal.',
        price: 149.99
    },
    {
        img: './img/inserir_titulo.jpe',
        imgAlt: 'Quem que tá vendendo isso?',
        name: 'Se perguntou o que é essa coisa, foi uma boa pergunta.',
        text: 'Não sei para que serve, mas é legal.',
        price: 0.00
    },
    {
        img: './img/vaso_planta.jpe',
        imgAlt: 'Vaso de planta',
        name: 'Vaso de planta',
        text: 'Um belo vaso de planta para por uma planta bem verde.',
        price: 26.79
    },
    {
        img: './img/peixe_papel.jpg',
        imgAlt: 'Peixe Papel',
        name: 'Peixe Papel',
        text: 'Um belo peixe que sustenta seu rolo de papel.',
        price: 14.39
    },
    {
        img: './img/bebe.webp',
        imgAlt: 'Bebê',
        name: 'Bebê com tosse',
        text: 'Um bebê que já vem até com roupa. A mãe não quis.',
        price: 'Um pirulito'
    },
    {
        img: './img/meia.jpe',
        imgAlt: 'Meia',
        name: 'Meia de açougue',
        text: 'A pergunta é: por que não comprar?',
        price: 14.39
    },
    {
        img: './img/game_cd.jpe',
        imgAlt: 'Jogo antigo',
        name: 'Jogo antigo',
        text: 'Jogo antigo de origem boliviana. É bom.',
        price: 64.39
    },
    {
        img: './img/peixe_feio.jpe',
        imgAlt: 'Peixe Feio',
        name: 'Peixe Horrendo',
        text: 'Um peixe muito feio. Acho que nem comestível ele é.',
        price: 'Por favor leve.'
    },
]


informacoes.forEach((item) => {
    conteinerPai.insertAdjacentHTML('beforeend', `
        <li class="catalog__card">
        <img class="catalog__img" src="${item.img}" alt="${item.imgAlt}">
        <h3 class="catalog__product-name">${item.name}</h3>
        <p>${item.text}</p>
        <div class="catalog__buy-area">
        <p>
        <span class="produto-valor">&#82;&#36;${item.price}</span>
        </p>
        </div>
        </li>`)
});