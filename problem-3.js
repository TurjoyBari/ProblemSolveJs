/*function signature/sample */
function finalScore (omr) {
          //write your code here
        //   console.log(omr);

          let total = 0;
          for(let key in omr){
              let value = omr[key];
            //   console.log(key , "= ", value);

              total = total+ value;
              
            }
            if(total <= 100){
                let rightMarks = omr.right;
                let wrongMarks = omr.wrong;
                let skipMarks = omr.skip;
                let totalMarks = (rightMarks*1)-(wrongMarks*0.5)+(skipMarks*0);

                let result = Math.round(totalMarks);

                return result;
            }
            else{
                return "Invalid";
            }
            

            
}


let output = finalScore({ right: 67, wrong: 23, skip: 10 })

console.log(output);