const desktop = document.getElementById('desktop');
const windowLayer = document.getElementById('windowLayer');
const taskbarApps = document.getElementById('taskbarApps');
const startButton = document.getElementById('startButton');
const startMenu = document.getElementById('startMenu');
const contextMenu = document.getElementById('contextMenu');

let topZ = 100;
let cascade = 0;
const openWindows = new Map();

let obCurrentTrackIdx = 0;
let obIsPlaying = true;
let obIntervalTime = null;
let obSeconds = 102;

const icons = {
  about: 'fa-solid fa-user',
  projects: 'fa-solid fa-folder-open',
  social: 'fa-solid fa-address-book',
  vscode: 'fa-solid fa-code',
  cmd: 'fa-solid fa-terminal',
  trash: 'fa-solid fa-trash-can',
  calc: 'fa-solid fa-calculator'
};

const appIconImages = {
  about: 'assets/vista_pc_1.ico',
  projects: 'assets/explorer.ico',
  social: 'assets/vista_messenger.ico',
  vscode: 'assets/vs-removebg-preview.png',
  cmd: 'assets/cmd-removebg-preview.png',
  trash: 'assets/trash-icon.png',
  calc: 'assets/calculator-icon.png'
};

const apps = {
  calc: {
    title: 'Calculadora',
    status: 'Use também o teclado',
    bodyClass: 'calc-body',
    content: `<nav class="calc-menu"><button type="button" data-menu="view">Exibir</button><button type="button" data-menu="copy">Editar (copiar)</button><button type="button" data-menu="help">Ajuda</button></nav>
      <div class="calc-display"><small data-history></small><output data-display>0</output></div>
      <div class="calc-keys"><button type="button" data-key="mc">MC</button><button type="button" data-key="mr">MR</button><button type="button" data-key="ms">MS</button><button type="button" data-key="m+">M+</button><button type="button" data-key="m-">M-</button><button type="button" data-key="back">←</button><button type="button" data-key="ce">CE</button><button type="button" data-key="c">C</button><button type="button" data-key="neg">±</button><button type="button" data-key="sqrt">√</button><button type="button" data-key="7">7</button><button type="button" data-key="8">8</button><button type="button" data-key="9">9</button><button type="button" data-key="/">/</button><button type="button" data-key="%">%</button><button type="button" data-key="4">4</button><button type="button" data-key="5">5</button><button type="button" data-key="6">6</button><button type="button" data-key="*">*</button><button type="button" data-key="inv">1/x</button><button type="button" data-key="1">1</button><button type="button" data-key="2">2</button><button type="button" data-key="3">3</button><button type="button" data-key="-">-</button><button type="button" data-key="=">=</button><button type="button" data-key="0">0</button><button type="button" data-key=".">,</button><button type="button" data-key="+">+</button></div>`
  },
  about: {
    title: 'Sobre Mim',
    status: 'Mateus Rodrigues // Web Developer',
    bodyClass: 'ob-window-body',
    content: `
      <div class="goth">

        <section class="goth-panel goth-p1">
          <div class="goth-oval"><img src="assets/download20260500235506.png" alt="Mateus Rodrigues"></div>
          <div class="goth-box">
            <h2 class="goth-name">Mateus Rodrigues</h2>
            <span class="goth-role">Web Developer</span>
            <p><span class="goth-cap">M</span>ateus é desenvolvedor web full-stack de São Paulo. Gosta de transformar ideias complexas em interfaces rápidas, limpas e com identidade. Aprendeu a programar jogando no Xbox e desmontando como a web funciona por dentro.</p>
          </div>
        </section>

        <section class="goth-panel goth-p2">
          <article class="goth-item"><p><span class="goth-cap">S</span>e a vida te der limões, não reclame. Use como combustível e construa algo tão grande que ninguém veja a dificuldade, só o que você criou.</p></article>
          <article class="goth-item"><p><span class="goth-cap">I</span>nterfaces do Xbox e dos anos 2000 me ensinaram o valor de uma experiência imersiva que responde rápido.</p></article>
          <article class="goth-item"><p><span class="goth-cap">H</span>ardware clássico e teclados mecânicos me fascinam, assim como entender como processador, memória e código conversam.</p></article>
        </section>

        <section class="goth-panel goth-p3">
          <div class="goth-col">
            <article class="goth-item"><p><span class="goth-cap">T</span>rabalho com HTML5, CSS3, JavaScript, PHP, MySQL e C++.</p></article>
            <article class="goth-item"><p><span class="goth-cap">E</span>studo agora React, Node.js e Python.</p></article>
            <article class="goth-item"><p><span class="goth-cap">U</span>so VS Code, Visual Studio, Git, GitHub, Arduino e Composer.</p></article>
            <article class="goth-item"><p><span class="goth-cap">B</span>lender e Inkscape cuidam do design e do 3D.</p></article>
          </div>
          <aside class="goth-log">
            <h3>Trajetória</h3>
            <ol>
              <li><b>I</b> Primeiros passos em HTML, CSS, JavaScript e C++.</li>
              <li><b>II</b> Sistemas reais com autenticação e bancos relacionais.</li>
              <li><b>III</b> Portfólio interativo e projetos full-stack.</li>
              <li><b>IV</b> Próxima missão: colaborar em projetos de alto impacto.</li>
            </ol>
          </aside>
        </section>

      </div>
    `
  },
  projects: {
    title: 'Projetos — Windows Explorer',
    status: '1 projeto selecionado',
    content: `
      <div class="explorer-toolbar">
        <button type="button"><i class="fa-solid fa-arrow-left"></i> Voltar</button>
        <button type="button"><i class="fa-solid fa-layer-group"></i> Organizar</button>
        <button type="button"><i class="fa-solid fa-list"></i> Exibições</button>
      </div>
      <div class="project-list">
        ${project('Chess // Jogo de Xadrez JS', 'Recriação interativa de Xadrez baseado nas regras oficiais e validação de movimentos.', 'https://mateusrmelo-collab.github.io/Chess/')}
      </div>`
  },
  social: {
    title: 'Redes Sociais & Contato',
    status: '3 conexões ativas',
    content: `
      <div class="social-grid">
        ${social('fa-github', 'GitHub', 'Acesse meus repositórios, códigos-fonte e estudos diários.', 'https://github.com/mateusrmelo-collab')}
        ${social('fa-instagram', 'Instagram', 'Bastidores do dia a dia, tecnologia, setups e vivências.', 'https://www.instagram.com/im_still_alive63/')}
        ${social('fa-linkedin', 'LinkedIn', 'Conexões profissionais, currículo completo e experiências técnicas.', '#')}
      </div>`
  },
  vscode: {
    title: 'Visual Studio Code — Portfólio Workspace',
    status: 'Ln 1, Col 1    UTF-8    HTML    Workspace Técnico',
    bodyClass: 'vscode-body',
    content: `
      <aside class="vscode-activity">
        <i class="fa-regular fa-file" title="Explorer"></i>
        <i class="fa-solid fa-magnifying-glass" title="Pesquisar"></i>
        <i class="fa-solid fa-code-branch" title="Controle de Código-Fonte"></i>
        <i class="fa-solid fa-bug" title="Executar e Depurar"></i>
        <i class="fa-solid fa-cubes" title="Extensões"></i>
      </aside>

      <aside class="vscode-explorer">
        <strong>EXPLORER</strong>
        <div class="explorer-folder">▾ PORTFOLIO_WORKSPACE</div>
        <div class="vscode-file active" data-file="html"><i class="devicon-html5-plain colored"></i> index.html</div>
        <div class="vscode-file" data-file="css"><i class="devicon-css3-plain colored"></i> style.css</div>
        <div class="vscode-file" data-file="js"><i class="devicon-javascript-plain colored"></i> script.js</div>
      </aside>

      <section class="vscode-editor">
        <div class="vscode-tabs">
          <div class="vscode-tab active" data-file="html"><i class="devicon-html5-plain colored"></i> index.html</div>
          <div class="vscode-tab" data-file="css"><i class="devicon-css3-plain colored"></i> style.css</div>
          <div class="vscode-tab" data-file="js"><i class="devicon-javascript-plain colored"></i> script.js</div>
        </div>
        <pre class="vscode-code" data-editor><span class="code-blue">&lt;!DOCTYPE html&gt;</span>
<span class="code-blue">&lt;html</span> lang=<span class="code-orange">"pt-BR"</span><span class="code-blue">&gt;</span>
<span class="code-blue">&lt;head&gt;</span>
  <span class="code-blue">&lt;meta</span> charset=<span class="code-orange">"UTF-8"</span><span class="code-blue">&gt;</span>
  <span class="code-blue">&lt;title&gt;</span>Mateus Rodrigues // Portfólio<span class="code-blue">&lt;/title&gt;</span>
  <span class="code-blue">&lt;link</span> rel=<span class="code-orange">"stylesheet"</span> href=<span class="code-orange">"style.css"</span><span class="code-blue">&gt;</span>
<span class="code-blue">&lt;/head&gt;</span>
<span class="code-blue">&lt;body&gt;</span>
  <span class="code-blue">&lt;main</span> class=<span class="code-orange">"desktop-os"</span><span class="code-blue">&gt;</span>
    <span class="code-blue">&lt;h1&gt;</span>Mateus Rodrigues<span class="code-blue">&lt;/h1&gt;</span>
    <span class="code-blue">&lt;p&gt;</span>
      Desenvolvedor Web apaixonado por criar interfaces rápidas,
      com arquitetura limpa e alta identidade visual.
    <span class="code-blue">&lt;/p&gt;</span>
  <span class="code-blue">&lt;/main&gt;</span>
<span class="code-blue">&lt;/body&gt;</span>
<span class="code-blue">&lt;/html&gt;</span></pre>
      </section>
    `
  },
  cmd: {
    title: 'Prompt de Comando',
    status: 'Digite help para ver os comandos ou xbox para surpresa',
    bodyClass: 'cmd-body',
    content: `<div class="cmd-output">Microsoft Windows [versão 6.0.6002]
Copyright (c) Microsoft Corporation. Todos os direitos reservados.

Digite <b>help</b> para listar os comandos. Digite <b>xbox</b> para abrir o console verde.
</div><div class="cmd-line"><span class="cmd-prompt">C:\\Users\\Mateus&gt;</span><input class="cmd-input" aria-label="Comando" autocomplete="off" spellcheck="false"></div>`
  },
  trash: {
    title: 'Lixeira',
    status: '0 itens',
    content: `<div class="explorer-toolbar"><button type="button" data-empty-trash><i class="fa-regular fa-trash-can"></i> Esvaziar Lixeira</button><button type="button"><i class="fa-solid fa-layer-group"></i> Organizar</button></div><div class="trash-empty"><div><i class="fa-regular fa-trash-can"></i><p>A Lixeira está vazia.</p></div></div>`
  }
};

