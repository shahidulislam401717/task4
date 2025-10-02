const ArgumentParser = require('./lib/argumentParser');
const Game = require('./lib/Game');

async function main() {
    try {
        const args = process.argv.slice(2);
        const config = ArgumentParser.parse(args);

        const game = new Game(config);
        await game.play();

    } catch (error) {
        console.error(`\n❌ Error: ${error.message}`);
        process.exit(1);
    }
}

if (require.main === module) {
    main();
}