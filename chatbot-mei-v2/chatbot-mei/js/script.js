// Variáveis de estado e dados globais
let lastTopic = localStorage.getItem('lastTopic') || null;
let studiedTopics = JSON.parse(localStorage.getItem('studiedTopics')) || [];
const totalTopics = 4; // Scrum, Kanban, Scrumban, Aplicação MEI

// Dados do Chatbot (RF04)
const chatbotData = {
    'scrum': {
        title: 'O que é Scrum',
        content: 'Scrum é um framework ágil para gerenciar projetos complexos. Ele se baseia em equipes pequenas, auto-organizadas e multifuncionais que trabalham em ciclos curtos e iterativos chamados Sprints. É ideal para projetos onde os requisitos mudam rapidamente.'
    },
    'kanban': {
        title: 'O que é Kanban',
        content: 'Kanban é um método visual de gerenciamento de fluxo de trabalho. Utiliza um quadro (físico ou digital) com colunas que representam os estágios do trabalho (ex: A Fazer, Fazendo, Feito). O foco é limitar o trabalho em progresso (WIP) e otimizar o fluxo, sendo muito visual e flexível.'
    },
    'scrumban': {
        title: 'O que é Scrumban',
        content: 'Scrumban é um híbrido que combina a estrutura do Scrum (como as reuniões diárias e o papel do Scrum Master) com a abordagem visual e focada no fluxo de trabalho do Kanban. É uma ótima opção para equipes que precisam de mais flexibilidade no fluxo de trabalho do que o Scrum puro permite.'
    },
    'aplicacao-mei': {
        title: 'Como aplicar no dia a dia do MEI',
        content: 'Para o MEI, a aplicação é simples: use o Kanban para visualizar suas tarefas (marketing, vendas, produção) e o Scrum para planejar o que será feito na semana (Sprint). O mais importante é a inspeção e adaptação constante para melhorar o seu processo de trabalho.'
    }
};

// --- Funções do Chatbot (RF04) ---

function addMessage(text, sender) {
    const chatMessages = document.getElementById('chat-messages');
    if (!chatMessages) return; // Apenas para a tela do chatbot

    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', `${sender}-message`);
    messageDiv.textContent = text;
    chatMessages.appendChild(messageDiv);
    // Rola para a mensagem mais recente
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addUserMessage(text) {
    addMessage(text, 'user');
}

function addBotMessage(text) {
    addMessage(text, 'bot');
}

function processUserMessage(message) {
    let botResponse = 'Desculpe, não entendi. Tente usar um dos botões de escolha rápida para começar a aprender!';
    const lowerCaseMessage = message.toLowerCase();
    let topicKey = null;

    // Se a mensagem for uma chave direta (vindo dos botões)
    if (chatbotData[message]) {
        topicKey = message;
    } else {
        // Se for uma mensagem digitada pelo usuário
        if (lowerCaseMessage.includes('scrum')) {
            topicKey = 'scrum';
        } else if (lowerCaseMessage.includes('kanban')) {
            topicKey = 'kanban';
        } else if (lowerCaseMessage.includes('scrumban')) {
            topicKey = 'scrumban';
        } else if (lowerCaseMessage.includes('aplicar') || lowerCaseMessage.includes('mei')) {
            topicKey = 'aplicacao-mei';
        }
    }

    if (topicKey && chatbotData[topicKey]) {
        const topic = chatbotData[topicKey];
        botResponse = `Você escolheu ${topic.title}. ${topic.content}`;
        updateStudiedTopics(topicKey);
    }

    // Adiciona a resposta do bot após um pequeno delay para simular processamento
    setTimeout(() => {
        addBotMessage(botResponse);
    }, 500);
}

// --- Lógica de Relatórios e Progresso (RF05) ---

function updateStudiedTopics(topicKey) {
    if (!studiedTopics.includes(topicKey)) {
        studiedTopics.push(topicKey);
        localStorage.setItem('studiedTopics', JSON.stringify(studiedTopics));
        localStorage.setItem('lastTopic', topicKey);
        lastTopic = topicKey;
    }
}

function updateReportsScreen() {
    // Garante que estamos na tela de relatórios
    if (!document.getElementById('progress-percentage')) return;

    const percentage = Math.round((studiedTopics.length / totalTopics) * 100);
    document.getElementById('progress-percentage').textContent = `${percentage}%`;
    document.getElementById('progress-bar').style.width = `${percentage}%`;

    const studiedTopicsList = document.getElementById('studied-topics');
    studiedTopicsList.innerHTML = ''; // Limpa a lista

    if (studiedTopics.length === 0) {
        studiedTopicsList.innerHTML = '<li>Nenhum tópico estudado ainda.</li>';
    } else {
        studiedTopics.forEach(key => {
            const topic = chatbotData[key];
            const li = document.createElement('li');
            li.textContent = topic.title;
            studiedTopicsList.appendChild(li);
        });
    }

    // Botão de Retomar Aprendizado
    const btnResume = document.getElementById('btn-resume-learning');
    if (btnResume) {
        if (lastTopic) {
            btnResume.classList.remove('hidden');
        } else {
            btnResume.classList.add('hidden');
        }
    }
}

// --- Lógica de Cookies (RF06) ---

function checkCookieConsent() {
    const consent = localStorage.getItem('cookieConsent');
    const banner = document.getElementById('cookie-banner');
    if (banner && consent !== 'accepted') {
        banner.classList.remove('hidden');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const btnAcceptCookies = document.getElementById('btn-accept-cookies');
    if (btnAcceptCookies) {
        btnAcceptCookies.addEventListener('click', () => {
            localStorage.setItem('cookieConsent', 'accepted');
            const banner = document.getElementById('cookie-banner');
            if (banner) {
                banner.classList.add('hidden');
            }
        });
    }

    // Inicializa a tela de relatórios se for a página correta
    if (document.title.includes('Relatórios')) {
        updateReportsScreen();
    }
});

// Exporta as funções necessárias para serem usadas nos scripts inline de cada HTML
window.addUserMessage = addUserMessage;
window.addBotMessage = addBotMessage;
window.processUserMessage = processUserMessage;
window.updateReportsScreen = updateReportsScreen;
window.checkCookieConsent = checkCookieConsent;
window.lastTopic = lastTopic;
window.chatbotData = chatbotData; // Exporta os dados do chatbot para uso em reports.html

