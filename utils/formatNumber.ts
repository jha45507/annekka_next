
export const formatNumber = (number: any) => {

    return new Intl.NumberFormat("en-IN").format(number)

}




export const toWords = (n: any) => {
    // Special case for 0
    if (n === 0) return "zero";

    // Arrays for words of numbers up to 19 and for tens multiples
    const ones = [
        "", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
        "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen",
        "seventeen", "eighteen", "nineteen"
    ];
    const tens = [
        "", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"
    ];

    // Helper function to convert numbers less than 100 into words
    function numToWords(num: any) {
        if (num < 20) {
            return ones[num];
        } else {
            let word = tens[Math.floor(num / 10)];
            if (num % 10 !== 0) {
                word += " " + ones[num % 10];
            }
            return word;
        }
    }

    // Build the word representation piece by piece
    let words = "";


    // Handle the crore part (numbers in tens of millions)
    let crore = Math.floor(n / 10000000);
    if (crore > 0) {
        words += numToWords(crore) + " crore ";
    }

    // Handle the lakh part
    let lakh = Math.floor((n % 10000000) / 100000);
    if (lakh > 0) {
        words += numToWords(lakh) + " lakh ";
    }


    // Get the "thousand" part (the next two digits)
    let thousand = Math.floor((n % 100000) / 1000);
    if (thousand > 0) {
        words += numToWords(thousand) + " thousand ";
    }

    // Get the "hundred" part (the next digit)
    let hundred = Math.floor((n % 1000) / 100);
    if (hundred > 0) {
        words += ones[hundred] + " hundred ";
    }

    // Finally, get the last two digits (tens and ones)
    let remainder = n % 100;
    if (remainder > 0) {
        words += numToWords(remainder);
    }

    // Trim any extra spaces and return the result
    return words.trim();
}
