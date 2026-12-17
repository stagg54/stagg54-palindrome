#! /usr/bin/env node

module.exports = Phrase;

const letterRegex = /[a-z]/gi // i for case insensitive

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
    return (this.content.match(letterRegex) || []).join("");
  }
}
