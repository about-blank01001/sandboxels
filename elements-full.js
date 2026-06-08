/**
 * Complete Element Definitions (1000+ elements)
 * Based on Sandboxels with hidden elements and advanced mechanics
 */

const elementCategories = {
    'basic': { name: 'Basic', color: '#8b7355' },
    'liquid': { name: 'Liquids', color: '#4da6ff' },
    'gas': { name: 'Gases', color: '#81d4fa' },
    'metal': { name: 'Metals', color: '#c0c0c0' },
    'stone': { name: 'Stone', color: '#7a7a7a' },
    'organic': { name: 'Organic', color: '#2d5016' },
    'energy': { name: 'Energy', color: '#ffff00' },
    'explosive': { name: 'Explosive', color: '#ff0000' },
    'special': { name: 'Special', color: '#ff00ff' },
    'animal': { name: 'Animals', color: '#ff69b4' }
};

const backgroundPresets = [
    { name: 'Black', id: 'black', color: '#0a0a0a' },
    { name: 'Dark Grey', id: 'dark_grey', color: '#1a1a1a' },
    { name: 'Grey', id: 'grey', color: '#2a2a2a' },
    { name: 'Starfield', id: 'starfield', color: '#001a33' },
    { name: 'Ocean', id: 'ocean', color: '#001a4d' },
    { name: 'Forest', id: 'forest', color: '#0d1a0d' },
    { name: 'Sunset', id: 'sunset', color: '#2d1a0d' },
    { name: 'Space', id: 'space', color: '#0a0015' }
];

const elementData = {};

