// function  bestTeam( player1, player2 ) {
//     if (typeof player1 !== 'object' || typeof player2 !== 'object') {
//         return 'Invalid'
//     }
//     else {
//         let p1Result = player1.foul + player1.cardY + player1.cardR;
//         let p2Result = player2.foul + player2.cardY + player2.cardR;
//         if( p1Result < p2Result) {
//             return player1.name;
//         }
//         else if (p1Result = p2Result) {
//             return 'Tie';
//         }
//         else {
//             return player2.name;
//         }
//     }
// }

// console.log(bestTeam({ name: "Germany", foul: 10, cardY: 1, cardR: 1 },"France"))


// problem - 3
function bestTeam(player1, player2) {
    if (typeof player1 !== 'object' || typeof player2 !== 'object') {
        return 'Invalid'
    }
    else {
        let p1Result = player1.foul + player1.cardY + player1.cardR;
        let p2Result = player2.foul + player2.cardY + player2.cardR;
        if (p1Result < p2Result) {
            return player1.name;
        }
        else if (p1Result = p2Result) {
            return 'Tie';
        }
        else {
            return player2.name;
        }
    }
}

console.log(bestTeam({ name: "Germany", foul: 10, cardY: 1, cardR: 1 },
'france'))