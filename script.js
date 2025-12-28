// Tabela Pitagórica Oficial
const pythagoreanTable = {
    'A': 1, 'J': 1, 'S': 1,
    'B': 2, 'K': 2, 'T': 2,
    'C': 3, 'L': 3, 'U': 3,
    'D': 4, 'M': 4, 'V': 4,
    'E': 5, 'N': 5, 'W': 5,
    'F': 6, 'O': 6, 'X': 6,
    'G': 7, 'P': 7, 'Y': 7,
    'H': 8, 'Q': 8, 'Z': 8,
    'I': 9
};

const numerologyData = {
    1: { 
        title: "Pioneiro Alfa / Iniciador", 
        personal: "Pioneiro nato, criativo e determinado, com forte individualismo; lidera projetos inovadores, mas enfrenta desafios de paciência e teimosia. Lição kármica: aprender humildade em equipes.",
        compatibility: "3, 5, 7",
        personalCycle: "Início de novos projetos e afirmação da independência.",
        businessFocus: "Inovação disruptiva para tech startups, liderança solitária; evite burocracia. Exemplo: 'Apple' vibra pioneirismo.",
        businessRisk: "Risco de centralização e dificuldade em seguir ordens.",
        radar: [10, 8, 7, 5],
        riskLevel: "Laranja"
    },
    2: { 
        title: "Integrador / Suporte Diplomático", 
        personal: "Mediador sensível, intuitivo e cooperativo, excela em relacionamentos e artes diplomáticas; vulnerável a indecisão e hipersensibilidade.",
        compatibility: "2, 4, 6",
        personalCycle: "Busca por equilíbrio emocional e parcerias.",
        businessFocus: "Parcerias equilibradas em RH, advocacia ou e-commerce colaborativo; harmoniza fusões.",
        businessRisk: "Lentidão decisória e dependência de aprovação externa.",
        radar: [4, 6, 5, 9],
        riskLevel: "Verde"
    },
    3: { 
        title: "Comunicador / Criativo Expansivo", 
        personal: "Comunicador extrovertido, otimista e talentoso artisticamente, inspira multidões; risco de superficialidade e procrastinação.",
        compatibility: "1, 3, 5",
        personalCycle: "Fase de expressão, escrita e artes.",
        businessFocus: "Criatividade explosiva para marketing, mídia e moda; atrai celebridades.",
        businessRisk: "Gastos impulsivos e dispersão criativa (falta de foco).",
        radar: [6, 5, 10, 3],
        riskLevel: "Amarelo"
    },
    4: { 
        title: "Estruturador / Técnico Metódico", 
        personal: "Trabalhador metódico, leal e prático, constrói bases sólidas; pode ser rígido ou workaholic. Lição: flexibilidade ante mudanças.",
        compatibility: "2, 4, 8",
        personalCycle: "Construção de bases seguras e estabilidade.",
        businessFocus: "Estabilidade em construção, bancos e agro; constrói patrimônio duradouro. Lição: inovação além da rotina.",
        businessRisk: "Rigidez excessiva e resistência a mudanças bruscas.",
        radar: [5, 10, 3, 10],
        riskLevel: "Amarelo"
    },
    5: { 
        title: "Catalisador / Versátil Aventureiro", 
        personal: "Aventureiro versátil, carismático e adaptável, ama viagens e novidades; instável, impulsivo em vícios. Ciclo: liberdade responsável.",
        compatibility: "1, 3, 7",
        personalCycle: "Fase de mudanças, viagens e novas experiências.",
        businessFocus: "Dinamismo em turismo, apps e eventos; adapta crises em oportunidades.",
        businessRisk: "Alto risco de turnover se o trabalho for rotineiro.",
        radar: [7, 6, 9, 4],
        riskLevel: "Amarelo"
    },
    6: { 
        title: "Conciliador / Gestor Familiar", 
        personal: "Protetor familiar, responsável e harmonizador, ideal para ensino e cura; tende a martírio ou ciúme.",
        compatibility: "2, 3, 6, 9",
        personalCycle: "Foco em aconselhamento e harmonia do lar.",
        businessFocus: "Harmonia familiar para hotéis, clínicas e escolas; fideliza clientes.",
        businessRisk: "Sobrecarga ética e dificuldade em dar feedbacks duros.",
        radar: [7, 8, 6, 8],
        riskLevel: "Verde"
    },
    7: { 
        title: "Analista / Estrategista Espiritual", 
        personal: "Analítico espiritual, introspectivo e inventor, busca verdades profundas; isolado ou cético excessivo. Lição: confiança nos outros.",
        compatibility: "1, 5, 7",
        personalCycle: "Busca por conhecimento interno e especialização.",
        businessFocus: "Pesquisa profunda em consultorias tech, espiritualidade ou pharma; confidencialidade chave.",
        businessRisk: "Isolamento comercial e excesso de criticismo com a equipe.",
        radar: [5, 9, 6, 9],
        riskLevel: "Verde"
    },
    8: { 
        title: "Executivo / Realizador de Poder", 
        personal: "Ambicioso material, justo e organizado financeiramente, gerencia impérios; autoritário ou ganancioso. Ciclo: karma de poder ético.",
        compatibility: "4, 6, 8",
        personalCycle: "Colheita material e gestão de grandes ativos.",
        businessFocus: "Poder financeiro em investimentos, luxo e óleo; negocia grandes deals. Karma: integridade fiscal.",
        businessRisk: "Foco total em resultado, gerando pressão excessiva na equipe.",
        radar: [10, 10, 5, 7],
        riskLevel: "Laranja"
    },
    9: { 
        title: "Mentor / Humanitário Global", 
        personal: "Humanitário compassivo, visionário e generoso, fecha ciclos com sabedoria; dramático ou ressentido.",
        compatibility: "3, 6, 9",
        personalCycle: "Fase de encerramento de ciclos e filantropia.",
        businessFocus: "Impacto global em ONGs, eco e arte; inspira lealdade social.",
        businessRisk: "Risco de idealismo sem foco nos lucros imediatos.",
        radar: [8, 7, 8, 6],
        riskLevel: "Verde"
    },
    11: { 
        title: "Visionário / Inspirador Intuitivo", 
        personal: "Intuitivo visionário, canal espiritual e empático, guia massas com inspiração; ansiedade ou fanatismo como sombras. Potencial profético.",
        compatibility: "Especial",
        personalCycle: "Grounding da sensibilidade e liderança espiritual.",
        businessFocus: "Visão intuitiva para coachings, terapias e ONGs visionárias; atrai investidores espirituais.",
        businessRisk: "Dificuldade extrema em materializar e operacionalizar ideias.",
        radar: [8, 5, 10, 4],
        riskLevel: "Amarelo"
    },
    22: { 
        title: "Arquiteto / Realizador Master", 
        personal: "Mestre construtor, prático sonhador que ergue legados globais como pontes ou ONGs; pressão por perfeição leva a esgotamento.",
        compatibility: "Especial",
        personalCycle: "Manifestação coletiva de grandes obras.",
        businessFocus: "Projetos monumentais como infraestrutura sustentável ou redes globais; legado bilionário.",
        businessRisk: "Pressão por escala e risco de sobrecarga física.",
        radar: [10, 10, 7, 9],
        riskLevel: "Laranja"
    },
    33: { 
        title: "Curador / Cristo Cósmico", 
        personal: "Curador universal de amor incondicional, eleva humanidade via arte/educação; abnegação extrema causa sofrimento.",
        compatibility: "Especial",
        personalCycle: "Autoamor e serviço humanitário elevado.",
        businessFocus: "Missões elevadas em educação transformadora, saúde holística ou caridade; impacto massivo.",
        businessRisk: "Risco de esgotamento total por falta de limites.",
        radar: [6, 6, 9, 8],
        riskLevel: "Amarelo"
    }
};

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    try {
        const today = new Date().toISOString().split('T')[0];
        const analysisDateInput = document.getElementById('analysisDate');
        if (analysisDateInput) analysisDateInput.value = today;
        loadHistory();
    } catch (e) { console.error("Erro na inicialização:", e); }
});

