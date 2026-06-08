/**
 * Advanced UI System with Backgrounds and Hidden Elements
 */

class UIManager {
    constructor(engine) {
        this.engine = engine;
        this.discovered = new Set();
        this.loadDiscoveries();
        this.setupUI();
        this.startStatisticsUpdate();
    }

    loadDiscoveries() {
        const saved = localStorage.getItem('discoveries');
        if (saved) {
            this.discovered = new Set(JSON.parse(saved));
        }
    }

    saveDiscoveries() {
        localStorage.setItem('discoveries', JSON.stringify([...this.discovered]));
    }

    setupUI() {
        this.setupCategories();
        this.setupElements();
        this.setupTools();
        this.setupBackgrounds();
        this.setupEventListeners();
        this.loadBackground();
    }

    setupCategories() {
        const categoriesContainer = document.getElementById('categories');
        categoriesContainer.innerHTML = '';
        
        Object.entries(elementCategories).forEach(([key, data]) => {
            const btn = document.createElement('button');
            btn.textContent = data.name;
            btn.style.backgroundColor = data.color;
            btn.style.color = '#000';
            btn.dataset.category = key;
            btn.onclick = () => this.selectCategory(key, btn);
            categoriesContainer.appendChild(btn);
        });
        
        const firstBtn = categoriesContainer.querySelector('button');
        if (firstBtn) {
            firstBtn.classList.add('active');
            this.currentCategory = 'basic';
        }
    }

    setupElements() {
        this.updateElementGrid('basic');
    }

    selectCategory(category, btn) {
        document.querySelectorAll('#categories button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.currentCategory = category;
        this.updateElementGrid(category);
    }

    updateElementGrid(category) {
        const grid = document.getElementById('elementGrid');
        grid.innerHTML = '';
        
        Object.entries(elementData).forEach(([key, data]) => {
            if (data.category !== category) return;
            if (data.hidden && !isElementDiscovered(key)) return;
            
            const btn = document.createElement('button');
            btn.className = 'element-button';
            if (data.hidden && !this.discovered.has(key)) {
                btn.classList.add('hidden');
            }
            
            const preview = document.createElement('div');
            preview.className = 'element-button-preview';
            preview.style.backgroundColor = data.color;
            
            const label = document.createElement('div');
            label.textContent = data.name || key;
            label.style.fontSize = '9px';
            
            btn.appendChild(preview);
            btn.appendChild(label);
            
            btn.onclick = () => this.selectElement(key, btn);
            grid.appendChild(btn);
        });
    }

    selectElement(element, btn) {
        if (elementData[element].hidden && !isElementDiscovered(element)) {
            this.discovered.add(element);
            unlockElement(element);
            this.saveDiscoveries();
            this.updateElementGrid(this.currentCategory);
            return;
        }
        
        document.querySelectorAll('.element-button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.engine.currentElement = element;
    }

    setupTools() {
        const toolsSection = document.getElementById('toolsSection');
        toolsSection.innerHTML = '';
        
        const tools = [
            { id: 'heat', name: '🔥', action: () => this.useTool('heat') },
            { id: 'cool', name: '❄️', action: () => this.useTool('cool') },
            { id: 'erase', name: '🗑️', action: () => this.useTool('erase') },
            { id: 'fill', name: '📦', action: () => this.useTool('fill') }
        ];
        
        tools.forEach(tool => {
            const btn = document.createElement('button');
            btn.textContent = tool.name;
            btn.title = tool.id;
            btn.onclick = tool.action;
            btn.style.fontSize = '14px';
            toolsSection.appendChild(btn);
        });
    }

    useTool(tool) {
        console.log('Tool:', tool);
    }

    setupBackgrounds() {
        const container = document.getElementById('backgroundOptions');
        container.innerHTML = '';
        
        backgroundPresets.forEach(bg => {
            const option = document.createElement('div');
            option.className = 'bg-option';
            option.style.backgroundColor = bg.color;
            option.title = bg.name;
            option.onclick = () => this.selectBackground(bg);
            container.appendChild(option);
        });
    }

    selectBackground(bg) {
        this.engine.setBackground(bg.color);
        document.querySelectorAll('.bg-option').forEach(el => el.classList.remove('selected'));
        event.target.classList.add('selected');
    }

    openBackgroundModal() {
        document.getElementById('backgroundModal').classList.add('active');
    }

    closeBackgroundModal() {
        document.getElementById('backgroundModal').classList.remove('active');
    }

    loadBackground() {
        const saved = localStorage.getItem('selectedBackground');
        if (saved) {
            this.engine.setBackground(saved);
        }
    }

    startStatisticsUpdate() {
        setInterval(() => {
            const statsDiv = document.getElementById('stats');
            const discovered = Object.values(elementData).filter(el => !el.hidden || isElementDiscovered(el.name)).length;
            
            statsDiv.innerHTML = `
                <div><span class="stat-label">Pixels:</span> <span class="stat-value">${this.engine.stats.pixelCount}</span></div>
                <div><span class="stat-label">FPS:</span> <span class="stat-value">${this.engine.stats.fps}</span></div>
                <div><span class="stat-label">Tick:</span> <span class="stat-value">${this.engine.tick}</span></div>
                <div><span class="stat-label">Elements:</span> <span class="stat-value">${getElementCount()}</span></div>
                <div><span class="stat-label">Discovered:</span> <span class="stat-value">${this.discovered.size}/${getHiddenElements().length}</span></div>
            `;
        }, 100);
    }

    setupEventListeners() {
        document.getElementById('brushSize').addEventListener('change', (e) => {
            this.engine.brushSize = parseInt(e.target.value);
            document.getElementById('brushSizeValue').textContent = e.target.value + 'px';
        });
        
        document.getElementById('simSpeedSlider').addEventListener('change', (e) => {
            this.engine.speed = parseFloat(e.target.value);
            document.getElementById('speedValue').textContent = e.target.value + 'x';
        });
        
        document.getElementById('continuousMode').addEventListener('change', (e) => {
            this.engine.continuousMode = e.target.checked;
        });
        
        document.getElementById('backgroundModal').addEventListener('click', (e) => {
            if (e.target.id === 'backgroundModal') {
                this.closeBackgroundModal();
            }
        });
    }
}

window.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('gameCanvas');
    const rect = document.getElementById('gameContainer');
    
    canvas.width = Math.floor(window.innerWidth * 0.75);
    canvas.height = window.innerHeight - 50;
    
    window.gameEngine = new GameEngine(canvas);
    window.uiManager = new UIManager(gameEngine);
    
    gameEngine.start();
    
    window.addEventListener('resize', () => {
        canvas.width = Math.floor(window.innerWidth * 0.75);
        canvas.height = window.innerHeight - 50;
    });
});