let info = "=========================\n";
info += "Calculadora de Christian\n";
info += "=========================\n";
info += "1. Sumar\n";
info += "2. Restar\n";
info += "3. Multiplicar\n";
info += "4. Dividir\n";
info += "5. Salir\n";
info += "=========================\n";

let opc = 0;
do {
    opc = parseInt(prompt(info));
    switch (opc) {
        case 1:
            num1 = parseFloat(prompt("Ingresa el primer numero: "));
            num2 = parseFloat(prompt("Ingresa el segundo numero: "));
            alert(`La suma de ${num1} + ${num2} es: ${num1 + num2}`);
            break;
        case 2:
            num1 = parseFloat(prompt("Ingresa el primer numero: "));
            num2 = parseFloat(prompt("Ingresa el segundo numero: "));
            alert(`La resta de ${num1} - ${num2} es: ${num1 - num2}`);
            break;
        case 3:
            num1 = parseFloat(prompt("Ingresa el primer numero: "));
            num2 = parseFloat(prompt("Ingresa el segundo numero: "));
            alert(`La multiplicacion de ${num1} * ${num2} es: ${num1 * num2}`);
            break;
        case 4:
            num1 = parseFloat(prompt("Ingresa el primer numero: "));
            num2 = parseFloat(prompt("Ingresa el segundo numero: "));
            alert(`La division de ${num1} / ${num2} es: ${num1 / num2}`);
            break;
        case 5:
            alert("Saliendo de la calculadora");
            break
        default:
            alert("Opcion no valida, por favor intente de nuevo.");
            break
    }

} while (opc != 5);