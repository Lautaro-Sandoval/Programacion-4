interface Electrico {
    cargarBateria(): void;
}

abstract class Vehiculo  {
    protected marca: string;
    protected modelo: string;
    
    constructor(marca: string, modelo: string) {
        this.marca = marca;
        this.modelo = modelo;
    }
}

class Auto extends Vehiculo implements Electrico{
    private numPuertas: number;

    constructor(marca: string, modelo: string, numPuertas: number) {
        super(marca, modelo);
        this.numPuertas = numPuertas;
    }

    cargarBateria(): void {
        console.log(`La bateria del auto ${this.marca} esta cargando`);
    }
}

class Moto extends Vehiculo {
    private cilindrada: number;

    constructor(marca: string, modelo: string, cilindrada: number) {
        super(marca, modelo);
        this.cilindrada = cilindrada;
    }
}


const auto = new Auto("toyota", "Corolla", 4);
console.log(`Marca ${auto['marca']}, ${auto.cargarBateria()}`)