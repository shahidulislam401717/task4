class StatisticsCollector {
    constructor() {
        this.rounds = [];
        this.reset();
    }

    reset() {
        this.rounds = [];
        this.switchedWins = 0;
        this.switchedLosses = 0;
        this.stayedWins = 0;
        this.stayedLosses = 0;
    }

    recordRound(roundData) {
        this.rounds.push(roundData);
        
        if (roundData.rickSwitched) {
            if (roundData.rickWon) {
                this.switchedWins++;
            } else {
                this.switchedLosses++;
            }
        } else {
            if (roundData.rickWon) {
                this.stayedWins++;
            } else {
                this.stayedLosses++;
            }
        }
    }

    getStats() {
        const totalSwitched = this.switchedWins + this.switchedLosses;
        const totalStayed = this.stayedWins + this.stayedLosses;

        return {
            totalRounds: this.rounds.length,
            switched: {
                rounds: totalSwitched,
                wins: this.switchedWins,
                losses: this.switchedLosses,
                experimentalProbability: totalSwitched > 0 ? this.switchedWins / totalSwitched : null
            },
            stayed: {
                rounds: totalStayed,
                wins: this.stayedWins,
                losses: this.stayedLosses,
                experimentalProbability: totalStayed > 0 ? this.stayedWins / totalStayed : null
            }
        };
    }
}

module.exports = StatisticsCollector;