/*function signature/sample */
function validOtp(otp) {
  // You have to write your code


  if (typeof otp === "string") {
    let otpLength = otp.length;
    let otpCheck = otp.startsWith("ph-");

    if (otpLength == 8 && otpCheck == true) {
      return true;
    } else {
      return false;
    }
  }

  else{
    return "Invalid";
  }
}

let output = validOtp("ph-10985");
console.log(output);
