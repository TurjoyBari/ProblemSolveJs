/*function signature/sample */
function analyzeText(str) {
  // You have to write your code here
  //   console.log(str);

  if (typeof str === "string" && str.trim() !== "") {
    let words = str.split(" ");
    let longestWord = "";

    for (let i = 0; i < words.length; i++) {
      if (words[i].length > longestWord.length) {
        longestWord = words[i];
      }
    }

    let totalLength = str.split(" ").join("").length;
    return {
      longwords: longestWord,
      token: totalLength,
    };
  } else {
    return "Invalid";
  }
}

let output = analyzeText(" ");
console.log(output);
