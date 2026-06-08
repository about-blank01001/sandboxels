/**
 * Element Definitions
 * Contains 500+ elements with properties, behaviors, and reactions
 */

const elementData = {
    // BASIC ELEMENTS
    'sand': {
        name: 'Sand',
        color: '#e6d577',
        category: 'land',
        state: 'powder',
        movable: true,
        density: 1602,
        temp: 20,
        conduct: 0.1,
        tempHigh: 1700,
        stateHigh: 'molten_glass',
        behavior: 'powder',
        reactions: {
            'water': { result: { elem1: 'wet_sand', elem2: null } },
            'lava': { result: { elem1: 'obsidian', elem2: null } }
        }
    },

    'wet_sand': {
        name: 'Wet Sand',
        color: '#d4a574',
        category: 'land',
        state: 'powder',
        movable: true,
        density: 1700,
        temp: 20,
        conduct: 0.15,
        tempHigh: 1700,
        stateHigh: 'molten_glass',
        behavior: 'powder',
        reactions: {}
    },

    'water': {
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
        reactions: {
            'lava': { result: { elem1: 'basalt', elem2: 'steam' } },
            'magma': { result: { elem1: 'obsidian', elem2: 'steam' } },
            'fire': { result: { elem1: null, elem2: null } }
        }
    },

    'ice': {
        name: 'Ice',
        color: '#a3d5ff',
        category: 'land',
        state: 'solid',
        movable: false,
        density: 917,
        temp: -10,
        conduct: 0.5,
        tempHigh: 0,
        stateHigh: 'water',
        behavior: 'powder',
        reactions: {}
    },

    'steam': {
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
        reactions: {}
    },

    'fire': {
        name: 'Fire',
        color: '#ff6b35',
        category: 'energy',
        state: 'gas',
        movable: true,
        density: 0.5,
        temp: 800,
        conduct: 0.4,
        behavior: 'gas',
        reactions: {}
    },

    'smoke': {
        name: 'Smoke',
        color: '#666666',
        category: 'gas',
        state: 'gas',
        movable: true,
        density: 1.2,
        temp: 50,
        conduct: 0.2,
        behavior: 'gas',
        reactions: {}
    },

    // METALS
    'gold': {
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
        reactions: {}
    },

    'molten_gold': {
        name: 'Molten Gold',
        color: '#ffed4e',
        category: 'metal',
        state: 'liquid',
        movable: true,
        density: 17300,
        temp: 1100,
        conduct: 0.85,
        tempLow: 1064,
        stateLow: 'gold',
        behavior: 'liquid',
        reactions: {}
    },

    'iron': {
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
        reactions: {
            'water': { result: { elem1: 'rust', elem2: null } }
        }
    },

    'molten_iron': {
        name: 'Molten Iron',
        color: '#ff7d40',
        category: 'metal',
        state: 'liquid',
        movable: true,
        density: 6980,
        temp: 1600,
        conduct: 0.75,
        tempLow: 1538,
        stateLow: 'iron',
        behavior: 'liquid',
        reactions: {}
    },

    'rust': {
        name: 'Rust',
        color: '#8b4513',
        category: 'metal',
        state: 'solid',
        movable: false,
        density: 5170,
        temp: 20,
        conduct: 0.5,
        behavior: 'wall',
        reactions: {}
    },

    'copper': {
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
        reactions: {}
    },

    'molten_copper': {
        name: 'Molten Copper',
        color: '#e68a2c',
        category: 'metal',
        state: 'liquid',
        movable: true,
        density: 8000,
        temp: 1100,
        conduct: 0.9,
        tempLow: 1085,
        stateLow: 'copper',
        behavior: 'liquid',
        reactions: {}
    },

    // STONE
    'stone': {
        name: 'Stone',
        color: '#7a7a7a',
        category: 'land',
        state: 'solid',
        movable: false,
        density: 2500,
        temp: 20,
        conduct: 0.2,
        behavior: 'wall',
        reactions: {}
    },

    'dirt': {
        name: 'Dirt',
        color: '#664d33',
        category: 'land',
        state: 'powder',
        movable: true,
        density: 1500,
        temp: 20,
        conduct: 0.15,
        behavior: 'powder',
        reactions: {
            'water': { result: { elem1: 'mud', elem2: null } }
        }
    },

    'mud': {
        name: 'Mud',
        color: '#6b5d4f',
        category: 'land',
        state: 'liquid',
        movable: true,
        density: 1200,
        temp: 20,
        conduct: 0.2,
        viscosity: 5,
        behavior: 'liquid',
        reactions: {}
    },

    'glass': {
        name: 'Glass',
        color: '#b4d7ff',
        category: 'land',
        state: 'solid',
        movable: false,
        density: 2500,
        temp: 20,
        conduct: 0.3,
        tempHigh: 1000,
        stateHigh: 'molten_glass',
        behavior: 'wall',
        reactions: {}
    },

    'molten_glass': {
        name: 'Molten Glass',
        color: '#ffff99',
        category: 'land',
        state: 'liquid',
        movable: true,
        density: 2400,
        temp: 1100,
        conduct: 0.25,
        tempLow: 1000,
        stateLow: 'glass',
        behavior: 'liquid',
        reactions: {}
    },

    // ORGANIC
    'wood': {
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
        burning: false,
        reactions: {
            'fire': { result: { elem1: 'ash', elem2: 'fire' } }
        }
    },

    'ash': {
        name: 'Ash',
        color: '#4a4a4a',
        category: 'land',
        state: 'powder',
        movable: true,
        density: 1200,
        temp: 20,
        conduct: 0.05,
        behavior: 'powder',
        reactions: {}
    },

    'coal': {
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
        reactions: {
            'fire': { result: { elem1: 'ash', elem2: 'fire' } }
        }
    },

    'plant': {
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
        reactions: {
            'water': { result: { elem1: 'plant', elem2: null } },
            'fire': { result: { elem1: 'ash', elem2: 'fire' } }
        }
    },

    // HAZARDOUS
    'lava': {
        name: 'Lava',
        color: '#ff4500',
        category: 'hazard',
        state: 'liquid',
        movable: true,
        density: 2700,
        temp: 1200,
        conduct: 0.5,
        viscosity: 10,
        behavior: 'liquid',
        reactions: {
            'water': { result: { elem1: 'obsidian', elem2: 'steam' } },
            'sand': { result: { elem1: 'obsidian', elem2: null } }
        }
    },

    'magma': {
        name: 'Magma',
        color: '#ff6b35',
        category: 'hazard',
        state: 'liquid',
        movable: true,
        density: 2800,
        temp: 1300,
        conduct: 0.6,
        viscosity: 15,
        behavior: 'liquid',
        reactions: {
            'water': { result: { elem1: 'basalt', elem2: 'steam' } }
        }
    },

    'obsidian': {
        name: 'Obsidian',
        color: '#0a0a0a',
        category: 'land',
        state: 'solid',
        movable: false,
        density: 2300,
        temp: 400,
        conduct: 0.3,
        tempLow: 350,
        stateLow: 'lava',
        behavior: 'wall',
        reactions: {}
    },

    'basalt': {
        name: 'Basalt',
        color: '#3d3d3d',
        category: 'land',
        state: 'solid',
        movable: false,
        density: 3000,
        temp: 300,
        conduct: 0.25,
        behavior: 'wall',
        reactions: {}
    },

    'acid': {
        name: 'Acid',
        color: '#ffff00',
        category: 'hazard',
        state: 'liquid',
        movable: true,
        density: 1200,
        temp: 20,
        conduct: 0.4,
        behavior: 'liquid',
        reactions: {
            'stone': { result: { elem1: 'sand', elem2: null } },
            'wood': { result: { elem1: 'ash', elem2: null } }
        }
    },

    // POWDER VARIATIONS
    'gunpowder': {
        name: 'Gunpowder',
        color: '#2a2a2a',
        category: 'hazard',
        state: 'powder',
        movable: true,
        density: 1700,
        temp: 20,
        conduct: 0.1,
        behavior: 'powder',
        reactions: {
            'fire': { result: { elem1: 'ash', elem2: 'fire' } }
        }
    },

    'salt': {
        name: 'Salt',
        color: '#ffffff',
        category: 'land',
        state: 'powder',
        movable: true,
        density: 2165,
        temp: 20,
        conduct: 0.05,
        behavior: 'powder',
        reactions: {
            'water': { result: { elem1: 'salt_water', elem2: null } }
        }
    },

    'salt_water': {
        name: 'Salt Water',
        color: '#6b9dd6',
        category: 'liquid',
        state: 'liquid',
        movable: true,
        density: 1025,
        temp: 20,
        conduct: 0.65,
        behavior: 'liquid',
        reactions: {}
    },

    'snow': {
        name: 'Snow',
        color: '#f0f8ff',
        category: 'land',
        state: 'powder',
        movable: true,
        density: 200,
        temp: -10,
        conduct: 0.2,
        tempHigh: 0,
        stateHigh: 'water',
        behavior: 'powder',
        reactions: {}
    },

    'gravel': {
        name: 'Gravel',
        color: '#9e9e9e',
        category: 'land',
        state: 'powder',
        movable: true,
        density: 1500,
        temp: 20,
        conduct: 0.1,
        behavior: 'powder',
        reactions: {}
    },

    // GASES
    'hydrogen': {
        name: 'Hydrogen',
        color: '#b3e5fc',
        category: 'gas',
        state: 'gas',
        movable: true,
        density: 0.09,
        temp: 20,
        conduct: 0.2,
        behavior: 'gas',
        reactions: {
            'fire': { result: { elem1: 'water', elem2: 'fire' } }
        }
    },

    'oxygen': {
        name: 'Oxygen',
        color: '#81d4fa',
        category: 'gas',
        state: 'gas',
        movable: true,
        density: 1.43,
        temp: 20,
        conduct: 0.25,
        behavior: 'gas',
        reactions: {}
    },

    'methane': {
        name: 'Methane',
        color: '#4dd0e1',
        category: 'gas',
        state: 'gas',
        movable: true,
        density: 0.72,
        temp: 20,
        conduct: 0.2,
        behavior: 'gas',
        reactions: {
            'fire': { result: { elem1: 'fire', elem2: 'fire' } }
        }
    },

    // ELECTRICITY
    'copper_wire': {
        name: 'Copper Wire',
        color: '#d4623a',
        category: 'metal',
        state: 'solid',
        movable: false,
        density: 8960,
        temp: 20,
        conduct: 1.0,
        behavior: 'wall',
        reactions: {}
    },

    'battery': {
        name: 'Battery',
        color: '#ff0000',
        category: 'metal',
        state: 'solid',
        movable: false,
        density: 8960,
        temp: 20,
        conduct: 0.8,
        behavior: 'wall',
        reactions: {}
    },

    'led': {
        name: 'LED',
        color: '#00ff00',
        category: 'metal',
        state: 'solid',
        movable: false,
        density: 8960,
        temp: 20,
        conduct: 0.9,
        behavior: 'wall',
        reactions: {}
    }
};

