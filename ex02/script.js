let funcionarios = [];
let lista = "";

for(i = 0; i < 5; i++)
{
    funcionarios[i] = {};
    funcionarios[i].nome = prompt(`Digite o nome da ${i+1}ª pessoa.`);
    funcionarios[i].sexo = prompt(`Digite H se a ${i+1}ª pessoa for homem, e digite M se for mulher.`).toUpperCase();
    funcionarios[i].salario = Number(prompt(`Digite o salário da ${i+1}ª pessoa.`));

    if(funcionarios[i].sexo == "M" && funcionarios[i].salario > 5000)
    {
        lista = lista + `\n Nome: ${funcionarios[i].nome}, Sexo: Feminino, Salario: ${funcionarios[i].salario}`;
    }
}

alert(`Essas são todas as mulheres que ganham mais de R$ 5000,00: ${lista}`);