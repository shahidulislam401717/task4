const BaseMorty = require("./basicMorty");

class LazyMorty extends BaseMorty {
  constructor() {
    super("Lazy Morty");
  }

  chooseBox(round, rickChoice, numBoxes, fairRandomGenerator) {
    
    const hmac = fairRandomGenerator.generateMortyValue();
    console.log(`Morty: ${this.getRemarks(round, "hmac")}`);
    console.log(`Morty: HMAC=${hmac}`);
    return hmac;
  }

  getBoxesToKeep(rickChoice, numBoxes, randomValue, prizeBox) {
    const allBoxes = Array.from({ length: numBoxes }, (_, i) => i);

    if (rickChoice === prizeBox) {
      
      const boxesToKeep = [rickChoice];
      for (let i = 0; i < numBoxes; i++) {
        if (i !== rickChoice) {
          // Find first box 
          boxesToKeep.push(i);
          break;
        }
      }
      return boxesToKeep.sort((a, b) => a - b);
    } else {
      //  - keep Rick's box + prize box
      return [rickChoice, prizeBox].sort((a, b) => a - b);
    }
  }

  getTheoreticalProbability(rickSwitched, numBoxes) {
    
    if (rickSwitched) {
      return (numBoxes - 1) / numBoxes;
    } else {
      return 1 / numBoxes;
    }
  }

  getRemarks(round, situation) {
    const remarks = {
      hmac: "Uhh, here's some HMAC thing... I guess...",
      choice: "Yeah, whatever, I put it somewhere...",
      reveal: "Can we just get this over with?",
      result: "Whatever, you %RESULT%. Can I go now?",
    };
    return remarks[situation] || "I'm too tired for this...";
  }
}

module.exports = LazyMorty;
