export class Drink {
    #temperature;
    constructor(name, price, size, temperature) {
        this.name = name;
        this.price = price;
        this.size = size;
        this.#temperature = temperature;
    }

    getInfo() {
        return `Drink: ${this.name}, Price: $${this.price}, Size: ${this.size}, Temperature: ${this.#temperature}`;
    }

    gettemperature() {
        return this.#temperature;
    }
    settemperature(newTemperature) {
        this.#temperature = newTemperature;
    }

    setdrink(name, price, size, temperature) {
        this.name = name;
        this.price = price;
        this.size = size;
        this.#temperature = temperature;
    }

    servedrrink() {
        return `The ${this.name} is served at ${this.#temperature} degrees.`;
    }
}   

class Coffee extends Drink {
    constructor(name, price, size, temperature, roast) {
        super(name, price, size, temperature);
        this.roast = roast;
    }

}

class Tea extends Drink {
    constructor(name, price, size, temperature, type) {
        super(name, price, size, temperature);
        this.type = type;
    }
}

class Juice extends Drink {
    constructor(name, price, size, temperature, fruit) {
        super(name, price, size, temperature);
        this.fruit = fruit;
    }
}

class Cafe {
    constructor(name, location) {
        this.name = name;
        this.location = location;
    }
    getCafeInfo() {
        return `Cafe: ${this.name}, Location: ${this.location}`;
    }
    OrderвDrink(drink) {
        return `Order: ${drink.getInfo()}`;
    }
}