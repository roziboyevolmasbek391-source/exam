function  isValidEmail ( email )  { 
    let text  = email.split("").join("")

    console.log(text)

    if(text.includes("@") && !text.includes(".")){
        return false;
    } else if ( text.includes(".") && !text.includes("@")){
        return false;
    } else {
        return true;
}

}
console.log(isValidEmail("hello@loremipsum"));
console.log(isValidEmail("hello@lorem.ipsum"));
console.log(isValidEmail("he.llo@loremipsum."));
console.log(isValidEmail("@hello.loremipsum"));