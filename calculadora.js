alert('OLÁ, SEJA BEM-VINDO! FAÇA SEU CÁLCULO:')
// Função para adicionar números e operadores ao visor
function appendToScreen(value) {
    document.getElementById("lulu").value += value;
}

// Função para limpar o visor
function clearScreen() {
    document.getElementById("lulu").value = '';
}

// Função para calcular a expressão
function calculate() {
    let screen = document.getElementById("lulu").value;
    
    try {
        // Avalia a expressão matemática inserida no visor
        let result = eval(screen); 
        
        // Exibe o resultado no visor
        document.getElementById("lulu").value = result;
    } catch (e) {
        // Se houver erro na avaliação (por exemplo, expressão inválida), exibe 'Error'
        document.getElementById("lulu").value = 'Tente novamente';
    }
}
//O método getElementById no JavaScript é usado para encontrar e acessar um elemento HTML em uma página web, baseado no ID que ele possui.
//Como funciona?
//Quando você tem um elemento HTML com um atributo id, você pode usar getElementById para buscar esse elemento e,
//então, fazer alterações nele (como mudar o texto ou a cor, por exemplo).


