let idades = [];
let posição = 0;
let maior = 0;

for(i = 0; i < 4; i++)
{
    idades[i] = Number(prompt(`Digite a idade da ${i+1}ª pessoa.`));

    if(idades[i] > maior)
    {
        maior = idades[i];
        posição = i;
    }
}

alert(`A maior idade é a ${posição+1}ª que foi digitada, que é de ${maior} anos.`);

