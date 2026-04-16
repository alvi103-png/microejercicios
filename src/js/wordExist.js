export function wordExist(sentence, word) {
    const result = sentence.toLowerCase().includes(word.toLowerCase());

    return result;
}