// Aqui é uma função para alternar tema claro/escuro

function trocarTema(){
    document.body.classList.toggle("dark-mode");
}

//E aqui é onde eu fiz a parte logica da validação do formulário através de uma função que é chamada no evento de submit do formulário e verificando se 
// os campos estão preenchidos corretamente, caso não estejam, ele exibe um alerta para o usuário informando o erro e caso estejam corretos
// ele exibe uma mensagem de sucesso e limpa os campos do formulário.

function validarFormulario(event){

    event.preventDefault();

    let nome = document.getElementById("nome").value.trim();
    let email = document.getElementById("email").value.trim();
    let mensagem = document.getElementById("mensagem").value.trim();

    let regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(nome === "" || email === "" || mensagem === ""){
        alert("Preencha todos os campos. Nome, e-mail e mensagem são obrigatórios.");
        return;
    }

    if(!regexEmail.test(email)){
        alert("Digite um e-mail válido. Exemplo: usuario@dominio.com");
        return;
    }

    alert("Mensagem enviada com sucesso!");

    document.getElementById("formContato").reset();
}