/**
 * Main Game Entry Point - Sandboxels Full Version
 */

const CONFIG = {
    TITLE: 'Sandboxels',
    VERSION: '2.0',
    DEFAULT_ELEMENT: 'sand',
    DEFAULT_BRUSH_SIZE: 5,
    MAX_PIXELS: 100000,
    TARGET_FPS: 60
};

function initializeGame() {
    console.log(`%c ${CONFIG.TITLE} v${CONFIG.VERSION}`, 'color: #00ff00; font-size: 16px; font-weight: bold;');
    console.log('Elements loaded:', getElementCount());
    console.log('Hidden elements:', getHiddenElements().length);
    console.log('Categories:', Object.keys(elementCategories).length);
    console.log('Backgrounds:', backgroundPresets.length);
    
    // Log element statistics
    const stats = {
        total: getElementCount(),
        byCategory: {},
        byState: {},
        hidden: 0,
        visible: 0
    };
    
    Object.entries(elementData).forEach(([key, data]) => {
        stats.byCategory[data.category] = (stats.byCategory[data.category] || 0) + 1;
        stats.byState[data.state] = (stats.byState[data.state] || 0) + 1;
        if (data.hidden) {
            stats.hidden++;
        } else {
            stats.visible++;
        }
    });
    
    console.log('Statistics:', stats);
    console.log('By Category:', stats.byCategory);
    console.log('By State:', stats.byState);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeGame);
} else {
    initializeGame();
}

window.CONFIG = CONFIG;
window.elementData = elementData;
window.elementCategories = elementCategories;
window.backgroundPresets = backgroundPresets;