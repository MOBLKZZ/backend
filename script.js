async function consumirBackend() {
  try {
    // Faz a requisição para o seu servidor do Termux
    const resposta = await fetch('http://localhost:3000/');
    
    // Transforma a resposta em um objeto JavaScript
    const dados = await resposta.json();
    
    // Mostra a mensagem no console do navegador
    console.log(dados.mensagem); // Vai exibir: "Meu primeiro backend rodando no Termux!"
  } catch (erro) {
    console.error("Erro ao conectar com o Termux:", erro);
  }
}

consumirBackend();