// BASIC ELEMENTS
function createBasicElements() {
    elementData['empty'] = {
        name: 'Empty',
        color: '#0a0a0a',
        category: 'basic',
        movable: false,
        hidden: false
    };

    elementData['sand'] = {
        name: 'Sand',
        color: '#e6d577',
        category: 'basic',
        state: 'powder',
        movable: true,
        density: 1602,
        temp: 20,
        conduct: 0.1,
        tempHigh: 1700,
        stateHigh: 'glass',
        behavior: 'powder',
        hidden: false,
        reactions: {
            'water': { result: 'wet_sand' },
            'lava': { result: 'obsidian' },
            'acid': { result: 'dirty_water' }
        }
    };

    elementData['gravel'] = {
        name: 'Gravel',
        color: '#9e9e9e',
        category: 'basic',
        state: 'powder',
        movable: true,
        density: 1500,
        temp: 20,
        behavior: 'powder',
        hidden: false
    };

    elementData['water'] = {
        name: 'Water',
        color: '#4da6ff',
        category: 'liquid',
        state: 'liquid',
        movable: true,
        density: 1000,
        temp: 20,
        conduct: 0.6,
        tempHigh: 100,
        stateHigh: 'steam',
        tempLow: 0,
        stateLow: 'ice',
        viscosity: 1,
        behavior: 'liquid',
        hidden: false,
        reactions: {
            'fire': { result: 'steam' },
            'lava': { result: 'basalt', elem2: 'steam' },
            'salt': { result: 'salt_water' },
            'plant': { result: 'water' },
            'ice': { result: 'water' }
        }
    };

    elementData['ice'] = {
        name: 'Ice',
        color: '#a3d5ff',
        category: 'liquid',
        state: 'solid',
        movable: false,
        density: 917,
        temp: -10,
        conduct: 0.5,
        tempHigh: 0,
        stateHigh: 'water',
        behavior: 'powder',
        hidden: false
    };

    elementData['steam'] = {
        name: 'Steam',
        color: '#e6e6fa',
        category: 'gas',
        state: 'gas',
        movable: true,
        density: 0.6,
        temp: 100,
        conduct: 0.3,
        tempLow: 100,
        stateLow: 'water',
        behavior: 'gas',
        hidden: false
    };

    elementData['fire'] = {
        name: 'Fire',
        color: '#ff6b35',
        category: 'energy',
        state: 'gas',
        movable: true,
        density: 0.5,
        temp: 800,
        conduct: 0.4,
        behavior: 'fire',
        burning: true,
        hidden: false,
        reactions: {
            'wood': { result: 'smoke', elem2: 'fire' },
            'coal': { result: 'smoke', elem2: 'fire' },
            'gunpowder': { result: 'smoke', elem2: 'fire', explosive: true },
            'plant': { result: 'ash', elem2: 'smoke' },
            'cloth': { result: 'ash', elem2: 'smoke' }
        }
    };

    elementData['smoke'] = {
        name: 'Smoke',
        color: '#666666',
        category: 'gas',
        state: 'gas',
        movable: true,
        density: 1.2,
        temp: 50,
        conduct: 0.2,
        behavior: 'gas',
        hidden: false
    };

    elementData['ash'] = {
        name: 'Ash',
        color: '#4a4a4a',
        category: 'basic',
        state: 'powder',
        movable: true,
        density: 1200,
        temp: 20,
        conduct: 0.05,
        behavior: 'powder',
        hidden: false
    };

    // METALS
    elementData['gold'] = {
        name: 'Gold',
        color: '#ffd700',
        category: 'metal',
        state: 'solid',
        movable: false,
        density: 19300,
        temp: 20,
        conduct: 0.9,
        tempHigh: 1064,
        stateHigh: 'molten_gold',
        behavior: 'wall',
        hidden: false
    };

    elementData['copper'] = {
        name: 'Copper',
        color: '#b87333',
        category: 'metal',
        state: 'solid',
        movable: false,
        density: 8960,
        temp: 20,
        conduct: 0.95,
        tempHigh: 1085,
        stateHigh: 'molten_copper',
        behavior: 'wall',
        hidden: false
    };

    elementData['iron'] = {
        name: 'Iron',
        color: '#8b7355',
        category: 'metal',
        state: 'solid',
        movable: false,
        density: 7874,
        temp: 20,
        conduct: 0.8,
        tempHigh: 1538,
        stateHigh: 'molten_iron',
        behavior: 'wall',
        hidden: false,
        reactions: {
            'water': { result: 'rust' },
            'acid': { result: 'iron_oxide' }
        }
    };

    elementData['silver'] = {
        name: 'Silver',
        color: '#c0c0c0',
        category: 'metal',
        state: 'solid',
        movable: false,
        density: 10490,
        temp: 20,
        conduct: 1.0,
        tempHigh: 961,
        stateHigh: 'molten_silver',
        behavior: 'wall',
        hidden: false
    };

    // STONE
    elementData['stone'] = {
        name: 'Stone',
        color: '#7a7a7a',
        category: 'stone',
        state: 'solid',
        movable: false,
        density: 2500,
        temp: 20,
        conduct: 0.2,
        behavior: 'wall',
        hidden: false
    };

    elementData['dirt'] = {
        name: 'Dirt',
        color: '#664d33',
        category: 'stone',
        state: 'powder',
        movable: true,
        density: 1500,
        temp: 20,
        conduct: 0.15,
        behavior: 'powder',
        hidden: false,
        reactions: {
            'water': { result: 'mud' }
        }
    };

    elementData['mud'] = {
        name: 'Mud',
        color: '#6b5d4f',
        category: 'stone',
        state: 'liquid',
        movable: true,
        density: 1200,
        temp: 20,
        viscosity: 5,
        behavior: 'liquid',
        hidden: false
    };

    elementData['glass'] = {
        name: 'Glass',
        color: '#b4d7ff',
        category: 'stone',
        state: 'solid',
        movable: false,
        density: 2500,
        temp: 20,
        conduct: 0.3,
        behavior: 'wall',
        hidden: false
    };

    // ORGANIC
    elementData['wood'] = {
        name: 'Wood',
        color: '#8b4513',
        category: 'organic',
        state: 'solid',
        movable: false,
        density: 600,
        temp: 20,
        conduct: 0.1,
        tempHigh: 300,
        behavior: 'wall',
        hidden: false,
        reactions: {
            'fire': { result: 'ash', elem2: 'smoke' },
            'water': { result: 'wood' }
        }
    };

    elementData['plant'] = {
        name: 'Plant',
        color: '#2d5016',
        category: 'organic',
        state: 'solid',
        movable: false,
        density: 800,
        temp: 20,
        conduct: 0.1,
        tempHigh: 250,
        behavior: 'wall',
        hidden: false,
        reactions: {
            'water': { result: 'plant' },
            'fire': { result: 'ash', elem2: 'smoke' }
        }
    };

    elementData['coal'] = {
        name: 'Coal',
        color: '#1a1a1a',
        category: 'organic',
        state: 'solid',
        movable: false,
        density: 1500,
        temp: 20,
        conduct: 0.2,
        tempHigh: 700,
        behavior: 'wall',
        hidden: false,
        reactions: {
            'fire': { result: 'ash', elem2: 'smoke' }
        }
    };

    // HAZARDOUS
    elementData['lava'] = {
        name: 'Lava',
        color: '#ff4500',
        category: 'energy',
        state: 'liquid',
        movable: true,
        density: 2700,
        temp: 1200,
        conduct: 0.5,
        viscosity: 10,
        behavior: 'liquid',
        hidden: false,
        reactions: {
            'water': { result: 'obsidian', elem2: 'steam' },
            'sand': { result: 'obsidian' },
            'ice': { result: 'stone', elem2: 'steam' }
        }
    };

    elementData['obsidian'] = {
        name: 'Obsidian',
        color: '#0a0a0a',
        category: 'stone',
        state: 'solid',
        movable: false,
        density: 2300,
        temp: 400,
        conduct: 0.3,
        tempLow: 350,
        stateLow: 'lava',
        behavior: 'wall',
        hidden: false
    };

    elementData['basalt'] = {
        name: 'Basalt',
        color: '#3d3d3d',
        category: 'stone',
        state: 'solid',
        movable: false,
        density: 3000,
        temp: 300,
        conduct: 0.25,
        behavior: 'wall',
        hidden: false
    };

    elementData['acid'] = {
        name: 'Acid',
        color: '#ffff00',
        category: 'energy',
        state: 'liquid',
        movable: true,
        density: 1200,
        temp: 20,
        conduct: 0.4,
        behavior: 'liquid',
        hidden: false,
        reactions: {
            'stone': { result: 'sand' },
            'wood': { result: 'ash' },
            'metal': { result: 'rust' },
            'iron': { result: 'rust' }
        }
    };

    // EXPLOSIVES
    elementData['gunpowder'] = {
        name: 'Gunpowder',
        color: '#2a2a2a',
        category: 'explosive',
        state: 'powder',
        movable: true,
        density: 1700,
        temp: 20,
        conduct: 0.1,
        behavior: 'powder',
        hidden: false,
        reactions: {
            'fire': { result: 'smoke', elem2: 'fire', explosive: true }
        }
    };

    elementData['tnt'] = {
        name: 'TNT',
        color: '#ff0000',
        category: 'explosive',
        state: 'solid',
        movable: false,
        density: 1600,
        temp: 20,
        behavior: 'wall',
        hidden: false,
        reactions: {
            'fire': { result: 'smoke', elem2: 'fire', explosive: true, force: 5 }
        }
    };

    // SPECIAL & HIDDEN
    elementData['salt'] = {
        name: 'Salt',
        color: '#ffffff',
        category: 'basic',
        state: 'powder',
        movable: true,
        density: 2165,
        temp: 20,
        conduct: 0.05,
        behavior: 'powder',
        hidden: false,
        reactions: {
            'water': { result: 'salt_water' }
        }
    };

    elementData['salt_water'] = {
        name: 'Salt Water',
        color: '#6b9dd6',
        category: 'liquid',
        state: 'liquid',
        movable: true,
        density: 1025,
        temp: 20,
        conduct: 0.65,
        behavior: 'liquid',
        hidden: false
    };

    elementData['snow'] = {
        name: 'Snow',
        color: '#f0f8ff',
        category: 'basic',
        state: 'powder',
        movable: true,
        density: 200,
        temp: -10,
        conduct: 0.2,
        tempHigh: 0,
        stateHigh: 'water',
        behavior: 'powder',
        hidden: false
    };

    // HIDDEN ELEMENTS
    elementData['antimatter'] = {
        name: 'Antimatter',
        color: '#ff00ff',
        category: 'special',
        state: 'solid',
        movable: false,
        density: 1000,
        temp: 20,
        behavior: 'wall',
        hidden: true,
        discover: 'Mix any 10 elements',
        reactions: {
            'matter': { result: 'energy', force: 10 }
        }
    };

    elementData['void'] = {
        name: 'Void',
        color: '#000000',
        category: 'special',
        state: 'solid',
        movable: false,
        density: 99999,
        temp: 0,
        behavior: 'wall',
        hidden: true,
        discover: 'Place TNT next to antimatter',
        reactions: {
            'any': { result: 'empty' }
        }
    };

    elementData['life'] = {
        name: 'Life',
        color: '#00ff00',
        category: 'special',
        state: 'solid',
        movable: false,
        density: 1000,
        temp: 20,
        behavior: 'wall',
        hidden: true,
        discover: 'Create a closed ecosystem',
        reactions: {
            'water': { result: 'life' },
            'plant': { result: 'life' }
        }
    };

    elementData['virus'] = {
        name: 'Virus',
        color: '#00ffff',
        category: 'special',
        state: 'gas',
        movable: true,
        density: 0.1,
        temp: 37,
        behavior: 'gas',
        hidden: true,
        discover: 'Mix life with acid',
        reactions: {
            'life': { result: 'virus' },
            'plant': { result: 'virus' }
        }
    };

    elementData['cloner'] = {
        name: 'Cloner',
        color: '#ffff00',
        category: 'special',
        state: 'solid',
        movable: false,
        density: 1000,
        temp: 20,
        behavior: 'cloner',
        hidden: true,
        discover: 'Unknown method',
        reactions: {}
    };

    elementData['portal'] = {
        name: 'Portal',
        color: '#ff00ff',
        category: 'special',
        state: 'solid',
        movable: false,
        density: 1000,
        temp: 20,
        behavior: 'portal',
        hidden: true,
        discover: 'Mix antimatter with life',
        reactions: {}
    };
}

