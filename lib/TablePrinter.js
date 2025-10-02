class TablePrinter {
    static printStats(stats, morty) {
        console.log('\n                  GAME STATS');
        console.log('┌──────────────┬───────────────┬─────────────┐');
        console.log('│ Game results │ Rick switched │ Rick stayed │');
        console.log('├──────────────┼───────────────┼─────────────┤');
        
        // Rounds
        console.log(`│ Rounds       │ ${stats.switched.rounds.toString().padStart(13)} │ ${stats.stayed.rounds.toString().padStart(11)} │`);
        
        // Wins  
        console.log(`│ Wins         │ ${stats.switched.wins.toString().padStart(13)} │ ${stats.stayed.wins.toString().padStart(11)} │`);
        
        // Experimental Probability
        let switchedExpProb, stayedExpProb;
        
        if (stats.switched.experimentalProbability === null) {
            switchedExpProb = '?'.padStart(13);
        } else {
            switchedExpProb = (stats.switched.experimentalProbability).toFixed(3).padStart(13);
        }
        
        if (stats.stayed.experimentalProbability === null) {
            stayedExpProb = '?'.padStart(11);
        } else {
            stayedExpProb = (stats.stayed.experimentalProbability).toFixed(3).padStart(11);
        }
        
        console.log(`│ P (estimate) │ ${switchedExpProb} │ ${stayedExpProb} │`);
        
        // Theoretical Probability - always show exact values
        const switchedTheoretical = (morty.getTheoreticalProbability(true, morty.numBoxes)).toFixed(3).padStart(13);
        const stayedTheoretical = (morty.getTheoreticalProbability(false, morty.numBoxes)).toFixed(3).padStart(11);
        
        console.log(`│ P (exact)    │ ${switchedTheoretical} │ ${stayedTheoretical} │`);
        
        console.log('└──────────────┴───────────────┴─────────────┘');
    }
}

module.exports = TablePrinter;