const crypto = require('crypto');

class FairRandomGenerator {
    constructor(range) {
        this.range = range;
        this.secretKey = null;
        this.mortyValue = null;
        this.hmac = null;
    }

    generateMortyValue() {
        this.secretKey = crypto.randomBytes(32); // 256-bit key
        this.mortyValue = crypto.randomInt(0, this.range);
        
        // Calculate HMAC using SHA3-256
        const hmac = crypto.createHmac('sha3-256', this.secretKey);
        hmac.update(this.mortyValue.toString());
        this.hmac = hmac.digest('hex');
        
        return this.hmac;
    }

    calculateFinalResult(rickValue) {
        if (this.mortyValue === null || this.secretKey === null) {
            throw new Error('Morty value not generated yet');
        }
        
        if (rickValue < 0 || rickValue >= this.range) {
            throw new Error(`Rick value must be between 0 and ${this.range - 1}`);
        }

        return (this.mortyValue + rickValue) % this.range;
    }

    getVerificationData() {
        return {
            mortyValue: this.mortyValue,
            secretKey: this.secretKey.toString('hex'),
            hmac: this.hmac
        };
    }
}

module.exports = FairRandomGenerator;