function toggleAppMode() {
    const toggle = document.getElementById('modeToggle');
    const businessFields = document.getElementById('businessFields');
    const exportContainer = document.getElementById('exportContainer');
    const headerSlogan = document.getElementById('headerSlogan');
    
    if (toggle && businessFields && exportContainer && headerSlogan) {
        const isBusiness = toggle.checked;
        businessFields.style.display = isBusiness ? 'block' : 'none';
        exportContainer.style.display = isBusiness ? 'block' : 'none';
        headerSlogan.innerText = isBusiness ? 
            '"Transformando dados pitagóricos em indicadores de performance e risco empresarial"' : 
            '"Transformando dados pitagóricos em indicadores de autoconhecimento e evolução pessoal"';
    }
}

function toggleTheme() {
    document.body.classList.toggle('light-theme');
}

function normalizeText(text) {
    if (!text) return "";
    return text.toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Z]/g, "");
}

function reduceNumber(num, keepMasters = true) {
    if (keepMasters && [11, 22, 33].includes(num)) return num;
    if (num <= 9) return num;
    let sum = String(num).split('').reduce((a, b) => parseInt(a) + parseInt(b), 0);
    return reduceNumber(sum, keepMasters);
}

function calculateName(name, type = 'all') {
    const normalized = normalizeText(name);
    let sum = 0;
    const vowels = "AEIOU";
    for (let char of normalized) {
        if (pythagoreanTable[char]) {
            const val = pythagoreanTable[char];
            if (type === 'vowels' && vowels.includes(char)) sum += val;
            else if (type === 'consonants' && !vowels.includes(char)) sum += val;
            else if (type === 'all') sum += val;
        }
    }
    return reduceNumber(sum);
}