const vsCodeFiles = {
  html: {
    status: 'Ln 1, Col 1    UTF-8    HTML    Workspace Técnico',
    code: `<span class="code-blue">&lt;!DOCTYPE html&gt;</span>
<span class="code-blue">&lt;html</span> lang=<span class="code-orange">"pt-BR"</span><span class="code-blue">&gt;</span>
<span class="code-blue">&lt;head&gt;</span>
  <span class="code-blue">&lt;meta</span> charset=<span class="code-orange">"UTF-8"</span><span class="code-blue">&gt;</span>
  <span class="code-blue">&lt;title&gt;</span>Mateus Rodrigues // Web Developer<span class="code-blue">&lt;/title&gt;</span>
<span class="code-blue">&lt;/head&gt;</span>
<span class="code-blue">&lt;body&gt;</span>
  <span class="code-blue">&lt;header</span> class=<span class="code-orange">"hero-banner"</span><span class="code-blue">&gt;</span>
    <span class="code-blue">&lt;h1&gt;</span>Mateus Rodrigues<span class="code-blue">&lt;/h1&gt;</span>
    <span class="code-blue">&lt;span</span> class=<span class="code-orange">"badge"</span><span class="code-blue">&gt;</span>FULL STACK DEVELOPER<span class="code-blue">&lt;/span&gt;</span>
  <span class="code-blue">&lt;/header&gt;</span>
<span class="code-blue">&lt;/body&gt;</span>
<span class="code-blue">&lt;/html&gt;</span>`
  },
  css: {
    status: 'Ln 42, Col 12    UTF-8    CSS    Interface Styles',
    code: `<span class="code-orange">.xbox-myspace-container</span> {
  <span class="code-blue">background</span>: <span class="code-yellow">#11161d</span>;
  <span class="code-blue">color</span>: <span class="code-yellow">#e2f1ff</span>;
  <span class="code-blue">font-family</span>: <span class="code-yellow">'Segoe UI', Tahoma, sans-serif</span>;
  <span class="code-blue">border-top</span>: <span class="code-yellow">3px solid #107c10</span>;
}

<span class="code-orange">.myspace-music-player</span> {
  <span class="code-blue">background</span>: <span class="code-yellow">linear-gradient(180deg, #1f2a3a, #131a24)</span>;
  <span class="code-blue">border-left</span>: <span class="code-yellow">3px solid #39ff14</span>;
  <span class="code-blue">padding</span>: <span class="code-yellow">14px</span>;
}`
  },
  js: {
    status: 'Ln 18, Col 5    UTF-8    JavaScript    Winamp & Media Logic',
    code: `<span class="code-blue">function</span> <span class="code-yellow">obPlayerAction</span>(<span class="code-orange">action</span>) {
  <span class="code-blue">if</span> (action === <span class="code-orange">'toggle'</span>) {
    obIsPlaying = !obIsPlaying;
    <span class="code-blue">const</span> visualizer = document.getElementById(<span class="code-orange">'obVisualizer'</span>);
    visualizer.classList.toggle(<span class="code-orange">'active'</span>, obIsPlaying);
  } <span class="code-blue">else if</span> (action === <span class="code-orange">'next'</span>) {
    obCurrentTrackIdx = (obCurrentTrackIdx + <span class="code-yellow">1</span>) % obTracks.length;
    updateWinampDisplay();
  }
}`
  }
};

