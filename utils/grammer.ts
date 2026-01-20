export function pluralize(number: number, word:string) {
    return number <= 1 ? word : word + 's';
}