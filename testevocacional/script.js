var quantidade_a = 0;
var quantidade_b = 0;
var quantidade_c = 0;
var quantidade_d = 0;
var quantidade_e = 0;

function contarOpcao(select) {
    if (select.value == 'a') {
        quantidade_a++;
    } else if (select.value == 'b') {
        quantidade_b++;
    } else if (select.value == 'c') {
        quantidade_c++;
    } else if (select.value == 'd') {
        quantidade_d++;
    } else if (select.value == 'e') {
        quantidade_e++;
    }
}

function lerSelects(){
    quantidade_a = 0;
    quantidade_b = 0;
    quantidade_c = 0;
    quantidade_d = 0;
    quantidade_e = 0;

    const selects = document.querySelectorAll('select');
    selects.forEach(contarOpcao);


    if (quantidade_a >= quantidade_b && quantidade_a >= quantidade_c && quantidade_a >= quantidade_d && quantidade_a >= quantidade_e) 
        {
        
            document.getElementById("resultado").innerHTML = "Você tem inclinação para áreas de Ciências Exatas ou Tecnologia (ex.: Engenharia, Ciência da Computação, Matemática).";
    
    } else if (quantidade_b >= quantidade_a && quantidade_b >= quantidade_c && quantidade_b >= quantidade_d && quantidade_b >= quantidade_e) 
        {
        
            document.getElementById("resultado").innerHTML = "Você se identifica com Artes ou Comunicação (ex.: Design, Publicidade, Jornalismo, Letras).";
   
    } else if (quantidade_c >= quantidade_a && quantidade_c >= quantidade_b && quantidade_c >= quantidade_d && quantidade_c >= quantidade_e) 
        {
    
        
            document.getElementById("resultado").innerHTML = "Você tem interesse em Ciências Humanas ou Saúde (ex.: Psicologia, Medicina, Pedagogia, Serviço Social).";
    } else if (quantidade_d >= quantidade_a && quantidade_d >= quantidade_b && quantidade_d >= quantidade_c && quantidade_d >= quantidade_e) 
        {
        
            document.getElementById("resultado").innerHTML = "Você se conecta com Ciências Biológicas ou Ambientais (ex.: Biologia, Agronomia, Gestão Ambiental).";
   
    } else if (quantidade_e >= quantidade_a && quantidade_e >= quantidade_b && quantidade_e >= quantidade_c && quantidade_e >= quantidade_d) 
        {
        document.getElementById("resultado").innerHTML = "Você tem perfil para Gestão ou Negócios (ex.: Administração, Economia, Direito).";
    }
    

   
}