function project(title, description, url) {
  return `<article class="project-card"><h3>${title}</h3><p>${description}</p><a class="project-btn" href="${url}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-up-right-from-square"></i>Abrir Projeto</a></article>`;
}

function social(icon, title, description, url) {
  return `<article class="social-card"><h3><i class="fa-brands ${icon}"></i> ${title}</h3><p>${description}</p><a class="social-button" href="${url}" ${url === '#' ? '' : 'target="_blank" rel="noopener noreferrer"'}><i class="fa-solid fa-link"></i> Abrir ${title}</a></article>`;
}

function obSwitchTab(tabId, btnEl) {
  const win = btnEl.closest('.vista-window');
  if (!win) return;
  win.querySelectorAll('.blade-btn').forEach(b => b.classList.remove('active'));
  win.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
  btnEl.classList.add('active');
  const targetPane = win.querySelector(`#ob-tab-${tabId}`);
  if (targetPane) targetPane.classList.add('active');
}

function obAddComment(event) {
  event.preventDefault();
  const nameInput = document.getElementById('obCommentName');
  const avatarInput = document.getElementById('obCommentAvatar');
  const textInput = document.getElementById('obCommentText');
  const listEl = document.getElementById('obCommentsList');
  if (!nameInput || !textInput || !listEl) return false;

  const name = nameInput.value.trim();
  const avatarUrl = avatarInput ? avatarInput.value.trim() : '';
  const text = textInput.value.trim();
  if (!name || !text) return false;

  const now = new Date();
  const timeStr = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  const article = document.createElement('article');
  article.className = 'myspace-comment-item new-post';

  let avatarHtml = `<div class="avatar-circle dev-new"><i class="fa-solid fa-user-check"></i></div>`;
  if (avatarUrl) {
    avatarHtml = `
      <img src="${escapeHtml(avatarUrl)}" alt="${escapeHtml(name)}" class="comment-avatar-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='grid'">
      <div class="avatar-circle dev-new" style="display:none"><i class="fa-solid fa-user-check"></i></div>
    `;
  }

  article.innerHTML = `
    <div class="comment-author-img">
      ${avatarHtml}
      <span class="author-name">${escapeHtml(name)}</span>
    </div>
    <div class="comment-content">
      <div class="comment-meta">Postado agora às ${timeStr} <span>• Online</span></div>
      <p>${escapeHtml(text)}</p>
    </div>
  `;

  listEl.insertBefore(article, listEl.firstChild);
  nameInput.value = '';
  if (avatarInput) avatarInput.value = '';
  textInput.value = '';
  return false;
}

function obPlayerAction(action) {
  if (action === 'toggle') {
    obIsPlaying = !obIsPlaying;
    const btn = document.getElementById('obPlayBtn');
    const vis = document.getElementById('obVisualizer');
    if (btn) btn.innerHTML = obIsPlaying ? '<i class="fa-solid fa-pause"></i>' : '<i class="fa-solid fa-play"></i>';
    if (vis) vis.classList.toggle('active', obIsPlaying);
  } else if (action === 'next') {
    obCurrentTrackIdx = (obCurrentTrackIdx + 1) % obTracks.length;
    obSeconds = 0;
    obUpdatePlayerUI();
  } else if (action === 'prev') {
    obCurrentTrackIdx = (obCurrentTrackIdx - 1 + obTracks.length) % obTracks.length;
    obSeconds = 0;
    obUpdatePlayerUI();
  } else if (action === 'shuffle') {
    obCurrentTrackIdx = Math.floor(Math.random() * obTracks.length);
    obSeconds = 0;
    obUpdatePlayerUI();
  }
}

