// script.js

// Machine Problem 1: ReplaceAll (Replace all spaces with no space)
function replaceSpace() {
    let str1 = document.getElementById("replaceTxtInput").value;
    let newStr1 = str1.replaceAll(' ', ''); 
    document.getElementById("replaceTxtResult").innerHTML = newStr1;
}

// Machine Problem 2: SearchWord (Check if a word exists)
function searchWord() {
    let sentence = document.getElementById("searchSentenceInput").value;
    let word = document.getElementById("searchWordInput").value;
    let resultElement = document.getElementById("searchWordResult");

    // Checks if the sentence string contains the word string
    if (sentence.includes(word)) {
        resultElement.innerHTML = "Found";
    } else {
        resultElement.innerHTML = "Not Found";
    }
}

// Machine Problem 3: ReplaceWord (Replace the first occurrence)
function replaceFirstWord() {
    let sentence = document.getElementById("replaceSentenceInput").value;
    let oldWord = document.getElementById("oldWordInput").value;
    let newWord = document.getElementById("newWordInput").value;
    let resultElement = document.getElementById("replaceWordResult");

    // .replace() only replaces the first occurrence of the oldWord
    let newSentence = sentence.replace(oldWord, newWord);

    resultElement.innerHTML = newSentence;
}

// Machine Problem 4: CountCharacters (Count characters excluding leading/trailing spaces)
function countCharacters() {
    let text = document.getElementById("countCharInput").value;
    let resultElement = document.getElementById("countCharResult");

    // .trim() removes leading and trailing spaces
    let trimmedText = text.trim();
    // .length gets the number of characters in the trimmed string
    let count = trimmedText.length;

    resultElement.innerHTML = count;
}

// Machine Problem 5: EmailCheck (Check for '@' symbol)
function checkEmail() {
    let email = document.getElementById("emailInput").value;
    let resultElement = document.getElementById("emailResult");

    // Checks if the email string contains the "@" character
    if (email.includes("@")) {
        resultElement.innerHTML = "Valid";
    } else {
        resultElement.innerHTML = "Invalid";
    }
}