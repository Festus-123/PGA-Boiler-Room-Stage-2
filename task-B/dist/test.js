"use strict";
// evaluate the formular to calculate the weights 
Object.defineProperty(exports, "__esModule", { value: true });
// example array
const array = [10, 12, 24, 36, 16, 50];
// example total weigth gained formular 
const totalWeightGained = (array) => {
    let result = 0;
    result = array.reduce((prev, current) => prev + current, 0);
    return result;
};
console.log("Total weight gained:", totalWeightGained(array));
// example highest single gain formular 1
// const highestSingleGain = () => {
//     let array: number[] = [10, 12, 24, 36, 16, 50]
//     let highestGain = 0;
//     for (let i: number = 1; i < array.length; i++) {
//         const gain = array[i] - array[i -1]; // error at this line
//         console.log("Values", array[i])
//         if (gain > highestGain) {
//             highestGain = gain;
//         }
//     }
//     return highestGain;
// }
// console.log("Highest single gain:", highestSingleGain());
// example highest single gain formular 2
const highestSingleGain2 = (array) => {
    return Math.max(...array);
};
console.log("Highest single gain:", highestSingleGain2(array));
// example flag for weight loss formular
const check = (array) => {
    let lowestGain = 0;
    let isExist = false;
    lowestGain = Math.min(...array);
    lowestGain; // lowest gain for a week 
};
console.log("Lowest weight gain:", check(array));
// calculate weigth loss within weeks 
// i week 1 is 10 then week 2 should be higher i.e no weigth loss and the following week 
// any week that retract from the growing weeks needs check 
const flag = (array) => {
    // const value = array.reduce((prev, current) =>  current > prev ? current : prev, 0);
    // if(value < 0) {
    //     isFlagged = true;
    // }
    // return isFlagged;
    let isFlagged = false;
    let flaggedItems = [];
    let lossAmount = 0;
    // const currentValue = array.reduce((prev, current) =>  current > prev ? current : prev, 0);
    // console.log("Current value:", currentValue);
    array.forEach((value, index) => {
        console.log("Value:", value, "Index:", index);
        const previousValue = index > 0 ? array[index - 1] : value;
        // const nextValue = index < array.length - 1 ? array[index + 1] : value;
        // using current value isntead of previous value is more accurate
        // currentValue =  value
        const loss = (previousValue || 0) > value;
        if (loss) {
            isFlagged = true;
            flaggedItems.push(index + 1);
            lossAmount = (previousValue || 0) - value;
        }
    });
    return { isFlagged, flaggedItems, lossAmount }; // okay this worked fine 
};
console.log("Check needed:", flag(array));
//# sourceMappingURL=test.js.map