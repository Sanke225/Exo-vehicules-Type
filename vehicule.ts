interface Vehicule {
  make: string;
  modele: string;
  annee: number;
  start(): void;
}

class Voiture implements Vehicule {
  make: string;
  modele: string;
  annee: number;

  constructor(make: string, modele: string, annee: number) {
    this.make = make;
    this.modele = modele;
    this.annee = annee;
  }

  start(): void {
    console.log("moteur de voiture recherché");
  }
}

const maVoiture = new Voiture("Toyota", "Corolla", 2020);
maVoiture.start();
