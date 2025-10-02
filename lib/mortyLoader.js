const fs = require('fs');
const path = require('path');

class MortyLoader {
    static load(mortyPath) {
        try {
            const resolvedPath = path.resolve(process.cwd(), mortyPath);
            
            if (!fs.existsSync(resolvedPath)) {
                throw new Error(`Morty implementation not found: ${resolvedPath}`);
            }

            delete require.cache[require.resolve(resolvedPath)];
            const mortyModule = require(resolvedPath);

    
            if (typeof mortyModule === 'function') {
                return new mortyModule();
            } else if (mortyModule.default && typeof mortyModule.default === 'function') {
                return new mortyModule.default();
            } else {
                
                for (const key in mortyModule) {
                    if (typeof mortyModule[key] === 'function' && 
                        mortyModule[key].prototype && 
                        mortyModule[key].prototype.chooseBox) {
                        return new mortyModule[key]();
                    }
                }
                throw new Error('No valid Morty class found');
            }
        } catch (error) {
            throw new Error(`Failed to load Morty: ${error.message}`);
        }
    }
}

module.exports = MortyLoader;