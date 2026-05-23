TestFramework.test("Cadastro: Deve adicionar o registro e limpar espacos nas pontas das strings", function() {
    resetarAtendimentos();
    const dados = {
        tutor: "   Thiago Souza   ", 
        pet: "  Caramelo  ",
        especie: "cachorro",
        peso: 14,
        servico: "banho",
        data: "2026-05-22",
        observacao: ""
    };

    const resultado = cadastrarAtendimento(dados);

    TestFramework.assertEquals(1, atendimentos.length);
    TestFramework.assertEquals("Thiago Souza", resultado.tutor);
    TestFramework.assertEquals("Caramelo", resultado.pet);
    TestFramework.assertEquals("pendente", resultado.status);
});

TestFramework.test("Cálculo: Verificar valor padrão para serviço de consulta", function() {
    const total = calcularValor("consulta", 10);
    TestFramework.assertEquals(80, total);
});

TestFramework.test("Cálculo: Verificar valor padrão para serviço de vacina", function() {
    const total = calcularValor("vacina", 10);
    TestFramework.assertEquals(50, total);
});

TestFramework.test("Busca: Deve filtrar corretamente por termo correspondente", function() {
    resetarAtendimentos();
    cadastrarAtendimento({ tutor: "Aline", pet: "Pipoca", especie: "gato", peso: 4, servico: "banho", data: "", observacao: "" });
    cadastrarAtendimento({ tutor: "Roberto", pet: "Marley", especie: "cachorro", peso: 28, servico: "tosa", data: "", observacao: "" });

    const resultados = buscarAtendimentos("Pipoca");

    TestFramework.assertEquals(1, resultados.length);
    TestFramework.assertEquals("Pipoca", resultados[0].pet);
});

TestFramework.test("Status: Deve alterar a propriedade para 'cancelado' usando o ID", function() {
    resetarAtendimentos();
    const item = cadastrarAtendimento({ tutor: "Camila", pet: "Mel", especie: "gato", peso: 3, servico: "consulta", data: "", observacao: "" });

    cancelarAtendimento(item.id);

    TestFramework.assertEquals("cancelado", atendimentos[0].status);
});

window.addEventListener('load', function() {
    TestFramework.runTests();
});