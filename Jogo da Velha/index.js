//Desabilitar o campo de input de nome 
//Qtd de Jogadas; J= 0 se par então bolinha, se ímpar então X
//Se eu pegar quaisquer 3 elementos O e eles somarem 15, então GANHOU O
//Array de O / Array de X
//Travar botões já clicados

let nome = []
let bolinha = []
let xis = []
// nome[0] = document.getElementById("Player1").value
// nome[1] = document.getElementById("Player1").value

let b = 0;
let x = 0;
let i = 0;
var j = 0;
var vencedor;

window.onload = function() {
  // vamos pegar todos os botoes:
  var botoes = document.querySelectorAll(".Btnplay");
  for(var i=0;i<botoes.length;i++) {
    var botao = botoes[i];
    
    // O jeito correto e padronizado de incluir eventos no ECMAScript
    // (Javascript) eh com addEventListener:
    botao.addEventListener("click", EventoJogo);
  }
};

 function EventoJogo(event){
    event.preventDefault();
    if (j%2==0){
      bolinha[b] =  event.target.id
      let botaoClicado = document.getElementById(event.target.id);
      bolinha[b] = parseInt(bolinha[b])
      botaoClicado.innerText = "O"
      botaoClicado.disabled = true
      botaoClicado.classList.toggle("ButtonSelectO");
      console.log("Foi clicado no ID: " + bolinha[b] )
      if (bolinha.length >=3){
        console.log(bolinha[0] + " " + bolinha[1] + " " + bolinha[2] + " " )
        VerificaVencedor(bolinha);
        if(vencedor == 1){
        window.location.reload(true);
      }
      }
      b++
      j++
    } else if (j%2==1){
      xis[x] = event.target.id
      let botaoClicado = document.getElementById(event.target.id);
      xis[x] = parseInt(event.target.id);
      botaoClicado.innerText = "X"
      console.log("Foi clicado no ID: " + xis[x] )
      botaoClicado.disabled = true
      botaoClicado.classList.toggle("ButtonSelectX");
      VerificaVencedor(xis)
      if(vencedor == 1){
        window.location.reload(true);
      }
      x++
      j++
    }
  };


  function VerificaVencedor(bolinha){
    var a = 0;
    var b = 1;
    var  c = 2;
    for(a = 0; a < bolinha.length;a++){
      for (b= (a+1); b < bolinha.length; b++){
        for (c = (b+1); c < bolinha.length; c++){
          if ((bolinha[a] + bolinha[b] + bolinha[c]) == 15){
            if(j %2 == 0){
              alert("O vencedor é  BOLINHA")
              vencedor = 1
            }else{
              alert("O vencedor é o XIS")
              vencedor = 1
            }
        }
        }
      }
    }
    if (vencedor == 0 && j == 8){
      alert ("Empate")
    }
       return bolinha;
  }

  function MostraPlayer(){
    Jogador1 = document.getElementById("Player1").value;
    Jogador2 = document.getElementById("Player2").value;
    Section =document.getElementById("Name");
    if (j %2 ==0){
      Section.innerText = Jogador1;
    }else{
      Section.innerText = Jogador2;
    }
    
  }


//Criar um Array com todos botões (Button) para conseguir adicionar evento de AddEventListener em TODOS
//Pegar o id somente sabendo qual botão foi clicado
// Função para verificar se alguém ganhou

//Função para encerrar quando houver um j == 9
//Função para não ser possível clicar duas vezes no mesmo botão OK