var teams = [];
var historyLog = [];

function onLoad() {
    atualizarPlacar();
    atualizarHistorico();
}

function limpar() {
    document.getElementById("placar-nome-equipe").value = "";
    document.getElementById("placar-pontos-equipe").value = "";
    document.getElementById("placar-pontos-equipe-atualizar").value = "";
}

function atualizarPlacar() {
    const placar = document.getElementById("placar-placar");
    placar.innerHTML = '';

    const tr0 = document.createElement("tr");
    const th_equipe = document.createElement("th");
    const th_points = document.createElement("th");

    th_equipe.innerHTML = "Equipe";
    th_points.innerHTML = "Pontuação";

    tr0.appendChild(th_equipe);
    tr0.appendChild(th_points);

    placar.appendChild(tr0);

    for (const team of teams) {
        const tr = document.createElement("tr");
        const td_name = document.createElement("td");
        const td_points = document.createElement("td");

        td_name.innerHTML = team.name;
        td_points.innerHTML = team.points;

        tr.appendChild(td_name);
        tr.appendChild(td_points);

        placar.appendChild(tr);
    }

    atualizarSelect();
}

function atualizarSelect() {
    const selecionarEquipes = document.getElementById("placar-selecionar-equipes");
    const selecionarEquipesRemove = document.getElementById("placar-selecionar-equipes-remover");
    selecionarEquipes.innerHTML = '';
    selecionarEquipesRemove.innerHTML = '';

    const disabledOption = document.createElement("option");
    disabledOption.value = "none";
    disabledOption.innerHTML = "Escolha uma equipe";
    disabledOption.disabled = true;
    disabledOption.selected = true;

    const disabledOption2 = document.createElement("option");
    disabledOption2.value = "none";
    disabledOption2.innerHTML = "Escolha uma equipe";
    disabledOption2.disabled = true;
    disabledOption2.selected = true;

    selecionarEquipes.appendChild(disabledOption);
    selecionarEquipesRemove.appendChild(disabledOption2);

    for (const team of teams) {
        const option = document.createElement("option");
        option.value = team.name;
        option.innerHTML = team.name;

        const option2 = document.createElement("option");
        option2.value = team.name;
        option2.innerHTML = team.name;

        selecionarEquipes.appendChild(option);
        selecionarEquipesRemove.appendChild(option2);
    }
}

function adicionarAoHistorico(mensagem) {
    const now = new Date();
    const timestamp = now.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit'
    });

    const logEntry = `${mensagem} - ${timestamp}`;

    historyLog.unshift(logEntry);

    if (historyLog.length > 5) {
        historyLog.pop();
    }

    atualizarHistorico();
}

function atualizarHistorico() {
    const historicoDiv = document.getElementById("placar-historico");
    historicoDiv.innerHTML = '';

    const h3 = document.createElement("h3");
    h3.innerHTML = "Histórico de Ações";
    historicoDiv.appendChild(h3);

    if (historyLog.length === 0) {
        const p = document.createElement("p");
        p.innerHTML = "Nenhuma ação registrada ainda.";

        historicoDiv.appendChild(p);
    } else {
        for (const entry of historyLog) {
            const p = document.createElement("p");
            p.innerHTML = entry;

            historicoDiv.appendChild(p);
        }
    }
}

function adicionarEquipe() {
    const teamName = document.getElementById("placar-nome-equipe").value;
    const teamPoints = document.getElementById("placar-pontos-equipe").value;

    if (teamName.trim().length === 0 || teamPoints.trim().length === 0) {
        window.alert("Falta colocar o resto das informações");
        return;
    }

    if (hasDuplicateName(teamName)) {
        window.alert("Esse time já existe!");
        return;
    }

    const pontosIniciais = parseInt(teamPoints);
    teams.push({ name: teamName, points: pontosIniciais });
    adicionarAoHistorico(`Equipe "${teamName}" adicionada com ${pontosIniciais} pontos.`);

    atualizarPlacar();
    limpar();
}

function atualizarEquipe(tipo) {
    const teamName = document.getElementById("placar-selecionar-equipes").value;
    const newPoints = document.getElementById("placar-pontos-equipe-atualizar").value;

    if (teamName.trim().length === 0 || newPoints.trim().length === 0) {
        window.alert("Falta colocar o resto das informações");
        return;
    }

    const pontosParaAtualizar = parseInt(newPoints);

    if (isNaN(pontosParaAtualizar)) {
        window.alert("Por favor, digite um número de pontos válido.");
        return;
    }

    const equipeEncontrada = teams.find(team => team.name === teamName);
    if (!equipeEncontrada) {
        window.alert("Equipe não encontrada no banco de dados!");
        return;
    }

    let points = equipeEncontrada.points;

    if (tipo === 'add') {
        points += pontosParaAtualizar;
        adicionarAoHistorico(`"${teamName}" ganhou +${pontosParaAtualizar} pontos.`);
    } else if (tipo === 'rem') {
        points -= pontosParaAtualizar;
        adicionarAoHistorico(`"${teamName}" perdeu -${pontosParaAtualizar} pontos.`);
    }

    equipeEncontrada.points = points;

    atualizarPlacar();
    limpar();
}

function removerEquipe() {
    const teamName = document.getElementById("placar-selecionar-equipes-remover").value;

    if (teamName === "none" || teamName.trim().length === 0) {
        window.alert("Por favor, selecione uma equipe para remover.");
        return;
    }

    teams = teams.filter(team => team.name !== teamName);
    adicionarAoHistorico(`Equipe "${teamName}" foi removida.`);

    atualizarPlacar();
    limpar();
}

function hasDuplicateName(name) {
    const fname = name.trim();
    let final = false;

    for (const team of teams) {
        if (team.name === fname) {
            final = true;
        }
    }

    return final;
}