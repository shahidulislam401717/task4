const BaseMorty = require('./basicMorty');

class ClassicMorty extends BaseMorty {
    constructor() {
        super("Classic Morty");
    }

    chooseBox(round, rickChoice, numBoxes, fairRandomGenerator) {
        // Classic Morty always generates a random value
        const hmac = fairRandomGenerator.generateMortyValue();
        console.log(`Morty: ${this.getRemarks(round, 'hmac')}`);
        console.log(`Morty: HMAC=${hmac}`);
        return hmac;
    }

    getBoxesToKeep(rickChoice, numBoxes, randomValue, prizeBox) {
        const allBoxes = Array.from({ length: numBoxes }, (_, i) => i);

        // Determine which box to REMOVE 
        let boxesToRemove = [];

        if (rickChoice === prizeBox) {
            // Rick correct 
            const emptyBoxes = allBoxes.filter(box => box !== prizeBox);
            const boxToRemove = emptyBoxes[randomValue % emptyBoxes.length];
            boxesToRemove = [boxToRemove];
        } else {
            // Rick wrong 
            const emptyBoxes = allBoxes.filter(box => box !== prizeBox && box !== rickChoice);
            const boxToRemove = emptyBoxes[randomValue % emptyBoxes.length];
            boxesToRemove = [boxToRemove];
        }

        // Boxes to keep are all boxes except the removed one
        const boxesToKeep = allBoxes.filter(box => !boxesToRemove.includes(box));
        return boxesToKeep.sort((a, b) => a - b);
    }
    getTheoreticalProbability(rickSwitched, numBoxes) {
        // Classic Monty Hall probabilities
        if (rickSwitched) {
            return (numBoxes - 1) / numBoxes; 
        } else {
            return 1 / numBoxes; 
        }
    }

    getRemarks(round, situation) {
        const remarks = {
            hmac: [
                "Here's the HMAC so you don't whine later that I cheated, alright?",
                "See? I'm playing fair. Here's the HMAC thingy.",
                "HMAC generated. Happy now, Rick?"
            ],
            choice: [
                "Okay, okay, I hid the gun.",
                "Alright, it's hidden. Your turn, Rick.",
                "Portal gun's hidden. Good luck guessing."
            ],
            result: [
                "Aww man, you %RESULT%, Rick.",
                "Well, looks like you %RESULT%.",
                "%RESULT%! Told you I was playing fair."
            ]
        };

        const situationRemarks = remarks[situation] || [];
        return situationRemarks[Math.floor(Math.random() * situationRemarks.length)];
    }
}

module.exports = ClassicMorty;