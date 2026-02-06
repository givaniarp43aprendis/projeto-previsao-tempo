

/* 
criar logica da progamação
algoritimo (passo a passo)
fluxo básico
[x] Descobrir quandfo o botão foi clicado
[x]pegar o nome da cidade
[x]Enviar a cidade para o servidor
[x]Pegar e reposta e colocar na tela

fluxo de voz
[x]Descobrir quandfo o botão foi clicado
[x]Começar a ouvir e pegar a transcrição
[x]Enviar transcrição para o servidor
[]Pegar a resposta e colocar na tela

fluxo da ia
[]Pegar os dados da cidade
[]Enviar dados para ia
[]Colocar os dados na tela

*/
//funçoes





async function cliqueiNoBotao() {
  let cidade = document.querySelector('.input-cidade').value
  let chave = "ab1e45d0ced867c2f929839456363f20"
  let caixa = document.querySelector(".caixa-media")
  let endereco = `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${chave}&units=metric&lang=pt_br`
 

  let respostaServidor = await fetch(endereco)

  let dadosJson = await respostaServidor.json()

  caixa.innerHTML = ` 
<h2 class="cidade">${dadosJson.name}</h2>
<p class="temp">Temperatura:${dadosJson.main.temp}°C</p>
 <img class="icon"   src="https://openweathermap.org/img/wn/${dadosJson.weather[0].icon}.png"
  >

<p class="umidade">Umidade: ${dadosJson.main.humidity}%</p>

<p class="resposta-ia"></p>

`


}

function detectaVoz() {
  let reconhecimento = new window.webkitSpeechRecognition()
  reconhecimento.lang = "pt-BR"
  reconhecimento.start()

  reconhecimento.onresult = function (evento) {
    let textoTranscrito = evento.results[0][0].transcript
    document.querySelector(".input-cidade").value
      = textoTranscrito
    cliqueiNoBotao()
  }

}

