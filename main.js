/**
 * Main Game Entry Point
 * Initializes and runs the falling sand game
 */

// Game configuration
const CONFIG = {
    CANVAS_WIDTH: 1024,
    CANVAS_HEIGHT: 768,
    TARGET_FPS: 60,
    DEFAULT_ELEMENT: 'sand',
    DEFAULT_BRUSH_SIZE: 5,
    MAX_PIXELS: 50000
};

// Global game instance
let gameEngine = null;
let uiManager = null;

// Initialization
function initializeGame() {
    console.log('Initializing Falling Sand Game...');
    console.log('Elements loaded:', Object.keys(elementData).length);
    console.log('Categories:', Object.keys(elementCategories).length);
    
    // Log some statistics
    const stats = {
        totalElements: Object.keys(elementData).length,
        byCategory: {},
        byState: {}
    };
    
    Object.entries(elementData).forEach(([key, data]) => {
        stats.byCategory[data.category] = (stats.byCategory[data.category] || 0) + 1;
        stats.byState[data.state] = (stats.byState[data.state] || 0) + 1;
    });
    
    console.log('Statistics:', stats);
}

// Page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initializeGame();
    });
} else {
    initializeGame();
}

// Export for console access
window.CONFIG = CONFIG;
window.elementData = elementData;
window.elementCategories = elementCategories;