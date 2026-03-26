// Lógica do Dashboard EduPortal Pro v1.2
function initPortal() {
    renderAgenda();
    renderSubjects();
    renderTasksDetailed();
    renderCourseSubjects();
    renderFinanceTable();
    renderRequestsList();
    updateTaskCount();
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

function renderCourseSubjects() {
    const subjects = [
        { name: 'Algoritmos e Estrutura de Dados', code: 'ENG102', grade: '8.5', status: 'Aprovado' },
        { name: 'Cálculo Diferencial e Integral I', code: 'MAT050', grade: '7.0', status: 'Aprovado' },
        { name: 'Engenharia de Requisitos', code: 'ENG105', grade: '9.2', status: 'Aprovado' },
        { name: 'Banco de Dados I', code: 'ENG110', grade: '---', status: 'Em Curso' },
        { name: 'Sistemas Operacionais', code: 'ENG115', grade: '---', status: 'Em Curso' }
    ];

    const container = document.getElementById('course-subjects-container');
    if (!container) return;

    container.innerHTML = subjects.map(s => `
        <div class="course-subject-item">
            <div class="subj-info">
                <h5>${s.name}</h5>
                <p>Código: ${s.code} • ${s.status}</p>
            </div>
            <div class="subj-grade">${s.grade}</div>
        </div>
    `).join('');
}

function renderFinanceTable() {
    const data = [
        { ref: 'Março/2026', due: '10/03/2026', val: 'R$ 850,00', status: 'paid', label: 'Pago' },
        { ref: 'Abril/2026', due: '10/04/2026', val: 'R$ 850,00', status: 'pending', label: 'Em aberto' },
        { ref: 'Maio/2026', due: '10/05/2026', val: 'R$ 850,00', status: 'pending', label: 'A vencer' }
    ];

    const tbody = document.getElementById('finance-table-body');
    if (!tbody) return;

    tbody.innerHTML = data.map(d => `
        <tr>
            <td>${d.ref}</td>
            <td>${d.due}</td>
            <td>${d.val}</td>
            <td><span class="status-badge ${d.status}">${d.label}</span></td>
            <td><button class="btn-action"><i class="fas fa-barcode"></i> Boleto</button></td>
        </tr>
    `).join('');
}

function renderRequestsList() {
    const requests = [
        { title: 'Aproveitamento de Disciplina', date: '15/03/2026', status: 'analise', label: 'Em Análise' },
        { title: 'Solicitação de Carteirinha', date: '10/03/2026', status: 'concluido', label: 'Concluído' },
        { title: 'Declaração de Matrícula', date: '05/03/2026', status: 'concluido', label: 'Concluído' }
    ];

    const container = document.getElementById('requests-list');
    if (!container) return;

    container.innerHTML = requests.map(r => `
        <div class="request-item">
            <div class="req-info">
                <h5>${r.title}</h5>
                <span>Protocolo: #${Math.floor(Math.random() * 100000)} • ${r.date}</span>
            </div>
            <span class="req-status ${r.status}">${r.label}</span>
        </div>
    `).join('');
}

function simulateDocIssue(docName) {
    alert(`Solicitação de "${docName}" enviada com sucesso!\n\nO documento estará disponível para download na aba "Minhas Solicitações" em até 24 horas.`);
}

function renderSubjects() {
    const subjects = [
        { name: 'Algoritmos e Programação', teacher: 'Prof. Ricardo Santos', tasks: 2, progress: 80, color: '#2563eb' },
        { name: 'Cálculo Diferencial', teacher: 'Prof. Maria Oliveira', tasks: 1, progress: 45, color: '#8b5cf6' },
        { name: 'Engenharia de Requisitos', teacher: 'Prof. Carlos Lima', tasks: 0, progress: 90, color: '#10b981' },
        { name: 'Banco de Dados', teacher: 'Prof. Ana Costa', tasks: 3, progress: 30, color: '#f59e0b' }
    ];

    const container = document.getElementById('subjects-container');
    if (!container) return;

    container.innerHTML = subjects.map(s => `
        <div class="subject-card">
            <div class="subject-header" style="background: ${s.color}"></div>
            <div class="subject-body">
                <h4>${s.name}</h4>
                <p>${s.teacher}</p>
                <div class="progress-bar-bg" style="height: 6px; background: #f1f5f9; border-radius: 3px; margin-bottom: 0.5rem; overflow: hidden;">
                    <div class="progress-bar-fill" style="width: ${s.progress}%; height: 100%; background: ${s.color}"></div>
                </div>
                <div style="display: flex; justify-content: space-between; font-size: 0.7rem; font-weight: 700; color: #64748b;">
                    <span>Progresso</span>
                    <span>${s.progress}%</span>
                </div>
            </div>
            <div class="subject-footer">
                <div class="subject-stats">
                    <span><i class="fas fa-tasks"></i> ${s.tasks} Tarefas</span>
                </div>
                <button class="btn-text" style="font-size: 0.75rem; color: var(--edu-primary); background: none; border: none; font-weight: 700; cursor: pointer;">Acessar</button>
            </div>
        </div>
    `).join('');
}

function renderTasksDetailed() {
    const tasks = [
        { title: 'Implementação de Pilhas em C', subject: 'Algoritmos', due: 'Hoje', status: 'pending', urgent: true },
        { title: 'Lista de Exercícios - Derivadas', subject: 'Cálculo', due: 'Amanhã', status: 'pending', urgent: false },
        { title: 'Diagrama de Casos de Uso', subject: 'Engenharia de Requisitos', due: '28/03', status: 'completed', urgent: false },
        { title: 'Modelo Entidade Relacionamento', subject: 'Banco de Dados', due: '30/03', status: 'pending', urgent: false }
    ];

    const container = document.getElementById('tasks-list-detailed');
    if (!container) return;

    container.innerHTML = tasks.map(t => `
        <div class="task-item-detailed">
            <div class="task-main-info">
                <div class="task-icon-bg">
                    <i class="fas ${t.status === 'completed' ? 'fa-check-circle' : 'fa-file-code'}"></i>
                </div>
                <div class="task-text">
                    <h5>${t.title}</h5>
                    <span>${t.subject}</span>
                </div>
            </div>
            <div class="task-status-area">
                <span class="due-date ${t.urgent ? 'urgent' : ''}">${t.due}</span>
                <span class="status-pill ${t.status}">${t.status === 'completed' ? 'Concluída' : 'Pendente'}</span>
                <button class="btn-text" style="background: none; border: none; color: #64748b; cursor: pointer;"><i class="fas fa-ellipsis-v"></i></button>
            </div>
        </div>
    `).join('');
}

function updateTaskCount() {
    const countEl = document.getElementById('task-count');
    if (countEl) countEl.textContent = '3';
}

function showSection(sectionId) {
    const sections = ['home', 'curso', 'financeiro', 'secretaria', 'solicitacoes', 'tarefas'];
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
