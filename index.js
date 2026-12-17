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
    return this.letters().toLowerCase().reverse();
  };
  this.isPalindrome = function isPalindrome() {
    return this.processedContent() === this.processedContent().reverse();
  };
  this.letters = function letters() {
    return Array.from(this.content).filter(n => !!n.match(/[a-zA-Z]/) ).join("");
  }
}
