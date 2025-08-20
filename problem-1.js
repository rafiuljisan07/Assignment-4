// function totalFine( fare ) {
//     if (fare <= 0 || typeof fare !== "number") {
//         return "Invalid";
//     }
//     else {
//         const subCharge = fare * 0.2;
//         const fine = fare + subCharge + 30;
//         return fine;
//     }
// }

// const fine = totalFine(50);
// console.log(fine)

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

console.log(totalFine('jdhffewh'))