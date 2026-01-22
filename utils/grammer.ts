export function pluralize(number: number, word:string) {
    if(number == undefined) return 'Not Available';
    return number <= 1 ? word : word + 's';
}