function obPlayerSelectTrack(idx) {
  obCurrentTrackIdx = idx;
  obSeconds = 0;
  obIsPlaying = true;
  obUpdatePlayerUI();
}

function obUpdatePlayerUI() {
  const track = obTracks[obCurrentTrackIdx];
  const nameEl = document.getElementById('obTrackName');
  const specEl = document.getElementById('obSpecText');
  const selectEl = document.getElementById('obPlaylistSelect');
  const btn = document.getElementById('obPlayBtn');
  const vis = document.getElementById('obVisualizer');

  if (nameEl) nameEl.textContent = track.title;
  if (specEl) specEl.textContent = track.spec;
  if (selectEl) selectEl.value = obCurrentTrackIdx;
  if (btn) btn.innerHTML = '<i class="fa-solid fa-pause"></i>';
  if (vis && !vis.classList.contains('active')) vis.classList.add('active');
}

function openApp(appId) {
  const existing = openWindows.get(appId);
  if (existing) {
    existing.window.classList.remove('minimized', 'closed');
    existing.task.classList.remove('minimized');
    focusWindow(existing.window);
    if (appId === 'cmd') setTimeout(() => existing.window.querySelector('.cmd-input')?.focus(), 0);
    startMenu.classList.remove('active');
    return;
  }

  const app = apps[appId];
  if (!app) return;
  const win = document.createElement('article');
  win.className = 'vista-window';
  win.dataset.app = appId;

  if (appId === 'about') {
    win.classList.add('window-about-ob');
  }

  if (!isTouchLayout()) {
    const maxLeft = Math.max(10, desktop.clientWidth - (appId === 'about' ? 760 : 610));
    const maxTop = Math.max(10, desktop.clientHeight - (appId === 'about' ? 620 : 450));
    win.style.left = `${Math.min(130 + (cascade % 6) * 32, maxLeft)}px`;
    win.style.top = `${Math.min(25 + (cascade % 6) * 28, maxTop)}px`;
    cascade++;
  }

  win.innerHTML = `
    <header class="window-titlebar">
      <div class="window-title">
        <img src="${appIconImages[appId] || ''}" alt="" class="titlebar-app-icon" onerror="this.style.display='none'; this.nextElementSibling.style.display='inline-block'">
        <i class="${icons[appId]}" style="display:none"></i>
        <span>${app.title}</span>
      </div>
      <div class="window-controls">
        <button class="window-control minimize" type="button" aria-label="Minimizar">—</button>
        <button class="window-control maximize" type="button" aria-label="Maximizar">□</button>
        <button class="window-control close" type="button" aria-label="Fechar">✕</button>
      </div>
    </header>
    <div class="window-body ${app.bodyClass || ''}">${app.content}</div>
    <footer class="window-statusbar">${app.status}</footer>`;

  windowLayer.appendChild(win);

  const task = document.createElement('button');
  task.className = 'task-item';
  task.type = 'button';
  task.innerHTML = `
    <img src="${appIconImages[appId] || ''}" alt="" class="taskbar-app-icon" onerror="this.style.display='none'; this.nextElementSibling.style.display='inline-block'">
    <i class="${icons[appId]}" style="display:none"></i>
    <span>${app.title}</span>
  `;
  taskbarApps.appendChild(task);
  openWindows.set(appId, { window: win, task });

  bindWindow(win, task, appId);
  focusWindow(win);
  if (appId === 'cmd') initializeCmd(win);
  if (appId === 'vscode') initializeVsCode(win);
  if (appId === 'trash') initializeTrash(win);
  if (appId === 'calc') initializeCalc(win);
  if (appId === "projects") {unlockAchievement("explorer");}
  if (appId === "social") {unlockAchievement("social");}
  if(appId === "about"){unlockAchievement("about");}
  startMenu.classList.remove('active');
}

function bindWindow(win, task, appId) {
  const titlebar = win.querySelector('.window-titlebar');
  const minimize = win.querySelector('.minimize');
  const maximize = win.querySelector('.maximize');
  const close = win.querySelector('.close');

  win.addEventListener('pointerdown', () => focusWindow(win));
  titlebar.addEventListener('dblclick', e => { if (!e.target.closest('.window-controls')) toggleMaximize(win); });
  minimize.addEventListener('click', () => minimizeWindow(win, task));
  maximize.addEventListener('click', () => toggleMaximize(win));
  close.addEventListener('click', () => closeWindow(appId));
  task.addEventListener('click', () => {
    if (win.classList.contains('minimized')) {
      win.classList.remove('minimized'); task.classList.remove('minimized'); focusWindow(win);
    } else if (win.classList.contains('focused')) {
      minimizeWindow(win, task);
    } else focusWindow(win);
  });

  titlebar.addEventListener('pointerdown', e => {
    if (e.button !== 0 || e.target.closest('.window-controls') || win.classList.contains('maximized') || isTouchLayout()) return;
    e.preventDefault();
    focusWindow(win);
    const rect = win.getBoundingClientRect();
    const offsetX = e.clientX - rect.left;
    const offsetY = e.clientY - rect.top;
    titlebar.setPointerCapture(e.pointerId);
    const move = event => {
      const maxX = desktop.clientWidth - Math.min(win.offsetWidth, 120);
      const maxY = desktop.clientHeight - 38;
      win.style.left = `${Math.max(-win.offsetWidth + 120, Math.min(event.clientX - offsetX, maxX))}px`;
      win.style.top = `${Math.max(0, Math.min(event.clientY - offsetY, maxY))}px`;
    };
    const up = () => {
      titlebar.removeEventListener('pointermove', move);
      titlebar.removeEventListener('pointerup', up);
    };
    titlebar.addEventListener('pointermove', move);
    titlebar.addEventListener('pointerup', up);
  });
}

