interface Volador {
    volar(): void;
}

class Animal {
    protected nombre: string;

    constructor(nombre: string) {
        this.nombre = nombre;
    }

    hacerSonido(): void {};
}

class Pajaro extends Animal implements Volador {
    private especie: string;

    constructor(nombre: string, especie: string) {
        super(nombre);
        this.especie = especie;
    }

    hacerSonido(): void {
        console.log(`${this.especie} dice: Pio Pio`);
    }

    volar(): void {
        console.log(`${this.especie} esta volando`);
    }
}

class Zorro extends Animal {
    private especie: string;

    constructor(nombre: string, especie: string) {
        super(nombre),
        this.especie = especie;
    }

    hacerSonido(): void {
        console.log(`${this.nombre} dice: Auuuuuu`)
    }
}

const pajaro = new Pajaro("Piolin", "Canario");
console.log(pajaro.hacerSonido());
console.log(pajaro.volar());
const zorro = new Zorro("Zorrito", "Zorro");
console.log(zorro.hacerSonido());