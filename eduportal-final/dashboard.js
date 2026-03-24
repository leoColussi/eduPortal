// Lógica do EduPortal
function initPortal() {
    renderAgenda();
    renderBoletim();
}

function renderAgenda() {
    const agenda = [
        { date: '25/03', title: 'Prova de Matemática', desc: 'Conteúdo: Frações e Decimais' },
        { date: '27/03', title: 'Entrega de Trabalho', desc: 'Projeto de Ciências sobre Energia' },
        { date: '30/03', title: 'Simulado ENEM', desc: 'Primeiro dia - Humanas e Linguagens' }
    ];
    
    const list = document.getElementById('agenda-list');
    if (!list) return;
    list.innerHTML = agenda.map(item => `
        <li class="agenda-item">
            <div class="agenda-date">${item.date}</div>
            <div class="agenda-text">
                <h5>${item.title}</h5>
                <p>${item.desc}</p>
            </div>
        </li>
    `).join('');
}

function renderBoletim() {
    const notas = [
        { materia: 'Matemática', n1: 8.5, n2: 9.0, status: 'Aprovado' },
        { materia: 'Português', n1: 7.0, n2: 8.5, status: 'Aprovado' },
        { materia: 'Física', n1: 6.5, n2: 7.0, status: 'Em análise' },
        { materia: 'História', n1: 9.5, n2: 9.0, status: 'Aprovado' }
    ];
    
    const body = document.getElementById('boletim-body');
    if (!body) return;
    body.innerHTML = notas.map(n => `
        <tr>
            <td><strong>${n.materia}</strong></td>
            <td>${n.n1}</td>
            <td>${n.n2}</td>
            <td><span class="status-badge ${n.status === 'Aprovado' ? 'badge-ok' : 'badge-low'}">${n.status}</span></td>
        </tr>
    `).join('');
}

function showSection(sectionId) {
    const sections = ['home', 'notas', 'comunicados'];
    sections.forEach(s => {
        const sec = document.getElementById(`section-${s}`);
        const nav = document.getElementById(`nav-${s}`);
        if (sec) sec.classList.add('hidden');
        if (nav) nav.classList.remove('active');
    });

    const currentSec = document.getElementById(`section-${sectionId}`);
    const currentNav = document.getElementById(`nav-${sectionId}`);
    if (currentSec) currentSec.classList.remove('hidden');
    if (currentNav) currentNav.classList.add('active');
}
