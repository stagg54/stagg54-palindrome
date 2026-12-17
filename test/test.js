let assert=require("assert");
let Phrase=require("../index.js");

describe("Phrase", function() {

  describe("#isPalindrome", function() {

    it("should return false for a nen-palindrome", function() {
      let nonPalindrome = new Phrase("apple");
      assert(!nonPalindrome.isPalindrome());
    });
    it("should return true for a palindrome", function(){
      let palindrome = new Phrase("madam");
      assert(palindrome.isPalindrome());
    });
  });
});