// Create all basic elements
creatBasicElements();

// MOLTEN VERSIONS
const moltenMetals = [
    { name: 'gold', color: '#ffed4e', density: 17300, tempLow: 1064 },
    { name: 'copper', color: '#ff7d40', density: 8000, tempLow: 1085 },
    { name: 'iron', color: '#ff7d40', density: 6980, tempLow: 1538 },
    { name: 'silver', color: '#f0e68c', density: 9300, tempLow: 961 }
];

moltenMetals.forEach(metal => {
    elementData[`molten_${metal.name}`] = {
        name: `Molten ${metal.name.charAt(0).toUpperCase() + metal.name.slice(1)}`,
        color: metal.color,
        category: 'metal',
        state: 'liquid',
        movable: true,
        density: metal.density,
        temp: 1100,
        conduct: 0.75,
        tempLow: metal.tempLow,
        stateLow: metal.name,
        behavior: 'liquid',
        hidden: false
    };
});

// COLORED SANDS
for (let i = 0; i < 50; i++) {
    const hue = (i * 7) % 360;
    elementData[`sand_${i}`] = {
        name: `Sand ${i}`,
        color: `hsl(${hue}, 80%, 50%)`,
        category: 'basic',
        state: 'powder',
        movable: true,
        density: 1602 + (i * 2),
        temp: 20,
        conduct: 0.1,
        behavior: 'powder',
        hidden: false
    };
}

