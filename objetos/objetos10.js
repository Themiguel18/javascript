const pessoas = {
    nome: 'Luciano',
    canal: 'CFB Cursos',
    curso: 'JavaScript',
    aulas: {
        aula01: 'Introdução',
        aula02: 'Variáveis',
        aula03: 'Operadores'
    }
};

const string_pessoas='{"nome": "Luciano", "canal": "CFB Cursos", "curso": "JavaScript", "aulas": {"aula01": "Introdução", "aula02": "Variáveis", "aula03": "Operadores"}}';

const s_json=JSON.stringify(pessoas); // convertendo objeto para JSON 
const o_jason=JSON.parse(string_pessoas); // convertendo JSON para objeto

console.log(s_json);
console.log(o_jason);   