// function isSame(arr1, arr2) {
//     if (Array.isArray(arr1) !== true || Array.isArray(arr2) !== true) {
//         return 'Invalid';
//     }
//     else {
//         if (arr1.length !== arr2.length) {
//             return false;
//         }
//         else {
//             for (i = 0; i < arr1.length; i++) {
//                 if (arr1[i] !== arr2[i]) {
//                     return false;
//                 }
//             }
//             return true;
//         }
//     }
// }
// console.log(isSame([1, undefined, 3], [1, null, 3]))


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

console.log(isSame({data: [2 , 5 , 6] } , [2 , 5 , 6]))