function focusWindow(win) {
  topZ++;
  document.querySelectorAll('.vista-window').forEach(w => w.classList.remove('focused'));
  document.querySelectorAll('.task-item').forEach(t => t.classList.remove('active'));
  win.classList.add('focused');
  win.style.zIndex = topZ;
  openWindows.get(win.dataset.app)?.task.classList.add('active');
}

function minimizeWindow(win, task) {
  win.classList.add('minimized');
  win.classList.remove('focused');
  task.classList.add('minimized');
  task.classList.remove('active');
}

function toggleMaximize(win) {
  if (!win.classList.contains('maximized')) {
    win.dataset.restore = JSON.stringify({ left: win.style.left, top: win.style.top, width: win.style.width, height: win.style.height });
    win.classList.add('maximized');
  } else {
    win.classList.remove('maximized');
    const old = JSON.parse(win.dataset.restore || '{}');
    Object.assign(win.style, old);
  }
  focusWindow(win);
}

function closeWindow(appId) {
  const item = openWindows.get(appId);
  if (!item) return;
  item.window.remove();
  item.task.remove();
  openWindows.delete(appId);
}

function initializeCmd(win) {
  const input = win.querySelector('.cmd-input');
  const output = win.querySelector('.cmd-output');
  const body = win.querySelector('.cmd-body');
  win.addEventListener('click', () => input.focus());
  input.addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    const raw = input.value.trim();
    const command = raw.toLowerCase();
    output.innerHTML += `\nC:\\Users\\Mateus&gt;${escapeHtml(raw)}\n`;
    const commands = {
      help: 'Comandos disponíveis: help, about, projects, social, vscode, xbox, myspace, clear, date, whoami, echo, calc',
      calc: 'Abrindo Calculadora...',
      about: 'Abrindo perfil Sobre Mim...',
      projects: 'Abrindo Projetos...',
      social: 'Abrindo Redes Sociais...',
      vscode: 'Abrindo Visual Studio Code...',
      xbox: 'XBOX LIVE CONNECTED! Gamertag: MATEUS_DEV | Gamerscore: 48,500 G | Blades Dashboard Ativo!',
      myspace: 'MYSPACE PROFILE ONLINE! Top 8 Friends carregado, música do perfil tocando no volume máximo.',
      date: new Date().toLocaleString('pt-BR'),
      whoami: 'mateus-rodrigues\\web-developer // online'
    };
    if (command === 'clear' || command === 'cls') {
      output.innerHTML = '';
    }
    else if (command.startsWith('echo ')) {
      output.textContent += raw.slice(5) + '\n';
    }
    else if (command === 'sudo rm -rf /') {
      output.textContent +=
      `rm: removendo '/'...
ERRO CRÍTICO!

Boa tentativa`;
      unlockAchievement("secret");
    }

    else if (commands[command]) {
      output.textContent += commands[command] + '\n';

      if (['about', 'projects', 'social', 'vscode', 'calc'].includes(command)) {
        openApp(command);
      }
    }

    else if (command) {
      output.textContent += `'${raw}' não é reconhecido como um comando interno ou externo.\n`;
    }

    input.value = '';
    body.scrollTop = body.scrollHeight;
  });
  setTimeout(() => input.focus(), 0);
  unlockAchievement("hacker");
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function initializeVsCode(win) {
  const editor = win.querySelector('[data-editor]');
  const updateTab = (fileKey) => {
    const data = vsCodeFiles[fileKey];
    if (!data) return;
    editor.innerHTML = data.code;
    win.querySelectorAll('.vscode-file, .vscode-tab').forEach(el => {
      if (el.dataset.file === fileKey) el.classList.add('active');
      else el.classList.remove('active');
    });
    const statusbar = win.querySelector('.window-statusbar');
    if (statusbar) statusbar.textContent = data.status;
  };
  win.querySelectorAll('[data-file]').forEach(fileEl => {
    fileEl.addEventListener('click', () => updateTab(fileEl.dataset.file));
  });
  unlockAchievement("vscode");
}

function initializeTrash(win) {
  const emptyBtn = win.querySelector('[data-empty-trash]');
  if (emptyBtn) {
    emptyBtn.addEventListener('click', () => {
      alert('A Lixeira já está limpa e otimizada!');
    });
  }
  unlockAchievement("trash");
}

