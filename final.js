// problem - 1
function totalFine(fare) {
    if (fare <= 0 || typeof fare !== "number") {
        return "Invalid";
    }
    else {
        const subCharge = fare * 0.2;
        const fine = fare + subCharge + 30;
        return fine;
    }
}


// problem - 2
function onlyCharacter(str) {
    if (typeof str !== 'string') {
        return 'Invalid';
    }
    else {
        const finalStr = str.split(' ').join('').toUpperCase();
        return finalStr;
    }
}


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


// problem - 4
function isSame(arr1, arr2) {
    if (Array.isArray(arr1) !== true || Array.isArray(arr2) !== true) {
        return 'Invalid';
    }
    else {
        if (arr1.length !== arr2.length) {
            return false;
        }
        else {
            for (i = 0; i < arr1.length; i++) {
                if (arr1[i] !== arr2[i]) {
                    return false;
                }
            }
            return true;
        }
    }
}


// problem - 5 
function resultReport(marks) {
    if (Array.isArray(marks) !== true) {
        return 'Invalid';
    }
    else {
        let sum = 0;
        const pass = [];
        const fail = [];
        for (const mark of marks) {
            sum += mark;
            if (mark >= 40) {
                pass.push(mark);
            }
            else {
                fail.push(mark)
            }
        }
        const finalScore = Math.round(sum / marks.length);
        if (isNaN(finalScore) === true) {
            return { finalScore: 0, pass: pass.length, fail: fail.length };
        }
        else {
            return { finalScore: finalScore, pass: pass.length, fail: fail.length };
        }
    }
}