const numero1=document.getElementById("numero1");
const numero2=document.getElementById("numero2");
const btn_soma=document.getElementById("soma");
const btn_subtracao=document.getElementById("subtracao");
const btn_multiplicacao=document.getElementById("multiplicacao");
const btn_divisao=document.getElementById("divisao");
const resultado=document.getElementById("resultado");

btn_soma.addEventListener("click",() => {
     const n1 = parseFloat(numero1.value);
    const n2 = parseFloat(numero2.value);
    resultado.textContent = n1 + n2;

});
btn_subtracao.addEventListener("click",() => {
     const n1 = parseFloat(numero1.value);
    const n2 = parseFloat(numero2.value);
    resultado.textContent = n1 - n2;

});
btn_multiplicacao.addEventListener("click",() => {
     const n1 = parseFloat(numero1.value);
    const n2 = parseFloat(numero2.value);
    resultado.textContent = n1 * n2;

});
btn_divisao.addEventListener("click",() => {
     const n1 = parseFloat(numero1.value);
    const n2 = parseFloat(numero2.value);
    resultado.textContent = n1 / n2;

});