function initializeCalc(win) {
  const display = win.querySelector('[data-display]');
  const history = win.querySelector('[data-history]');
  let value = '0';      // o que aparece no visor
  let total = null;     // primeiro número da conta
  let op = null;        // operação pendente
  let last = null;      // permite repetir com "="
  let fresh = true;     // o próximo dígito começa um número novo
  let memory = 0;
  let error = '';
  let group = false;    // separador de milhar (menu Exibir)

  const clean = n => Number(n.toPrecision(15));
  const format = text => {
    const [int, dec] = text.split('.');
    const head = group && !int.includes('e') ? int.replace(/\B(?=(\d{3})+$)/g, '.') : int;
    return dec === undefined ? head : `${head},${dec}`;
  };
  const show = () => {
    display.textContent = error || format(value);
    history.textContent = op ? `${format(String(total))} ${op}` : '';
  };
  const reset = () => { value = '0'; total = op = last = null; fresh = true; error = ''; };
  const set = n => {
    if (!Number.isFinite(n)) { reset(); error = 'Resultado indefinido'; return; }
    value = String(clean(n));
    fresh = true;
  };
  const calc = (a, o, b) => {
    if (o === '/' && b === 0) return NaN;
    return o === '+' ? a + b : o === '-' ? a - b : o === '*' ? a * b : a / b;
  };

  function press(key) {
    if (error && !/^[0-9]$/.test(key) && key !== 'c' && key !== 'ce') return;
    if (error) reset();
    const n = Number(value);

    if (/^[0-9]$/.test(key)) {
      if (fresh || value === '0') value = key;
      else if (value.replace(/\D/g, '').length < 16) value += key;
      fresh = false;
    } else if (key === '.') {
      if (fresh) { value = '0.'; fresh = false; }
      else if (!value.includes('.')) value += '.';
    } else if (['+', '-', '*', '/'].includes(key)) {
      if (op && !fresh) set(calc(total, op, n));
      if (error) return show();
      total = Number(value); op = key; fresh = true; last = null;
    } else if (key === '=') {
      if (op) {
        last = { op, n };
        const result = calc(total, op, n);
        op = null; total = null;
        set(result);
      } else if (last) set(calc(n, last.op, last.n));
      fresh = true;
    } else if (key === 'back') {
      if (!fresh) value = value.slice(0, -1);
      if (value === '' || value === '-') value = '0';
    } else if (key === 'neg') value = value.startsWith('-') ? value.slice(1) : n ? '-' + value : value;
    else if (key === 'sqrt') set(Math.sqrt(n));
    else if (key === 'inv') set(1 / n);
    else if (key === '%') set(op ? total * n / 100 : 0);
    else if (key === 'c') reset();
    else if (key === 'ce') { value = '0'; fresh = true; }
    else if (key === 'mc') memory = 0;
    else if (key === 'mr') set(memory);
    else if (key === 'ms') { memory = n; fresh = true; }
    else if (key === 'm+') { memory += n; fresh = true; }
    else if (key === 'm-') { memory -= n; fresh = true; }
    // % e MR contam como número digitado para a próxima operação
    if (key === '%' || key === 'mr' || key === 'sqrt' || key === 'inv') fresh = false;
    show();
  }

  win.tabIndex = -1;
  win.addEventListener('click', e => {
    const button = e.target.closest('[data-key], [data-menu]');
    if (!button) return;
    if (button.dataset.key) press(button.dataset.key);
    else if (button.dataset.menu === 'view') { group = !group; show(); }
    else if (button.dataset.menu === 'copy') navigator.clipboard?.writeText(display.textContent).catch(() => {});
    else history.textContent = 'Enter: = | Esc: C | Delete: CE';
    win.focus({ preventScroll: true });
  });
  win.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const map = { Enter: '=', Escape: 'c', Delete: 'ce', Backspace: 'back', ',': '.' };
    const key = map[e.key] || e.key;
    if (!/^([0-9.+\-*\/=%]|c|ce|back)$/.test(key)) return;
    e.preventDefault();
    press(key);
  });
  setTimeout(() => win.focus({ preventScroll: true }), 0);
  unlockAchievement('calc');
}

const isTouchLayout = () => window.matchMedia('(pointer: coarse), (max-width: 700px)').matches;

document.querySelectorAll('.icon-item').forEach(icon => {
  icon.addEventListener('click', e => {
    document.querySelectorAll('.icon-item').forEach(i => i.classList.remove('selected'));
    e.currentTarget.classList.add('selected');
    if (isTouchLayout()) openApp(icon.dataset.app);
  });
  icon.addEventListener('dblclick', () => {
    if (!isTouchLayout()) openApp(icon.dataset.app);
  });
});

document.querySelectorAll('[data-app]').forEach(item => {
  if (!item.classList.contains('icon-item')) {
    item.addEventListener('click', () => openApp(item.dataset.app));
  }
});

startButton.addEventListener('click', e => {
  e.stopPropagation();
  startMenu.classList.toggle('active');
  contextMenu.classList.remove('active');
});

startMenu.addEventListener('click', e => e.stopPropagation());

document.addEventListener('click', e => {
  if (!e.target.closest('.icon-item')) {
    document.querySelectorAll('.icon-item').forEach(i => i.classList.remove('selected'));
  }
  if (!e.target.closest('.start-menu') && !e.target.closest('.start-button')) {
    startMenu.classList.remove('active');
  }
  contextMenu.classList.remove('active');
});

desktop.addEventListener('contextmenu', e => {
  if (e.target.closest('.vista-window')) return;
  e.preventDefault();
  contextMenu.classList.add('active');
  const x = Math.min(e.clientX, innerWidth - contextMenu.offsetWidth - 8);
  const y = Math.min(e.clientY, innerHeight - contextMenu.offsetHeight - 65);
  contextMenu.style.left = `${x}px`;
  contextMenu.style.top = `${y}px`;
});

contextMenu.addEventListener('click', e => {
  e.stopPropagation();
  const action = e.target.dataset.contextAction || e.target.closest('[data-context-action]')?.dataset.contextAction;
  if (action === 'refresh') desktop.animate([{ opacity: 0.65 }, { opacity: 1 }], { duration: 200 });
  if (action === 'about' || action === 'cmd') openApp(action);
  contextMenu.classList.remove('active');
});

function updateClock() {
  const now = new Date();
  document.getElementById('clock').textContent = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  document.getElementById('date').textContent = now.toLocaleDateString('pt-BR');
}
updateClock();
setInterval(updateClock, 1000);

const shutdownScreen = document.getElementById('shutdownScreen');
document.getElementById('powerButton').addEventListener('click', () => {
  startMenu.classList.remove('active');
  shutdownScreen.classList.add('active');
  shutdownScreen.setAttribute('aria-hidden', 'false');
  setTimeout(() => shutdownScreen.classList.add('ready'), 1700);
});

document.getElementById('turnOnButton').addEventListener('click', () => {
  shutdownScreen.classList.remove('active', 'ready');
  shutdownScreen.setAttribute('aria-hidden', 'true');
});

