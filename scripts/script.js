function calcular(){
    const preco = parseFloat(document.getElementById('preco').value);
    const taxaPorcentagem = parseFloat(document.getElementById('taxa').value);
    const descontoRS = parseFloat(document.getElementById('desconto-adi').value);

    const desconto = preco - descontoRS;
    const valorTaxa = desconto * (taxaPorcentagem/100);
    const lucroBruto = desconto - valorTaxa;

    const lucroArredondado = Math.ceil(lucroBruto);
    const outLucro = document.getElementById('out-lucro');

    if (lucroArredondado < 50) {
        outLucro.style.color = "red";
    } else {
        outLucro.style.color = "green";
    }   

    document.getElementById('out-taxa').innerText = "R$" + valorTaxa.toFixed(2);
    document.getElementById('out-lucro').innerText = "R$" + lucroArredondado.toFixed(2);
    document.getElementById('out-desconto').innerText = "R$" + desconto.toFixed(2);
    document.getElementById('resultado').classList.remove('hidden');
}