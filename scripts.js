let nome = document.querySelector(".nome")
let personagem = document.querySelector(".personagem")

function escolherpersonagem(nomePersonagem, imagemPersonagem, corPersonagem) {
    nome.innerHTML = nomePersonagem
    personagem.src = imagemPersonagem
    nome.style.color = corPersonagem
}
function lerfoto(foto) {
    let leitor = new FileReader()
    leitor.readAsDataURL(foto.files[0])
    leitor.onload = async function () {
        let desenho = await puter.ai.txt2img('Transforme a pessoa desta foto em um personagem de videogame: contorno preto grosso, cores vivas, meio corpo, mantendo o rosto parecido, fundo totalmente transparente: sem cenário, sem chão e sem sombra', {
            model: "replicate:openai/gpt-image-2.5-flare",
            provider: "openai",
            input_image: leitor.result,
            quality: "medium",
            providerOptions: { background: "transparent" }
        })
        escolherpersonagem('voce', desenho, '#b9b604')
    }
}