const achievements = {

    calc:{
        title:"Matemático",
        desc:"Você abriu a Calculadora.",
        score:"+20G",
        gif:"assets/3dgifmaker44707.gif"
    },

    welcome:{
        title:"Bem-vindo!",
        desc:"Obrigado por visitar meu portfólio.",
        score:"+10G",
        gif:"assets/3dgifmaker23100.gif",
        icon:"photo",
        lines:["Mateus entrou", "no Xbox LIVE"]
    },

    explorer:{
        title:"Explorador",
        desc:"Você abriu a pasta Projetos.",
        score:"+20G",
        gif:"assets/3dgifmaker40520.gif"
    },

    hacker:{
        title:"Hacker",
        desc:"Prompt de Comando desbloqueado.",
        score:"+30G",
        gif:"assets/3dgifmaker75237.gif"
    },

    vscode:{
        title:"Code Master",
        desc:"Visual Studio Code aberto.",
        score:"+25G",
        gif:"assets/3dgifmaker25700.gif"
    },

    social:{
        title:"Social",
        desc:"Visitou minhas redes sociais.",
        score:"+15G",
        gif:"assets/3dgifmaker64058.gif"
    },

    trash:{
        title:"Lixeira",
        desc:"Até a lixeira foi explorada.",
        score:"+5G",
        gif:"assets/3dgifmaker09885.gif"
    },

    secret:{
        title:"???",
        desc:"Você encontrou um easter egg.",
        score:"+100G",
        gif:"assets/3dgifmaker39776.gif"
    },

    about:{
      title:"Conhecendo o Dev",
      desc:"Você abriu o perfil do Mateus.",
      score:"+15G",
      gif:"assets/3dgifmaker64878.gif"
    }
};

const XBOX_ASSETS = {
  logo:  "assets/xbox-logo.png",
  photo: "assets/pfp.jpg",
  sound: "assets/xbox_notification.mp3"
};

const xboxSound = new Audio(XBOX_ASSETS.sound);
xboxSound.preload = "auto";
xboxSound.volume = 0.8;

const xboxQueue = [];
let xboxBusy = false;
let xboxWaitingGesture = false;

function xblEsc(s){
  return String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c]));
}

function xblHasUnlocked(id){
  try { return !!localStorage.getItem("achievement_" + id); } catch (e) { return false; }
}

function unlockAchievement(id){
  if (xblHasUnlocked(id)) return;
  const data = achievements[id];
  if (!data) return;
  if (xboxQueue.some(item => item.id === id)) return;
  xboxQueue.push({ id, data });
  runXboxQueue();
}

function startXboxSound(){
  try {
    xboxSound.currentTime = 0;
    const p = xboxSound.play();
    if (p && p.then) {
      return p.then(() => true).catch(err => !(err && err.name === "NotAllowedError"));
    }
  } catch (e) {}
  return Promise.resolve(true);
}

function waitForXboxGesture(){
  if (xboxWaitingGesture) return;
  xboxWaitingGesture = true;
  const evs = ["pointerdown", "pointerup", "click", "keydown", "touchend"];
  const go = () => {
    evs.forEach(ev => window.removeEventListener(ev, go, true));
    xboxWaitingGesture = false;
    runXboxQueue();
  };
  evs.forEach(ev => window.addEventListener(ev, go, true));
}

async function runXboxQueue(){
  if (xboxBusy || !xboxQueue.length) return;
  xboxBusy = true;

  const item = xboxQueue[0];
  const soundOk = await startXboxSound();
  if (!soundOk) {
    xboxBusy = false;
    waitForXboxGesture();
    return;
  }

  xboxQueue.shift();
  try { localStorage.setItem("achievement_" + item.id, "true"); } catch (e) {}

  await playXboxNotification(item.data);
  xboxBusy = false;
  runXboxQueue();
}

function xblBuildRing(svg){
  const NS = "http://www.w3.org/2000/svg", R = 41, C = 50, GAP = 12;
  const pt = a => { const r = a * Math.PI / 180; return [C + R * Math.cos(r), C + R * Math.sin(r)]; };
  const arc = (a0, a1) => { const p = pt(a0), q = pt(a1); return `M${p[0]} ${p[1]} A${R} ${R} 0 0 1 ${q[0]} ${q[1]}`; };
  const mk = (tag, attrs) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  };

  const segs = [];
  for (let k = 0; k < 4; k++) {
    const s = mk("path", { d: arc(k * 90 + GAP / 2, (k + 1) * 90 - GAP / 2), "class": "xbl-seg" });
    s.style.stroke = "#0c0c0c";
    svg.appendChild(s);
    segs.push(s);
  }

  const dTL = arc(180 + GAP / 2, 270 - GAP / 2);
  const litBase = mk("path", { d: dTL, "class": "xbl-litbase" });
  const lit = mk("path", { d: dTL, "class": "xbl-lit" });
  svg.appendChild(litBase);
  svg.appendChild(lit);

  const blks = [];
  for (let j = 0; j < 4; j++) {
    const r = mk("rect", { x: 46.5, y: -1, width: 7, height: 14, fill: "#050505", transform: `rotate(${j * 90} 50 50)` });
    svg.appendChild(r);
    blks.push(r);
  }
  return { segs, litBase, lit, blks };
}

const XBL_T0 = 0.60, XBL_T_END = 4.23, XBL_TOT = XBL_T_END - XBL_T0;

function xblAnimate(list, el, frames){
  const off = v => Math.min(1, Math.max(0, (v - XBL_T0) / XBL_TOT));
  const kf = frames.map(f => Object.assign({ offset: off(f[0]) }, f[1]));
  const first = kf[0], last = kf[kf.length - 1];

  if (first.offset > 0) kf.unshift(Object.assign({}, first, { offset: 0 }));
  if (last.offset < 1) kf.push(Object.assign({}, last, { offset: 1 }));
  const a = el.animate(kf, { duration: XBL_TOT * 1000, fill: "both", easing: "linear" });
  list.push(a);
  return a;
}

