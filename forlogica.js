var edad=0, estadoCivil=0, estatura=0; sexo=0, contadorPersonas=0, acumuladorEdad=0, acumuladorEstatura=0,
promedioEdad=0, promedioEstatura=0, porcentajeCondicion=0;
n= parseFloat(prompt("Ingrese el numero de personas a procesar: "));
for (let numeroPersonas = 1; numeroPersonas <= n; numeroPersonas++) {
    edad = parseFloat(prompt("Ingrese la edad de la persona numero " + numeroPersonas));
    estadoCivil = parseFloat(prompt("Ingrese el estado civil de la persona numero " + numeroPersonas+ ": \n1. Soltero \n2. Casado"));
    estatura = parseFloat(prompt("Ingrese la estatura en cm de la persona numero " + numeroPersonas))
    sexo = parseFloat(prompt("Ingrese el sexo de la persona numero " + numeroPersonas+ ": \n1. Masculino \n2. Femenino"));
    if ((edad>=18) && (estadoCivil== 1) && (estatura>170) && (sexo==1)) { 
    contadorPersonas++;
    acumuladorEdad += edad;
    acumuladorEstatura += estatura;
    }
}
 promedioEdad = acumuladorEdad / contadorPersonas;
 promedioEstatura = acumuladorEstatura / contadorPersonas;
 porcentajeCondicion = (contadorPersonas / n) * 100;

 alert("El promedio de edad de las personas que cumplen ccon la condicion es de: " + promedioEdad);
 alert("El promedio de estatura de las personas que cumplen con la condicion es de: " + promedioEstatura);
 alert("El porcentaje de personas que cumplen con la condicion es de: " + porcentajeCondicion + "%")