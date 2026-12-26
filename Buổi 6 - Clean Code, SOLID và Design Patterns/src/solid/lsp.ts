interface Bird {
    move(): void;
}

interface FlyingBird extends Bird {
    fly(): void;
}

class Sparrow implements FlyingBird {
    move(): void {
        console.log("Sparrow is moving");
    }

    fly(): void {
        console.log("Sparrow is flying");
    }
}

class Penguin implements Bird {
    move(): void {
        console.log("Penguin is walking");
    }
}

function moveBird(bird: Bird): void {
    bird.move();
}

const sparrow = new Sparrow();
const penguin = new Penguin();

moveBird(sparrow);
moveBird(penguin);

sparrow.fly();

export {};