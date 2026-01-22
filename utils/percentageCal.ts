export function calculatePercentageAmount(amount: number, percentage: number) {
    return ((amount * percentage) / 100).toFixed(2);
}


//This function will find the percentage and add it to the amount. Ex. 120 percentage 50. It will return 180
export function calculateAmountWithPercentage(amount:number, percentage: number) {
    const percentageAmount = (amount * percentage) / 100;
    return (amount + percentageAmount).toFixed(2);
}