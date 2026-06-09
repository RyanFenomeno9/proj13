let pessoas = [];
let escolha = "S";
let maior = 0;
let nomeMaior = "";
let menor = 999999999999999999999999;
let nomeMenor = "";
let i = 0;

while(escolha == "S")
{
    pessoas[i] = {};
    pessoas[i].nome = prompt(`Digite o nome da ${i+1}ª pessoa.`);
    pessoas[i].altura = Number(prompt(`Digite a altura da ${i+1}ª pessoa (cm).`));
    if(pessoas[i].altura > maior)
    {
        maior = pessoas[i].altura;
        nomeMaior = pessoas[i].nome;
    }

    if(pessoas[i].altura < menor)
    {
        menor = pessoas[i].altura;
        nomeMenor = pessoas[i].nome;
    }

    escolha = prompt(`Se quiser continuar, digite "S", se não, digite "N".`).toUpperCase();
    i++;
}

alert(`Essa é a pessoa com maior altura: \nNome: ${nomeMaior}, Altura: ${maior}cm \nEssa é a pessoa com menor altura: \nNome: ${nomeMenor}, Altura: ${menor}cm.`);