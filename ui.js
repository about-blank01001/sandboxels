/**
 * User Interface System
 * Manages UI elements and interactions
 */

class UIManager {
    constructor(engine) {
        this.engine = engine;
        this.setupUI();
    }

    setupUI() {
        this.setupCategories();
        this.setupElements();
        this.setupTools();
        this.setupStats();
        this.setupEventListeners();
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
        
        // Select first category by default
        const firstBtn = categoriesContainer.querySelector('button');
        if (firstBtn) {
            firstBtn.classList.add('active');
            this.currentCategory = 'land';
        }
    }

    setupElements() {
        this.updateElementGrid('land');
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
            
            const btn = document.createElement('button');
            btn.className = 'element-button';
            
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
        document.querySelectorAll('.element-button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.engine.currentElement = element;
    }

    setupTools() {
        const toolsSection = document.getElementById('toolsSection');
        toolsSection.innerHTML = '';
        
        const tools = [
            { id: 'heat', name: 'Heat', action: () => this.useTool('heat') },
            { id: 'cool', name: 'Cool', action: () => this.useTool('cool') },
            { id: 'delete', name: 'Erase', action: () => this.useTool('delete') },
            { id: 'move', name: 'Move', action: () => this.useTool('move') }
        ];
        
        tools.forEach(tool => {
            const btn = document.createElement('button');
            btn.textContent = tool.name;
            btn.style.color = '#fff';
            btn.onclick = tool.action;
            btn.id = 'tool-' + tool.id;
            toolsSection.appendChild(btn);
        });
    }

    useTool(tool) {
        // Tool implementation would go here
        console.log('Using tool:', tool);
    }

    setupStats() {
        setInterval(() => {
            const statsDiv = document.getElementById('stats');
            statsDiv.innerHTML = `
                <div><span class="stat-label">Pixels:</span> <span class="stat-value">${this.engine.stats.pixelCount}</span></div>
                <div><span class="stat-label">FPS:</span> <span class="stat-value">${this.engine.stats.fps}</span></div>
                <div><span class="stat-label">Tick:</span> <span class="stat-value">${this.engine.tick}</span></div>
                <div><span class="stat-label">Mouse:</span> <span class="stat-value">(${this.engine.stats.mousePos.x}, ${this.engine.stats.mousePos.y})</span></div>
                <div><span class="stat-label">Element:</span> <span class="stat-value">${this.engine.currentElement}</span></div>
                <div style="margin-top: 5px; font-size: 10px;">
                    <span class="stat-label">Controls:</span><br>
                    <span class="stat-value">Space: Pause | C: Clear | Scroll: Brush</span>
                </div>
            `;
        }, 100);
    }

    setupEventListeners() {
        document.getElementById('brushSize').addEventListener('change', (e) => {
            this.engine.brushSize = parseInt(e.target.value);
            document.getElementById('brushSizeValue').textContent = e.target.value;
        });
        
        document.getElementById('continuousMode').addEventListener('change', (e) => {
            this.engine.continuousMode = e.target.checked;
        });
    }
}

// Initialize UI when page loads
window.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('gameCanvas');
    canvas.width = window.innerWidth - 300;
    canvas.height = window.innerHeight;
    
    window.gameEngine = new GameEngine(canvas);
    window.uiManager = new UIManager(gameEngine);
    
    gameEngine.start();
    
    // Handle window resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth - 300;
        canvas.height = window.innerHeight;
    });
});