function calculateDate(dateStr) {
    if (!dateStr) return 0;
    const nums = dateStr.replace(/\D/g, '');
    let sum = nums.split('').reduce((a, b) => parseInt(a) + parseInt(b), 0);
    return reduceNumber(sum);
}

function calculateJobScore(destinyNum, role) {
    const matrix = {
        comercial: { ideal: [3, 5], compat: [1, 8], risk: [4, 7] },
        financeiro: { ideal: [4, 7, 8], compat: [8, 22], risk: [3, 5] },
        lideranca: { ideal: [1, 8, 9, 22], compat: [6, 9], risk: [2] },
        rh: { ideal: [2, 6], compat: [9, 3], risk: [1, 8] },
        criacao: { ideal: [3, 5, 11], compat: [1, 9], risk: [4, 8] }
    };
    const cfg = matrix[role] || matrix.comercial;
    if (cfg.ideal.includes(destinyNum)) return 100;
    if (cfg.compat.includes(destinyNum)) return 80;
    if (cfg.risk.includes(destinyNum)) return 45;
    return 70;
}

let radarChart = null;

function runAnalysis() {
    const nameInput = document.getElementById('fullName');
    const birthInput = document.getElementById('birthDate');
    const modeToggle = document.getElementById('modeToggle');
    const refYearSelect = document.getElementById('refYear');

    if (!nameInput || !birthInput || !modeToggle || !refYearSelect) return;

    const name = nameInput.value;
    const birth = birthInput.value;
    const isBusiness = modeToggle.checked;
    const refYear = parseInt(refYearSelect.value);

    if (!name || !birth) return alert("Por favor, preencha o nome e a data de nascimento.");

    const resultsDiv = document.getElementById('results');
    const dashDiv = document.getElementById('dashboard-container');
    if (!resultsDiv || !dashDiv) return;

    resultsDiv.innerHTML = '';
    dashDiv.innerHTML = '';

    const lifePath = calculateDate(birth);
    const destinyNum = calculateName(name, 'all');
    const soulNum = calculateName(name, 'vowels');
    const personaNum = calculateName(name, 'consonants');

    // Dashboard
    if (isBusiness) {
        const roleSelect = document.getElementById('jobRole');
        const role = roleSelect ? roleSelect.value : 'comercial';
        const score = calculateJobScore(destinyNum, role);
        const m = numerologyData[destinyNum] || numerologyData[1];
        const riskColor = m.riskLevel === 'Verde' ? 'risk-green' : (m.riskLevel === 'Amarelo' ? 'risk-yellow' : (m.riskLevel === 'Laranja' ? 'risk-orange' : 'risk-red'));
        
        dashDiv.innerHTML = `
            <div class="dashboard-grid">
                <div class="dash-card">
                    <span class="dash-label">Score de Fit Cultural</span>
                    <span class="dash-value">${score}%</span>
                    <div class="risk-bar-container"><div class="risk-bar risk-green" style="width:${score}%"></div></div>
                </div>
                <div class="dash-card">
                    <span class="dash-label">Nível de Risco Operacional</span>
                    <span class="dash-value" style="color: var(--${m.riskLevel === 'Verde' ? 'success' : 'warning'})">${m.riskLevel}</span>
                    <div class="risk-bar-container"><div class="risk-bar ${riskColor}" style="width:100%"></div></div>
                </div>
                <div class="dash-card">
                    <span class="dash-label">Mapa de Competências</span>
                    <div class="chart-container"><canvas id="radarChart"></canvas></div>
                </div>
            </div>
        `;
        setTimeout(() => renderRadar(m.radar), 100);
    } else {
        dashDiv.innerHTML = `
            <div class="dashboard-grid">
                <div class="dash-card">
                    <span class="dash-label">Vetor de Entrega</span>
                    <span class="dash-value">${destinyNum}</span>
                </div>
                <div class="dash-card">
                    <span class="dash-label">Missão de Vida</span>
                    <span class="dash-value">${lifePath}</span>
                </div>
            </div>
        `;
    }

    // Cards
    if (isBusiness) {
        addResultCard("Vetor de Entrega Profissional", destinyNum, "B2B");
        addResultCard("Fator de Engajamento Interno", soulNum, "B2B");
        addResultCard("Gargalos Operacionais", reduceNumber(lifePath + destinyNum), "B2B");
    } else {
        addResultCard("Essência da Alma", soulNum, "Pessoal");
        addResultCard("Missão de Vida", lifePath, "Pessoal");
        addResultCard("Desafios de Ciclo", reduceNumber(lifePath + destinyNum), "Pessoal");
    }

    // Previsão Anual
    const birthD = new Date(birth);
    const bDay = birthD.getUTCDate();
    const bMonth = birthD.getUTCMonth() + 1;
    const personalYear = reduceNumber(bDay + bMonth + refYear, false);
    addForecastCard(personalYear, refYear, isBusiness);

    saveToHistory(name, birth);
}

