// The Farmer Data problem

// Weigth of cow for 10 weeks 
const weightOfCow: number[] = [210, 215, 214, 220, 218, 225, 224, 230, 229, 235];

// requirements 
// 1. total weight gained over 10 weeks 
// 2. the average weekly weight gain
// 3. the week with the highest single gain
// 4. A simple flag "on_track" or "check_needed"-- return check needed if any week shows a weight loss

// helper functions
const total = (weightData: number[]): number => {
    return weightData.reduce((prev, current) => prev + current, 0);
};

const average = (weightData: number[]): number => {
    const totalGain = total(weightData);
    return totalGain / weightData.length;
}

const highestGain = (weightData: number[]): { highestGain: number; week: number } => {
    let highestGain = 0;
    highestGain = Math.max(...weightData);
    const indexOfHighestGain = weightData.indexOf(highestGain);
    const week = indexOfHighestGain + 1; 
    return {highestGain, week};
}

// calculate weigth loss within weeks 
// if week 1 is 10 then week 2 should be higher i.e no weigth loss and the following week 
// any week that retract from the growing weeks needs check 

const checkNeeded = (weightData: number[]): { isFlagged: boolean; flaggedWeeks: number[]; lossValue: number[] } => {
    let isFlagged = false;
    let flaggedWeeks: number[] = [];
    let lossValue: number[] = [];

    weightData.forEach((value, index) => {
        const previousValue = index > 0 ? weightData[index - 1] : value;
        const loss = (previousValue || 0) > value ;
        if (loss) {
            isFlagged = true;
            flaggedWeeks.push(index + 1);
            lossValue.push((previousValue || 0) - value);
        }
    }); 

    return { isFlagged, flaggedWeeks, lossValue }; 
}


const weigthGainAnalyser = (weightData: number[]) => {
    // parmeters 
    let totalWeightGain: number = 0;
    let averageWeeklyGain: number = 0;
    let highestSingleGain: { highestGain: number; week: number } = { highestGain: 0, week: 0 };
    let check_needed: 
        { isFlagged: boolean; flaggedWeeks: number[]; lossValue: number[] } = 
        { isFlagged: false, flaggedWeeks: [], lossValue: [] };
    
        // fallback if weight data is empty
    if(weightData.length === 0){
        totalWeightGain = 0;
        averageWeeklyGain = 0;
        highestSingleGain = { highestGain: 0, week: 0 };
        check_needed = { isFlagged: false, flaggedWeeks: [], lossValue: [] };
    }

    totalWeightGain = total(weightData);
    averageWeeklyGain = average(weightData);
    highestSingleGain = highestGain(weightData);
    check_needed = checkNeeded(weightData);

    return {
        totalWeightGain,
        averageWeeklyGain,
        highestSingleGain,
        check_needed
    }
}

// Result: anyalysis of the weight gain data of the farmers cow over 10 weeks 
console.log("Weight gain analysis:", weigthGainAnalyser(weightOfCow));


// if data could sometimes be missing, we can write the function to asume the avaerage for that week
// if data could sometimes be missing, we can write the function to asume the avaerage for that week