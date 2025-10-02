class BaseMorty {
    constructor(name) {
        this.name = name;
        this.numBoxes = 0;
    }

    chooseBox(round, rickChoice, numBoxes, fairRandomGenerator) {
        throw new Error('chooseBox method must be implemented');
    }

    getBoxesToKeep(rickChoice, numBoxes, randomValue, prizeBox) {
        throw new Error('getBoxesToKeep method must be implemented');
    }

    getTheoreticalProbability(rickSwitched, numBoxes) {
    throw new Error('getTheoreticalProbability method must be implemented');
}

    getRemarks(round, situation) {
        const remarks = {
            start: [
                "Oh geez, Rick, I'm gonna hide your portal gun in one of the boxes, okay?",
                "Uh, Rick, I'm hiding the portal gun... don't get mad, okay?",
                "Alright, Rick, portal gun's going in one of these boxes..."
            ],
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

module.exports = BaseMorty;