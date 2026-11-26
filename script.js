
const form = document.getElementById('formulario');
const campoNome = document.getElementById('campo-nome');
const mensagem = document.getElementById('mensagem');

const imagem = document.getElementById('imagem-personagem');
const nome = document.getElementById('nome-personagem');
const genero = document.getElementById('genero');
const ki = document.getElementById('ki');
const maxki = document.getElementById('maxki');
const raca = document.getElementById('raca');
const afiliacao = document.getElementById('afiliacao');

form.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const nomeDigitado = campoNome.value.trim();

    if (nomeDigitado === '') {
        mensagem.textContent = 'Digite o nome de um personagem.';
        return;
    }

    const url = `https://dragonball-api.com/api/characters?name=${encodeURIComponent(nomeDigitado)}`;

    try {
        mensagem.textContent = 'Buscando personagem...';

        const resposta = await fetch(url);
        const dados = await resposta.json();

        // Verifica se encontrou o personagem
        if (!dados || dados.length === 0) {
            mensagem.textContent = 'Personagem não encontrado.';
            limparCampos();
            return;
        }

        const personagem = dados[0];

        // Mostra os dados na tela
        nome.textContent = personagem.name;
        genero.textContent = personagem.gender;
        ki.textContent = personagem.ki;
        maxki.textContent = personagem.maxKi;
        raca.textContent = personagem.race;
        afiliacao.textContent = personagem.affiliation;

        // Mostra a imagem do personagem
        imagem.src = personagem.image;
        imagem.alt = personagem.name;

        mensagem.textContent = '';

    } catch (erro) {
        mensagem.textContent = 'Erro ao consultar a API.';
        limparCampos();
    }
});

function limparCampos() {
    imagem.src = '';
    imagem.alt = '';
    nome.textContent = '';
    genero.textContent = '';
    ki.textContent = '';
    maxki.textContent = '';
    raca.textContent = '';
    afiliacao.textContent = '';
}
