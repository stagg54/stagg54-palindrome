#! /usr/bin/env node

module.exports = Phrase;

// Reverses String - uses Array.from() to account for emojis and multibyte chars
String.prototype.reverse = function () {
  return Array.from(this).reverse().join("");
};

// Create Phrase object
function Phrase(content) {
  this.content = content;
  this.processedContent = function processedContent() {
    return this.content.toLowerCase();
  };
  this.isPalindrome = function isPalindrome() {
    return this.processedContent() === this.processedContent().reverse();
  };
}
