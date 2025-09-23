function ValidarSenha(){
    let user = document.getElementById("user").value
    let senha = document.getElementById("senha").value
    if(user ===  "user" && senha === "12345"){
        alert("Login realizado com sucesso!")
    } else {
        alert("Usuário ou senha incorretos!")
    }
}