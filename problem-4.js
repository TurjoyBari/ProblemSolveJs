/*function signature/sample */
function gonoVote(array) {
  //write your code here

  if(Array.isArray(array)){

      let wordCount = {};
    
      for (let arr of array) {
        // console.log(arr);
    
        if ((wordCount.hasOwnProperty(arr))) {
          wordCount[arr]++;
        } else {
          wordCount[arr] = 1;
        }
      }
    
      let haCount = wordCount.ha;
      let naCount = wordCount.na;
    
      if( haCount > naCount){
        return true
      }
      else if (haCount == naCount){
        return "equal"
      }
      else{
        return false
      }
  }
  else{
    return "Invalid";
  }

  


//   return wordCount;
}

let output = gonoVote(["ha", "ha", "ha", "na"]);
console.log(output);
