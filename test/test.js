let assert=require("assert");
let Phrase=require("../index.js");

describe("Phrase", function() {

  describe("#isPalindrome", function() {

    it("should return false for a nen-palindrome", function() {
      let nonPalindrome = new Phrase("apple");
      assert(!nonPalindrome.isPalindrome());
    });
    it("should return true for a palindrome", function(){
      let simplePalindrome = new Phrase("madam");
      assert(simplePalindrome.isPalindrome());
    });
    it("should return true for a mixed-case palindrome", function() {
      let mixedCasePalindrome = new Phrase("Madam");
      assert(mixedCasePalindrome.isPalindrome());
    });
    it("should return true for a palindrome with punctuation", function() {
      let mixedCasePalindrome = new Phrase("Madam, I'm Adam");
      assert(mixedCasePalindrome.isPalindrome());
    });
    it("should return false for an emtpy string", function() {
      let emptystring = new Phrase("");
      assert(!emptystring.isPalindrome());
    });
    it("should return false for a single character", function() {
      let emptystring = new Phrase("a");
      assert(!emptystring.isPalindrome());
    });
  });
  describe("#letters", function() {
    it("should return only letters", function() {
      let punctuatedPalindrome = new Phrase("Madam, I'm Adam");
      assert.strictEqual(punctuatedPalindrome.letters(), "MadamImAdam");
    });
    it("should return empty string if no letters", function() {
      let noLetters = new Phrase("1234");
      assert.strictEqual(noLetters.letters(), "")
    })
  });
});
;