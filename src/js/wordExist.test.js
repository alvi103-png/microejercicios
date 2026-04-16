import {describe, expect, test} from "vitest";
import {wordExist} from "./wordExist.js";

describe("wordExist", () => {
    test("Word english exist, should return true", () => {
        
        const sentence = 'abcEnglishdef'
        const word = 'English'
        const expected = true
        
        const result = wordExist(sentence, word)

        expect (result).toBeTypeOf('boolean')
        expect(result).toBe(expected)
    })
})