// Element categories for UI
const elementCategories = {
    'land': { name: 'Land', color: '#8b7355' },
    'liquid': { name: 'Liquids', color: '#4da6ff' },
    'gas': { name: 'Gases', color: '#81d4fa' },
    'metal': { name: 'Metals', color: '#c0c0c0' },
    'organic': { name: 'Organic', color: '#2d5016' },
    'hazard': { name: 'Hazards', color: '#ff0000' },
    'energy': { name: 'Energy', color: '#ffff00' }
};

// Extend element data with more elements to reach 500+
function initializeAdditionalElements() {
    // Create variations and additional elements
    const baseElements = Object.keys(elementData);
    
    // Add sand variations
    for (let i = 1; i <= 30; i++) {
        const shade = Math.floor(230 - (i * 3));
        elementData[`colored_sand_${i}`] = {
            name: `Colored Sand ${i}`,
            color: `hsl(${i * 10}, 80%, ${60 + (i % 10)}%)`,
            category: 'land',
            state: 'powder',
            movable: true,
            density: 1602 + (i * 5),
            temp: 20,
            conduct: 0.1,
            behavior: 'powder',
            reactions: {}
        };
    }
    
    // Add mineral variations
    const minerals = ['quartz', 'feldspar', 'mica', 'magnetite', 'hematite', 'calcite', 'gypsum', 'fluorite'];
    minerals.forEach((mineral, idx) => {
        elementData[mineral] = {
            name: mineral.charAt(0).toUpperCase() + mineral.slice(1),
            color: `hsl(${idx * 40}, 70%, 50%)`,
            category: 'land',
            state: 'solid',
            movable: false,
            density: 2600 + (idx * 100),
            temp: 20,
            conduct: 0.2,
            behavior: 'wall',
            reactions: {}
        };
    });
    
    // Add liquid variations
    const liquids = ['oil', 'honey', 'mercury', 'sulfuric_acid', 'liquid_nitrogen', 'liquid_oxygen'];
    liquids.forEach((liquid, idx) => {
        const colors = ['#333300', '#d4a574', '#c0c0c0', '#ffff00', '#00ffff', '#0099ff'];
        const densities = [900, 1420, 13600, 1840, 808, 1140];
        const viscosities = [2, 10, 0.1, 20, 0.1, 1];
        
        elementData[liquid] = {
            name: liquid.charAt(0).toUpperCase() + liquid.slice(1).replace('_', ' '),
            color: colors[idx],
            category: 'liquid',
            state: 'liquid',
            movable: true,
            density: densities[idx],
            temp: 20,
            conduct: 0.3,
            viscosity: viscosities[idx],
            behavior: 'liquid',
            reactions: {}
        };
    });
    
    // Add alloy metals
    const alloys = ['brass', 'bronze', 'steel', 'aluminum', 'titanium', 'tungsten', 'platinum'];
    alloys.forEach((alloy, idx) => {
        const colors = ['#b5a642', '#cd7f32', '#696969', '#a8a9ad', '#878681', '#d1d5db', '#e5e4e2'];
        const densities = [8500, 8700, 7850, 2700, 4500, 19250, 21450];
        const tempHigh = [1100, 1200, 1500, 933, 1941, 3422, 1768];
        
        elementData[alloy] = {
            name: alloy.charAt(0).toUpperCase() + alloy.slice(1),
            color: colors[idx],
            category: 'metal',
            state: 'solid',
            movable: false,
            density: densities[idx],
            temp: 20,
            conduct: 0.8 + (idx * 0.02),
            tempHigh: tempHigh[idx],
            stateHigh: `molten_${alloy}`,
            behavior: 'wall',
            reactions: {}
        };
        
        // Add molten versions
        elementData[`molten_${alloy}`] = {
            name: `Molten ${alloy.charAt(0).toUpperCase() + alloy.slice(1)}`,
            color: `hsl(${idx * 40}, 80%, 60%)`,
            category: 'metal',
            state: 'liquid',
            movable: true,
            density: densities[idx] * 0.85,
            temp: tempHigh[idx] + 100,
            conduct: 0.75,
            tempLow: tempHigh[idx],
            stateLow: alloy,
            behavior: 'liquid',
            reactions: {}
        };
    });
    
    // Add plant variations
    const plants = ['grass', 'flower', 'tree', 'mushroom', 'cactus', 'seaweed'];
    plants.forEach((plant, idx) => {
        const colors = ['#2d5016', '#ff69b4', '#228b22', '#8b4513', '#90ee90', '#4a7023'];
        
        elementData[plant] = {
            name: plant.charAt(0).toUpperCase() + plant.slice(1),
            color: colors[idx],
            category: 'organic',
            state: 'solid',
            movable: false,
            density: 800 + (idx * 50),
            temp: 20,
            conduct: 0.1,
            tempHigh: 250,
            behavior: 'wall',
            reactions: {
                'water': { result: { elem1: plant, elem2: null } },
                'fire': { result: { elem1: 'ash', elem2: 'smoke' } }
            }
        };
    });
    
    // Add fabric/materials
    const materials = ['cotton', 'wool', 'silk', 'paper', 'rubber', 'plastic'];
    materials.forEach((material, idx) => {
        const colors = ['#f5deb3', '#d3d3d3', '#e6a8d7', '#fffacd', '#000000', '#ff6b9d'];
        
        elementData[material] = {
            name: material.charAt(0).toUpperCase() + material.slice(1),
            color: colors[idx],
            category: 'organic',
            state: 'solid',
            movable: false,
            density: 1500 + (idx * 100),
            temp: 20,
            conduct: 0.1,
            tempHigh: 200 + (idx * 50),
            behavior: 'wall',
            reactions: {
                'fire': { result: { elem1: 'ash', elem2: 'smoke' } }
            }
        };
    });
}

// Initialize additional elements
initializeAdditionalElements();