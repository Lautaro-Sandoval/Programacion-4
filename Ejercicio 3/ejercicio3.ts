abstract class Empleado {
    protected nombre: string;
    protected salarioBase: number;

    constructor(nombre: string, salarioBase: number) {
        this.nombre = nombre;
        this.salarioBase = salarioBase;
    }

    abstract calcularSalario(): number;
}

class EmpleadoTiempoCompleto extends Empleado {
    constructor(nombre: string, salarioBase: number) {
        super(nombre, salarioBase);
    }

    calcularSalario(): number {
        return this.salarioBase + 20000;
    }
}

class EmpleadoMedioTiempo extends Empleado {
    constructor(nombre: string, salarioBase: number) {
        super(nombre, salarioBase);
    }

    calcularSalario(): number {
        return this.salarioBase / 2;
    }
}

const empleados: Empleado[] = [
    new EmpleadoTiempoCompleto("Juan", 40000),
    new EmpleadoMedioTiempo("Ana", 40000),
    new EmpleadoTiempoCompleto("Luis", 20),
    new EmpleadoMedioTiempo("NANA", 20)
];

empleados.forEach(empleado => {
    console.log(`Empleado: ${empleado['nombre']}, con un sueldo de ${empleado.calcularSalario()}`)
})