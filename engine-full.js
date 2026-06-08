/**
 * Advanced Falling Sand Game Engine
 * Based on neal.fun Sandboxels with full physics simulation
 */

class PixelMap {
    constructor(width, height) {
        this.width = width;
        this.height = height;
        this.grid = Array(width).fill(null).map(() => Array(height).fill(null));
        this.pixelCount = 0;
    }

    set(x, y, pixel) {
        if (this.isOutOfBounds(x, y)) return false;
        if (this.grid[x][y] === null) {
            this.pixelCount++;
        }
        this.grid[x][y] = pixel;
        return true;
    }

    get(x, y) {
        if (this.isOutOfBounds(x, y)) return null;
        return this.grid[x][y];
    }

    delete(x, y) {
        if (this.isOutOfBounds(x, y)) return false;
        if (this.grid[x][y] !== null) {
            this.pixelCount--;
        }
        this.grid[x][y] = null;
        return true;
    }

    isEmpty(x, y) {
        if (this.isOutOfBounds(x, y)) return false;
        return this.grid[x][y] === null;
    }

    isOutOfBounds(x, y) {
        return x < 0 || x >= this.width || y < 0 || y >= this.height;
    }

    swapPixels(x1, y1, x2, y2) {
        if (this.isOutOfBounds(x1, y1) || this.isOutOfBounds(x2, y2)) return false;
        const temp = this.grid[x1][y1];
        this.grid[x1][y1] = this.grid[x2][y2];
        this.grid[x2][y2] = temp;
        return true;
    }

    clear() {
        this.grid = Array(this.width).fill(null).map(() => Array(this.height).fill(null));
        this.pixelCount = 0;
    }
}

class Pixel {
    constructor(element, x, y) {
        this.element = element;
        this.x = x;
        this.y = y;
        const data = elementData[element];
        this.color = data ? data.color : '#ffffff';
        this.temp = data ? (data.temp || 20) : 20;
        this.charge = 0;
        this.burning = data ? (data.burning || false) : false;
        this.burnTime = 0;
        this.flipX = Math.random() > 0.5;
        this.id = Math.random();
        this.lastUpdate = -1;
        this.customProps = {};
    }

    clone() {
        const p = new Pixel(this.element, this.x, this.y);
        p.color = this.color;
        p.temp = this.temp;
        p.charge = this.charge;
        p.burning = this.burning;
        p.burnTime = this.burnTime;
        p.flipX = this.flipX;
        p.customProps = { ...this.customProps };
        return p;
    }
}

class GameEngine {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d', { alpha: false });
        this.width = canvas.width;
        this.height = canvas.height;
        
        this.pixelMap = new PixelMap(this.width, this.height);
        this.updateQueue = [];
        this.tick = 0;
        this.running = true;
        this.paused = false;
        this.fps = 60;
        this.speed = 1;
        
        this.stats = {
            pixelCount: 0,
            fps: 0,
            tps: 0,
            mousePos: { x: 0, y: 0 },
            temperature: 0,
            discovered: 0
        };
        
        this.currentElement = 'sand';
        this.brushSize = 5;
        this.continuousMode = true;
        this.backgroundColor = '#0a0a0a';
        
        this.settings = {
            gravity: 1,
            airDensity: 1.225,
            airTemp: 20,
            heatTransfer: 0.1,
            maxPixels: 100000,
            loopingWorld: false
        };
        
