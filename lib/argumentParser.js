class ArgumentParser {
    static parse(args) {
        if (args.length < 2) {
            throw new Error(`
Incorrect number of arguments provided.

Usage: node randm.js <number_of_boxes> <morty_implementation_path>

Arguments:
  number_of_boxes          - An integer greater than 2
  morty_implementation_path - Path to the Morty implementation

Example:
  node randm.js 3 ./morties/ClassicMorty.js

Please provide both required arguments.
            `.trim());
        }

        const numBoxes = parseInt(args[0]);
        if (isNaN(numBoxes) || numBoxes <= 2) {
            throw new Error(`
Invalid number of boxes: "${args[0]}"

The number of boxes must be an integer greater than 2.

Example:
  node randm.js 3 ./morties/ClassicMorty.js

Please provide a valid number of boxes.
            `.trim());
        }

        const mortyPath = args[1];
        if (typeof mortyPath !== 'string' || mortyPath.trim() === '') {
            throw new Error(`
Invalid Morty implementation path: "${mortyPath}"

Please provide a valid path to the Morty implementation file.

Example:
  node randm.js 3 ./morties/ClassicMorty.js
            `.trim());
        }

        return { numBoxes, mortyPath };
    }
}

module.exports = ArgumentParser;