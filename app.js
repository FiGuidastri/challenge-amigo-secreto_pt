let amigos = [];

function adicionarAmigo() {
    let campoNome = document.getElementById('amigo');
    let nome = campoNome.value.trim();
    
    if (nome === '') {
        alert('Por favor, insira um nome.');
        return;
    }
    
    amigos.push(nome);
    
    campoNome.value = '';
    
    exibirAmigos();
    
    console.log('Amigos atuais:', amigos);
}

function exibirAmigos() {  
    let lista = document.getElementById('listaAmigos');  
      
    lista.innerHTML = '';  
      
    for (let i = 0; i < amigos.length; i++) {  
        lista.innerHTML += '<li>' + amigos[i] + '</li>';  
    }  
}

function sortearAmigo() {  
    if (amigos.length === 0) {  
        alert('Adicione pelo menos um amigo antes de sortear!');  
        return;  
    }  
      
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);  
      
    let amigoSorteado = amigos[indiceAleatorio];  
      
    let elementoResultado = document.getElementById('resultado');  
    elementoResultado.innerHTML = '<li>🎉 Amigo sorteado: <strong>' + amigoSorteado + '</strong></li>';  
}