abstract class FiguraGeometrica {
    protected nombre: string;

    constructor(nombre: string) {
        this.nombre = nombre;
    }

    calcularArea(): number {
        return 0;
    }
}

class Cuadradro extends FiguraGeometrica {
    private lado: number;

    constructor(lado: number) {
        super("Crudrado");
        this.lado = lado;
    }

    calcularArea(): number {
        return this.lado * this.lado;
    }
}

class Triangulo extends FiguraGeometrica {
    private lado: number;

    constructor(lado: number) {
        super("Triangulo");
        this.lado = lado;
    }

    calcularArea(): number {
        return (Math.sqrt(3) / 4) * this.lado * this.lado;
    }
}

class circulo extends FiguraGeometrica {
    private lado: number;

    constructor(lado: number) {
        super("Circulo");
        this.lado = lado;
    }

    calcularArea(): number {
        return Math.PI * (this.lado / 2) * (this.lado / 2);
    }
}

const cuadrado = new Cuadradro(4);
console.log(`Área del cuadrado: ${cuadrado.calcularArea()}`);

const triangulo = new Triangulo(4);
console.log(`Área del triángulo: ${triangulo.calcularArea()}`);

const circulo1 = new circulo(4);
console.log(`Área del círculo: ${circulo1.calcularArea()}`);