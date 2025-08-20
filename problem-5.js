// function resultReport(marks) {
//     if (Array.isArray(marks) !== true) {
//         return 'Invalid';
//     }
//     else {
//         let sum = 0;
//         const pass = [];
//         const fail = [];
//         for (const mark of marks) {
//             sum += mark;
//             if (mark >= 40) {
//                 pass.push(mark);
//             }
//             else {
//                 fail.push(mark)
//             }
//         }
//         const finalScore = Math.round(sum / marks.length);
//         if (isNaN(finalScore) === true) {
//             return { finalScore: 0, pass: pass.length, fail: fail.length };
//         }
//         else {
//             return { finalScore: finalScore, pass: pass.length, fail: fail.length };
//         }
//     }
// }

// console.log(resultReport([]))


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

console.log(resultReport(100))