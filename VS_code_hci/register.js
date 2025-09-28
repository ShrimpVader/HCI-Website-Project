function validate(){
    let input_name = document.getElementById("name")
    let input_email = document.getElementById("email")
    let input_pw = document.getElementById("pw")
    let input_cpw = document.getElementById("cpw")
    let input_age = document.getElementById("age")

    if(input_name.value == "" || input_email.value == "" || input_pw.value == "" || input_age.value == "" || input_cpw.value == ""){
        alert("Please fill out all forms")
        return false
    }else if(input_name.value.length < 5){
        alert("Name must be more than 4 letters")
        return false
    }else if(input_email.value.endsWith("@gmail.com") == false){
        alert("Please use @gmail.com at the end of your email")
        return false
    }else if(!isAlphanum(input_pw.value)){
        alert("Password must be alphanumeric")
    }else if(input_pw.value != input_cpw.value){
        alert("Password confirmation is incorrect")
        return false
    }else{
        alert("Welcome to jenius academy")
        return true
    }
}

function isAlphanum(element){
    for(let i = 0; i < element.length; i++){
        if(element[i] >= 'a' && element[i] <= 'z'){
            continue
        }else if(element[i] >= 'A' && element[i] <= 'Z'){
            continue
        }else if(element[i] >= '0' && element[i] <= '9'){
            continue
        }else{
            return false
        }
    }
    return true
}