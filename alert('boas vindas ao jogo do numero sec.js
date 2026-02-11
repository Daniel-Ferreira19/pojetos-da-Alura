alert('boas vindas ao jogo do numero secreto');
let numerosecreto = 6;
let chute = prompt('Escolha um numero entre 1 a 10');

if(chute == numerosecreto) {
    alert(`vc acertou o ${numerosecreto} `);                
}
else{
    console.log('o numero secreto e ' + numerosecreto +  ' mas vc escolheu');
}
