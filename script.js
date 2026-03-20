function iniciarJogo() {
    let nomeJogador = prompt("Bem-vindo ao desafio! Qual é o teu nome?");
    
    if (nomeJogador === null || nomeJogador.trim() === "") {
        nomeJogador = "Jogador Anónimo";
    }

    const palavras = ["paulista", "ibirapuera", "morumbi", "garoa", "tiete"];
    const dicas = [
        "Avenida mais famosa, coração financeiro e cultural da capital.",
        "Parque famoso, considerado o 'pulmão verde' de São Paulo.",
        "Bairro do gigantesco estádio do Tricolor Paulista.",
        "Fenómeno climático clássico da cidade ('Terra da...').",
        "Importante rio que cruza o estado e a marginal."
    ];

    let pontuacaoTotal = 0;
    
    let placarEcra = document.getElementById("placar");
    placarEcra.innerText = `${nomeJogador} - Pontuação: 0`; 

    alert(`Olá, ${nomeJogador}! 🇾🇪\n\n🎯 REGRAS:\nAcertar à 1ª: 30 pontos\nAcertar à 2ª: 20 pontos\nAcertar à 3ª: 10 pontos`);

    for (let i = 0; i < palavras.length; i++) {
        let acertou = false;
        let tentativas = 3;

        while (tentativas > 0 && !acertou) {
            
            let entrada = prompt(`DICA ${i + 1}/5: ${dicas[i]}\nTentativas restantes: ${tentativas}\n\nQual é o teu palpite, ${nomeJogador}?`);

            if (entrada === null) {
                alert(`Saíste do jogo. ${nomeJogador}, a tua pontuação foi de ${pontuacaoTotal} pontos. Até à próxima! 👋`);
                return;
            }

            let palpite = entrada.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

            if (palpite === palavras[i]) {
                let pontosGanhos = tentativas * 10;
                pontuacaoTotal += pontosGanhos;
                placarEcra.innerText = `${nomeJogador} - Pontuação: ${pontuacaoTotal}`;

                alert(`Golo! ⚽ Muito bem, ${nomeJogador}! Ganhaste ${pontosGanhos} pontos!\n\nPalavra: ${palavras[i].toUpperCase()}`);
                acertou = true;
            } else {
                tentativas--; 
                if (tentativas > 0) {
                    alert("Na trave! Tenta de novo. ❌");
                } else {
                    alert(`Fim das oportunidades para esta palavra! A resposta era: ${palavras[i].toUpperCase()} 🏟️\nNão ganhaste pontos nesta ronda.`);
                }
            }
        }
    }

    alert(`Fim de jogo, ${nomeJogador}! 🏆\nA tua pontuação final foi: ${pontuacaoTotal} de 150 pontos possíveis!`);
}