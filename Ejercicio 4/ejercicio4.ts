interface Volador {
    volar(): string;
}

class Animal {
    private nombre: string;

    constructor(nombre: string) {
        this.nombre = nombre;
    }

    hacerSonido(): void {}
}

class Pajaro extends Animal implements Volador {
    private especie: string;

    constructor(nombre: string, especie: string) {
        super(nombre);
        this.especie = especie;
    }

    hacerSonido(): string {
        return "Pío pío";
    }

    volar(): string {
        return "El pajaro esta volando";
    }
}

class Zorro extends Animal {
    private especie: string;

    constructor(nombre: string, especie: string) {
        super(nombre),
        this.especie = especie;
    }

    hacerSonido(): string {
        return "AAAuuuuuuuuuuuuuuuuuuuuu";
    }
}

const pajaro = new Pajaro("Piolin", "Canario");
console.log(pajaro.hacerSonido());
console.log(pajaro.volar());
const zorro = new Zorro("Zorrito", "Zorro");
console.log(zorro.hacerSonido());