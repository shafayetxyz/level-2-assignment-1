type InputP1 = string | number | boolean;
type OutputP1 = string | number | boolean;

function formatValue(input: InputP1): OutputP1 {
    if (typeof input === 'string') {
        return input.toUpperCase();
    } else if (typeof input === 'number') {
        return input * 10;
    } else {
        return !input;
    }
}



type InputP2 = string | [];
type OutputP2 = number;
function getLength(input: InputP2): OutputP2 {
    if (typeof input === 'string') {
        return input.length;
    } else if (Array.isArray(input)) {
        return input.length;
    }
    return 0;
}



class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    getDetails(): string {
        return `Name: ${this.name}, Age: ${this.age}`;
    }
}


interface Item {
    title: string;
    rating: number;
}

function filterByRating(items: Item[]): Item[] {
    return items.filter(item => item.rating >= 4 && item.rating <= 5);
}



interface User {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
}

function filterActiveUsers(users: User[]): User[] {
    return users.filter(user => user.isActive);
}



interface Book {
    title: string;
    author: string;
    publishedYear: number;
    isAvailable: boolean;
}

function printBookDetails(book: Book): void {
    const available = book.isAvailable ? 'Yes' : 'No';
    console.log(
        `Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${available}`
    );
}



type InputP7 = string | number;

function getUniqueValues(array1: InputP7[], array2: InputP7[]): InputP7[] {
    const result: InputP7[] = [];

    const exists = (collection: InputP7[], value: InputP7): boolean => {
        for (let i = 0; i < collection.length; i++) {
            if (collection[i] === value) return true;
        }
        return false;
    };

    for (let i = 0; i < array1.length; i++) {
        if (!exists(result, array1[i])) {
            result[result.length] = array1[i];
        }
    }

    for (let i = 0; i < array2.length; i++) {
        if (!exists(result, array2[i])) {
            result[result.length] = array2[i];
        }
    }

    return result;
}



interface Product {
    name: string;
    price: number;
    quantity: number;
    discount?: number;
}

function calculateTotalPrice(products: Product[]): number {
    return products.reduce((total, product) => {
        const discount = product.discount || 0;
        const finalPrice = product.price * product.quantity * ((100 - discount) / 100);
        return total + finalPrice;
    }, 0);
}