        this.setupEventListeners();
        this.lastFrameTime = Date.now();
        this.frameCount = 0;
    }

    setupEventListeners() {
        this.canvas.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        this.canvas.addEventListener('mousedown', (e) => this.handleMouseDown(e));
        this.canvas.addEventListener('mouseup', () => this.handleMouseUp());
        this.canvas.addEventListener('mouseleave', () => this.handleMouseUp());
        this.canvas.addEventListener('wheel', (e) => this.handleWheel(e));
        window.addEventListener('keydown', (e) => this.handleKeyPress(e));
    }

    handleMouseMove(e) {
        const rect = this.canvas.getBoundingClientRect();
        this.stats.mousePos.x = Math.floor((e.clientX - rect.left));
        this.stats.mousePos.y = Math.floor((e.clientY - rect.top));
        
        if (this.isMouseDown && this.continuousMode) {
            this.placeElement(this.stats.mousePos.x, this.stats.mousePos.y);
        }
    }

    handleMouseDown(e) {
        this.isMouseDown = true;
        const rect = this.canvas.getBoundingClientRect();
        const x = Math.floor((e.clientX - rect.left));
        const y = Math.floor((e.clientY - rect.top));
        this.placeElement(x, y);
    }

    handleMouseUp() {
        this.isMouseDown = false;
    }

    handleWheel(e) {
        e.preventDefault();
        this.brushSize += e.deltaY > 0 ? -1 : 1;
        this.brushSize = Math.max(1, Math.min(100, this.brushSize));
        document.getElementById('brushSizeValue').textContent = this.brushSize + 'px';
        document.getElementById('brushSize').value = this.brushSize;
    }

    handleKeyPress(e) {
        switch(e.key.toLowerCase()) {
            case ' ':
                this.togglePause();
                break;
            case 'c':
                this.clear();
                break;
        }
    }

    placeElement(centerX, centerY) {
        const radius = this.brushSize;
        
        for (let x = centerX - radius; x <= centerX + radius; x++) {
            for (let y = centerY - radius; y <= centerY + radius; y++) {
                const dist = Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2);
                
                if (dist <= radius && !this.pixelMap.isOutOfBounds(x, y)) {
                    if (this.pixelMap.isEmpty(x, y) && this.pixelMap.pixelCount < this.settings.maxPixels) {
                        const pixel = new Pixel(this.currentElement, x, y);
                        this.pixelMap.set(x, y, pixel);
                        this.updateQueue.push(pixel);
                    }
                }
            }
        }
    }

    togglePause() {
        this.paused = !this.paused;
    }

    update() {
        if (this.paused) return;
        
        for (let i = 0; i < this.speed; i++) {
            this.tick++;
            this.simulationStep();
        }
    }

    simulationStep() {
        this.shuffleArray(this.updateQueue);
        
        const newQueue = [];
        
        for (let pixel of this.updateQueue) {
            if (pixel.lastUpdate === this.tick || !pixel) continue;
            
            const data = elementData[pixel.element];
            if (!data) continue;
            
            if (data.behavior) {
                this.applyBehavior(pixel, data);
            }
            
            this.applyPhysics(pixel, data);
            this.checkReactions(pixel, data);
            this.updateTemperature(pixel, data);
            this.checkStateChange(pixel, data);
            
            pixel.lastUpdate = this.tick;
            newQueue.push(pixel);
        }
        
        this.updateQueue = newQueue;
    }

    applyBehavior(pixel, data) {
        if (!data.movable) return;
        
        switch(data.behavior) {
            case 'powder':
                this.applyPowderBehavior(pixel);
                break;
            case 'liquid':
                this.applyLiquidBehavior(pixel, data);
                break;
            case 'gas':
                this.applyGasBehavior(pixel);
                break;
            case 'fire':
                this.applyFireBehavior(pixel);
                break;
            case 'cloner':
                this.applyClonerbehavior(pixel);
                break;
        }
    }

    applyPowderBehavior(pixel) {
        if (this.tryMove(pixel, pixel.x, pixel.y + 1)) return;
        
        if (Math.random() > 0.5) {
            if (this.tryMove(pixel, pixel.x + 1, pixel.y + 1)) return;
            this.tryMove(pixel, pixel.x - 1, pixel.y + 1);
        } else {
            if (this.tryMove(pixel, pixel.x - 1, pixel.y + 1)) return;
            this.tryMove(pixel, pixel.x + 1, pixel.y + 1);
        }
    }

    applyLiquidBehavior(pixel, data) {
        const viscosity = data.viscosity || 1;
        
        if (Math.random() > (1 / viscosity)) return;
        
        if (this.tryMove(pixel, pixel.x, pixel.y + 1)) return;
        
        const directions = [[-1, 0], [1, 0]];
        this.shuffleArray(directions);
        
        for (let dir of directions) {
            if (this.tryMove(pixel, pixel.x + dir[0], pixel.y + 1)) return;
        }
        
        for (let dir of directions) {
            if (this.tryMove(pixel, pixel.x + dir[0], pixel.y)) return;
        }
    }

    applyGasBehavior(pixel) {
        const directions = [
            [0, -1], [0, 1], [-1, 0], [1, 0],
            [-1, -1], [-1, 1], [1, -1], [1, 1]
        ];
        this.shuffleArray(directions);
        
        for (let dir of directions) {
            if (this.tryMove(pixel, pixel.x + dir[0], pixel.y + dir[1])) return;
        }
    }

    applyFireBehavior(pixel) {
        pixel.temp = Math.max(pixel.temp - 2, 20);
        if (pixel.temp <= 20) {
            this.pixelMap.delete(pixel.x, pixel.y);
            return;
        }
        this.applyGasBehavior(pixel);
    }

    applyClonerbehavior(pixel) {
        // Find adjacent elements and clone them
        const adjacent = [
            [0, -1], [0, 1], [-1, 0], [1, 0],
            [-1, -1], [-1, 1], [1, -1], [1, 1]
        ];
        
        for (let [dx, dy] of adjacent) {
            const nx = pixel.x + dx;
            const ny = pixel.y + dy;
            const target = this.pixelMap.get(nx, ny);
            
            if (target && Math.random() < 0.1) {
                const clone = new Pixel(target.element, pixel.x + (Math.random() * 2 - 1), pixel.y + (Math.random() * 2 - 1));
                this.pixelMap.set(clone.x, clone.y, clone);
                this.updateQueue.push(clone);
            }
        }
    }

    applyPhysics(pixel, data) {
        if (pixel.temp > 373) {
            pixel.burning = true;
        }
    }

    checkReactions(pixel, data) {
        if (!data.reactions) return;
        
        const adjacent = [
            [0, -1], [0, 1], [-1, 0], [1, 0],
            [-1, -1], [-1, 1], [1, -1], [1, 1]
        ];
        
        for (let [dx, dy] of adjacent) {
            const nx = pixel.x + dx;
            const ny = pixel.y + dy;
            const target = this.pixelMap.get(nx, ny);
            
            if (!target) continue;
            
            const reaction = data.reactions[target.element];
            if (!reaction) continue;
            
            if (reaction.result) {
                pixel.element = reaction.result;
                pixel.color = elementData[reaction.result]?.color || pixel.color;
                
                // Handle explosions
                if (reaction.explosive) {
                    this.createExplosion(pixel.x, pixel.y, reaction.force || 3);
                }
            }
        }
    }

    createExplosion(x, y, force) {
        const radius = force * 3;
        for (let ox = -radius; ox <= radius; ox++) {
            for (let oy = -radius; oy <= radius; oy++) {
                const dist = Math.sqrt(ox * ox + oy * oy);
                if (dist <= radius && Math.random() < (1 - dist / radius)) {
                    this.pixelMap.delete(x + ox, y + oy);
                }
            }
        }
    }

    updateTemperature(pixel, data) {
        if (data.conduct) {
            const adjacent = [
                [0, -1], [0, 1], [-1, 0], [1, 0]
            ];
            
            for (let [dx, dy] of adjacent) {
                const target = this.pixelMap.get(pixel.x + dx, pixel.y + dy);
                if (!target) continue;
                
                const tempDiff = pixel.temp - target.temp;
                const transfer = tempDiff * data.conduct * this.settings.heatTransfer;
                
                pixel.temp -= transfer;
                target.temp += transfer;
            }
        }
        
        if (pixel.temp > this.settings.airTemp) {
            pixel.temp -= 0.01;
        }
    }

    checkStateChange(pixel, data) {
        if (data.tempHigh && pixel.temp >= data.tempHigh && data.stateHigh) {
            const newElement = data.stateHigh;
            pixel.element = newElement;
            pixel.color = elementData[newElement]?.color || pixel.color;
        } else if (data.tempLow && pixel.temp <= data.tempLow && data.stateLow) {
            const newElement = data.stateLow;
            pixel.element = newElement;
            pixel.color = elementData[newElement]?.color || pixel.color;
        }
    }

    tryMove(pixel, newX, newY) {
        if (this.pixelMap.isOutOfBounds(newX, newY)) {
            return false;
        }
        
        const target = this.pixelMap.get(newX, newY);
        
        if (target === null) {
            this.pixelMap.swapPixels(pixel.x, pixel.y, newX, newY);
            pixel.x = newX;
            pixel.y = newY;
            return true;
        }
        
        const myData = elementData[pixel.element];
        const targetData = elementData[target.element];
        
        if (myData.density && targetData.density && myData.density > targetData.density) {
            this.pixelMap.swapPixels(pixel.x, pixel.y, newX, newY);
            pixel.x = newX;
            pixel.y = newY;
            return true;
        }
        
        return false;
    }

    render() {
        this.ctx.fillStyle = this.backgroundColor;
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        const imageData = this.ctx.createImageData(this.width, this.height);
        const data = imageData.data;
        
        for (let x = 0; x < this.width; x++) {
            for (let y = 0; y < this.height; y++) {
                const pixel = this.pixelMap.get(x, y);
                const index = (y * this.width + x) * 4;
                
                if (pixel) {
                    const rgb = this.hexToRgb(pixel.color);
                    data[index] = rgb.r;
                    data[index + 1] = rgb.g;
                    data[index + 2] = rgb.b;
                    data[index + 3] = 255;
                }
            }
        }
        
        this.ctx.putImageData(imageData, 0, 0);
        this.stats.pixelCount = this.pixelMap.pixelCount;
    }

    gameLoop() {
        const now = Date.now();
        const deltaTime = (now - this.lastFrameTime) / 1000;
        this.lastFrameTime = now;
        
        this.update();
        this.render();
        
        this.frameCount++;
        if (this.frameCount % 30 === 0) {
            this.stats.fps = Math.round(1 / deltaTime);
        }
        
        requestAnimationFrame(() => this.gameLoop());
    }

    start() {
        this.gameLoop();
    }

    clear() {
        this.pixelMap.clear();
        this.updateQueue = [];
    }

    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : { r: 128, g: 128, b: 128 };
    }

    setBackground(color) {
        this.backgroundColor = color;
        localStorage.setItem('selectedBackground', color);
    }

    saveSim() {
        const saveData = {
            tick: this.tick,
            pixels: [],
            background: this.backgroundColor
        };
        
        for (let x = 0; x < this.width; x++) {
            for (let y = 0; y < this.height; y++) {
                const pixel = this.pixelMap.get(x, y);
                if (pixel) {
                    saveData.pixels.push({
                        element: pixel.element,
                        x: pixel.x,
                        y: pixel.y,
                        temp: pixel.temp
                    });
                }
            }
        }
        
        localStorage.setItem('fallingSandSave', JSON.stringify(saveData));
        alert('Simulation saved!');
    }

    loadSim() {
        const saveData = JSON.parse(localStorage.getItem('fallingSandSave'));
        if (!saveData) {
            alert('No save found!');
            return;
        }
        
        this.clear();
        if (saveData.background) this.setBackground(saveData.background);
        
        for (let pixelData of saveData.pixels) {
            const pixel = new Pixel(pixelData.element, pixelData.x, pixelData.y);
            pixel.temp = pixelData.temp;
            this.pixelMap.set(pixelData.x, pixelData.y, pixel);
            this.updateQueue.push(pixel);
        }
        
        alert('Simulation loaded!');
    }
}