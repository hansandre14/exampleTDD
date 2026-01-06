
const suma = (...numeros) => {

    if (numeros.length === 0) {
        return 0;
    }

    for (let i = 0; i < numeros.length; i++) {
        if (typeof numeros[i] !== 'number') {
            return null;
        }
    }


    return numeros.reduce((total, actual) => total + actual, 0);
};


let passedTests = 0;
let failedTests = 0;

console.log("--- INICIANDO PRUEBAS ---");

let result1 = suma("2", 2);
if (result1 === null) {
    console.log("Test 1: ✅ Success (Detectó el texto correctamente)");
    passedTests++;
} else {
    console.log(`Test 1: ❌ Failed. Esperaba null, recibió ${result1}`);
    failedTests++;
}


let result2 = suma();
if (result2 === 0) {
    console.log("Test 2: ✅ Success (Devolvió 0 al estar vacío)");
    passedTests++;
} else {
    console.log(`Test 2: ❌ Failed. Esperaba 0, recibió ${result2}`);
    failedTests++;
}

let result3 = suma(2, 3);
if (result3 === 5) {
    console.log("Test 3: ✅ Success (2 + 3 = 5)");
    passedTests++;
} else {
    console.log(`Test 3: ❌ Failed. Esperaba 5, recibió ${result3}`);
    failedTests++;
}


let result4 = suma(1, 2, 3, 4, 5);
if (result4 === 15) {
    console.log("Test 4: ✅ Success (Suma múltiple correcta)");
    passedTests++;
} else {
    console.log(`Test 4: ❌ Failed. Esperaba 15, recibió ${result4}`);
    failedTests++;
}


console.log("----------------------------");
console.log(`Pruebas Pasadas: ${passedTests}`);
console.log(`Pruebas Fallidas: ${failedTests}`);
console.log("----------------------------");