function addResultCard(title, num, mode) {
    const resultsDiv = document.getElementById('results');
    const m = numerologyData[num] || numerologyData[1];
    const card = document.createElement('div');
    card.className = 'result-card';
    
    let content = mode === "B2B" ? `
        <div class="detail-grid">
            <div class="detail-item"><strong>🎯 Foco Corporativo</strong>${m.businessFocus}</div>
            <div class="detail-item"><strong>⚠️ Risco de Gestão</strong>${m.businessRisk}</div>
        </div>
    ` : `
        <div class="detail-grid">
            <div class="detail-item"><strong>👤 Perfil Pessoal</strong>${m.personal}</div>
            <div class="detail-item"><strong>🤝 Compatibilidade</strong>${m.compatibility}</div>
            <div class="detail-item"><strong>🔄 Ciclo Pessoal</strong>${m.personalCycle}</div>
        </div>
    `;

    card.innerHTML = `
        <div class="result-header" onclick="this.parentElement.classList.toggle('active')">
            <h3>
                <span class="number-badge">${num}</span> 
                <div style="display:flex; flex-direction:column; gap:4px;">
                    <span>${title}</span>
                    <span style="font-size:0.75rem; color:var(--text-muted); font-weight:400;">${m.title}</span>
                </div>
            </h3>
            <i class="fas fa-chevron-down"></i>
        </div>
        <div class="result-content">${content}</div>
    `;
    resultsDiv.appendChild(card);
}