function playXboxNotification(data){
  return new Promise(resolve => {
    const container = document.getElementById("achievement-container");
    if (!container) { resolve(); return; }

    const usePhoto = data.icon === "photo";
    const iconSrc = usePhoto ? XBOX_ASSETS.photo : data.gif;
    const textHtml = data.lines
      ? data.lines.map(xblEsc).join("<br>")
      : `<strong>${xblEsc(data.title)}</strong><br>${xblEsc(data.desc)} <span class="xbl-g">${xblEsc(data.score)}</span>`;

    const wrap = document.createElement("div");
    wrap.className = "xbl";
    wrap.innerHTML = `
      <div class="xbl-pill"><div class="xbl-txt">${textHtml}</div></div>
      <div class="xbl-icon">
        <div class="xbl-house"></div>
        <svg class="xbl-ring" viewBox="0 0 100 100"></svg>
        <div class="xbl-core"></div>
        <img class="xbl-logo" alt="" src="${XBOX_ASSETS.logo}">
        <img class="xbl-badge${usePhoto ? " xbl-badge--photo" : ""}" alt="" src="${xblEsc(iconSrc)}">
      </div>`;
    container.appendChild(wrap);

    const $ = sel => wrap.querySelector(sel);
    const pill = $(".xbl-pill"), txt = $(".xbl-txt"), icon = $(".xbl-icon");
    const house = $(".xbl-house"), core = $(".xbl-core");
    const logo = $(".xbl-logo"), badge = $(".xbl-badge");
    const ring = xblBuildRing($(".xbl-ring"));

    const D0 = icon.offsetWidth || 1;
    const Wd = 1.29 + txt.offsetWidth / D0 + 0.43;
    wrap.style.width = Wd + "em";

    const maxW = window.innerWidth - 16;
    if (Wd * D0 > maxW) wrap.style.setProperty("--xbl-d", (maxW / Wd) + "px");

    const px = f => Math.max(1, Wd * f) + "em";
    const anims = [];
    const A = (el, frames) => xblAnimate(anims, el, frames);

    A(icon, [[0.60,{opacity:0}],[0.67,{opacity:.28}],[0.73,{opacity:.62}],[0.80,{opacity:1}],[3.95,{opacity:1}],[4.23,{opacity:0}]]);
    A(icon, [[0.60,{transform:"scale(1.0)"}],[0.67,{transform:"scale(1.07)"}],[0.73,{transform:"scale(1.2)"}],
      [0.80,{transform:"scale(1.32)"}],[0.87,{transform:"scale(1.29)"}],[0.93,{transform:"scale(1.13)"}],
      [1.00,{transform:"scale(1)"}],[3.73,{transform:"scale(1)"}],[4.23,{transform:"scale(.85)"}]]);

    A(house, [[0.60,{backgroundColor:"#e2e2e2"}],[0.73,{backgroundColor:"#c6c6c6"}],[0.80,{backgroundColor:"#6a6a6a"}],[0.87,{backgroundColor:"#9f9f9f"}],
      [0.93,{backgroundColor:"#b8c4b0"}],[1.00,{backgroundColor:"#b8c4b0"}],[1.07,{backgroundColor:"#0c0c0c"}]]);
    ring.segs.forEach(p => {
      A(p, [[0.60,{stroke:"#e2e2e2"}],[0.73,{stroke:"#cfcfcf"}],[0.80,{stroke:"#6a6a6a"}],[0.87,{stroke:"#9f9f9f"}],[0.93,{stroke:"#b8c4b0"}],
        [1.00,{stroke:"#b8c4b0"}],[1.07,{stroke:"#738f68"}],[1.20,{stroke:"#8c8c8c"}]]);
    });
    ring.blks.forEach(b => A(b, [[0.74,{opacity:0}],[0.80,{opacity:1}]]));
    A(core, [[0.76,{opacity:0}],[0.80,{opacity:1}]]);
    A(ring.litBase, [[1.07,{opacity:0}],[1.13,{opacity:.7}],[1.20,{opacity:1}]]);
    A(ring.lit, [[1.07,{opacity:0}],[1.13,{opacity:.7}],[1.20,{opacity:1}]]);

    A(logo, [[0.67,{opacity:0}],[0.73,{opacity:1}],[1.33,{opacity:1}],[1.40,{opacity:.6}],[1.47,{opacity:0}]]);
    A(logo, [[0.73,{transform:"scale(.45)"}],[0.80,{transform:"scale(.55)"}],[0.87,{transform:"scale(.57)"}],
      [0.93,{transform:"scale(.6)"}],[1.00,{transform:"scale(.62)"}],[1.07,{transform:"scale(.62)"}],
      [1.40,{transform:"scale(.62)"}],[1.47,{transform:"scale(.55)"}]]);

    A(badge, [[1.40,{opacity:0,transform:"scale(.8)"}],[1.47,{opacity:.55,transform:"scale(.92)"}],[1.53,{opacity:1,transform:"scale(1)"}]]);

    A(pill, [[0.78,{opacity:0}],[0.80,{opacity:1}],[3.73,{opacity:1}],[4.1,{opacity:0}]]);
    A(pill, [[0.80,{width:px(0)}],[0.87,{width:px(.37)}],[0.93,{width:px(.60)}],[1.00,{width:px(.82)}],
      [1.07,{width:px(1.05)}],[1.13,{width:px(1.057)}],[1.20,{width:px(1.03)}],[1.40,{width:px(1)}],
      [3.73,{width:px(1)}],[4.1,{width:px(0)}]]);
    A(pill, [[0.80,{transform:"scaleY(.8)"}],[0.87,{transform:"scaleY(.89)"}],[0.93,{transform:"scaleY(1)"}]]);
    A(txt, [[1.00,{opacity:0}],[1.07,{opacity:1}],[3.73,{opacity:1}],[3.9,{opacity:0}]]);

    let finished = false;
    const done = () => {
      if (finished) return;
      finished = true;
      wrap.remove();
      resolve();
    };
    Promise.all(anims.map(a => a.finished.catch(() => {}))).then(done);
    setTimeout(done, XBL_TOT * 1000 + 800);
  });
}

window.addEventListener("load", () => {

    setTimeout(() => {
        unlockAchievement("welcome");
    }, 1000);

});
