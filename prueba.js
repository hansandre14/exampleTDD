
const suma= () =>{

}
let passedTests=0;
let failedTests=0;
let totalTests=5;

console.log(
  "Test 1: La función debe retornar null si algún parámetro no es numérico"
);


let testResult1 = suma("2", 2); 

if (testResult1 === null) {
  console.log("Test 1: ✅ Success");
  passedTests++;
} else {
  console.log(
    `Test 1: ❌ Failed. Received ${typeof testResult1} but expected null`
  );
  failedTests++;
}

console.log("\n2. Probando función vacía...");
let result2 = suma();
if (result2 === 0) {
    console.log("✅ Test 2 Pasó");
    passedTests++;
} else {
    console.log(`❌ Test 2 Falló. Recibido: ${result2}, Esperado: 0`);
    failedTests++;
}

console.log("\n3. Probando suma básica (2 + 3)...");
let result3 = suma(2, 3);
if (result3 === 5) {
    console.log("✅ Test 3 Pasó");
    passedTests++;
} else {
    console.log(`❌ Test 3 Falló. Recibido: ${result3}, Esperado: 5`);
    failedTests++;
}


console.log("\n4. Probando suma de muchos números (1+2+3+4+5)...");
let result4 = suma(1, 2, 3, 4, 5); // La suma es 15
if (result4 === 15) {
    console.log("✅ Test 4 Pasó");
    passedTests++;
} else {
    console.log(`❌ Test 4 Falló. Recibido: ${result4}, Esperado: 15`);
    failedTests++;
}

console.log("\n============================");
console.log("RESUMEN DE RESULTADOS:");
console.log(`Pruebas Pasadas: ${passedTests}`);
console.log(`Pruebas Fallidas: ${failedTests}`);
console.log("============================");