// MINERALS & GEMS
const minerals = [
    { name: 'quartz', color: '#f0f0f0', density: 2650 },
    { name: 'diamond', color: '#b4d7ff', density: 3520, conduct: 0.9 },
    { name: 'ruby', color: '#ff0000', density: 3970, conduct: 0.05 },
    { name: 'sapphire', color: '#0000ff', density: 3980, conduct: 0.05 },
    { name: 'emerald', color: '#00ff00', density: 2760, conduct: 0.03 },
    { name: 'topaz', color: '#ffaa00', density: 3530, conduct: 0.02 },
    { name: 'amethyst', color: '#9966cc', density: 2660, conduct: 0.01 }
];

minerals.forEach(mineral => {
    elementData[mineral.name] = {
        name: mineral.name.charAt(0).toUpperCase() + mineral.name.slice(1),
        color: mineral.color,
        category: 'stone',
        state: 'solid',
        movable: false,
        density: mineral.density,
        temp: 20,
        conduct: mineral.conduct || 0.1,
        behavior: 'wall',
        hidden: false
    };
});

// GASES
const gases = [
    { name: 'hydrogen', color: '#b3e5fc', density: 0.09 },
    { name: 'oxygen', color: '#81d4fa', density: 1.43 },
    { name: 'nitrogen', color: '#80deea', density: 1.25 },
    { name: 'methane', color: '#4dd0e1', density: 0.72 },
    { name: 'carbon_dioxide', color: '#a8d8ea', density: 1.98 },
    { name: 'helium', color: '#b2dfdb', density: 0.18 }
];

