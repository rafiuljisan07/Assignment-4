// function onlyCharacter(str) {
//     if (typeof str !== 'string') {
//         return 'Invalid';
//     }
//     else {
//         const finalStr = str.split(' ').join('').toUpperCase();

//         return finalStr;
//     }
// }

// const result = onlyCharacter("Cy   bar- At  tac k  ");
// console.log(result)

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

console.log(onlyCharacter(true))