function addForecastCard(py, year, isBusiness) {
    const resultsDiv = document.getElementById('results');
    const data = numerologyData[py] || numerologyData[1];
    const card = document.createElement('div');
    card.className = 'result-card active';
    card.innerHTML = `
        <div class="result-header">
            <h3><i class="fas fa-calendar-alt"></i> Tendência para o Ano ${year} (Ano Pessoal ${py})</h3>
        </div>
        <div class="result-content" style="max-height:none;">
            <p><strong>${isBusiness ? 'Foco Corporativo' : 'Foco Pessoal'}:</strong> ${isBusiness ? data.businessFocus : data.personal}</p>
            <div class="risk-box" style="margin-top:15px; background:rgba(212,175,55,0.1); border-color:var(--gold);">
                <strong>⚠️ Alerta Estratégico:</strong> ${isBusiness ? data.businessRisk : data.personalCycle}
            </div>
        </div>
    `;
    resultsDiv.appendChild(card);
}

function renderRadar(data) {
    const canvas = document.getElementById('radarChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (radarChart) radarChart.destroy();
    radarChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Liderança', 'Execução', 'Criatividade', 'Estabilidade'],
            datasets: [{
                label: 'Perfil',
                data: data,
                backgroundColor: 'rgba(212, 175, 55, 0.2)',
                borderColor: '#d4af37',
                pointBackgroundColor: '#d4af37'
            }]
        },
        options: {
            scales: { r: { beginAtZero: true, max: 10, ticks: { display: false }, grid: { color: 'rgba(255,255,255,0.1)' } } },
            plugins: { legend: { display: false } }
        }
    });
}

function exportDossie() {
    window.print();
}

function saveToHistory(name, birth) {
    try {
        let history = JSON.parse(localStorage.getItem('numerai_history') || '[]');
        const entry = { name, birth, date: new Date().toLocaleDateString() };
        history = history.filter(h => h.name !== name);
        history.unshift(entry);
        if (history.length > 10) history.pop();
        localStorage.setItem('numerai_history', JSON.stringify(history));
        loadHistory();
    } catch (e) {}
}

function loadHistory() {
    const history = JSON.parse(localStorage.getItem('numerai_history') || '[]');
    const list = document.getElementById('historyList');
    const card = document.getElementById('historyCard');
    if (list && card) {
        if (history.length > 0) {
            card.style.display = 'block';
            list.innerHTML = history.map(h => `
                <div class="history-item" onclick="fillFromHistory('${h.name}', '${h.birth}')">
                    <span><strong>${h.name}</strong></span>
                    <span style="opacity:0.6">${h.date}</span>
                </div>
            `).join('');
        } else {
            card.style.display = 'none';
        }
    }
}

function fillFromHistory(name, birth) {
    const nameInput = document.getElementById('fullName');
    const birthInput = document.getElementById('birthDate');
    if (nameInput && birthInput) {
        nameInput.value = name;
        birthInput.value = birth;
        runAnalysis();
    }
}

function shareResults() {
    alert("Link de compartilhamento gerado!");
}