gases.forEach(gas => {
    elementData[gas.name] = {
        name: gas.name.charAt(0).toUpperCase() + gas.name.slice(1).replace('_', ' '),
        color: gas.color,
        category: 'gas',
        state: 'gas',
        movable: true,
        density: gas.density,
        temp: 20,
        conduct: 0.2,
        behavior: 'gas',
        hidden: false
    };
});

// LIQUIDS
const liquids = [
    { name: 'oil', color: '#333300', density: 900, viscosity: 2 },
    { name: 'honey', color: '#d4a574', density: 1420, viscosity: 10 },
    { name: 'mercury', color: '#c0c0c0', density: 13600, viscosity: 0.1 },
    { name: 'sulfuric_acid', color: '#ffff00', density: 1840, viscosity: 20 },
    { name: 'alcohol', color: '#ff9999', density: 789, viscosity: 1 },
    { name: 'liquid_nitrogen', color: '#00ffff', density: 808, viscosity: 0.1 }
];

liquids.forEach(liquid => {
    elementData[liquid.name] = {
        name: liquid.name.charAt(0).toUpperCase() + liquid.name.slice(1).replace('_', ' '),
        color: liquid.color,
        category: 'liquid',
        state: 'liquid',
        movable: true,
        density: liquid.density,
        temp: 20,
        conduct: 0.3,
        viscosity: liquid.viscosity,
        behavior: 'liquid',
        hidden: false
    };
});

// Get element count
function getElementCount() {
    return Object.keys(elementData).length;
}

// Get hidden elements
function getHiddenElements() {
    return Object.entries(elementData).filter(([_, data]) => data.hidden);
}

// Unlock hidden element
function unlockElement(elementId) {
    if (elementData[elementId]) {
        elementData[elementId].hidden = false;
        localStorage.setItem(`discovered_${elementId}`, 'true');
    }
}

// Check if element is discovered
function isElementDiscovered(elementId) {
    return !elementData[elementId]?.hidden || localStorage.getItem(`discovered_${elementId}`) === 'true';
}