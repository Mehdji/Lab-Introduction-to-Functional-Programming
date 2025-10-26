/*
NAOUI Mehdi
B3 + L CNAM
TP - Introduction au fonctionnel
*/

/*
    Exercice 1 — Fonction pure vs impure
    Créer une fonction pure add(a: number, b: number): number
    Créer une fonction impure increment() qui augmente une variable globale.
    Observer la différence en exécutant plusieurs fois chaque fonction.
*/
console.log("---Exercice 1 — Fonction pure vs impure----\n");
let counter = 0;

function add(a: number, b: number): number {
    return a + b;

}

console.log(add(2, 2));

function increment(): number {
    counter++;
    return counter;
}

console.log(increment());

/*
Pourquoi add est-elle prévisible ?
    la fonction additionne les arguments en entrée simplement.
Pourquoi increment ne l’est pas ?
    Ici la variable counter est global.
    chaque incrémentation ajoute 1 a la valeur déja stocké.
*/

/*
Exercice 2: immutabilité
Écrire une fonction updateGrade(student, newGrade) qui retourne un nouvel objet avec la nouvelle note, 
sans modifier l’original.
Astuce : utiliser le spread operator { ...student, grade: newGrade }.

*/
console.log("---Exercice 2: immutabilité----\n")

const student = {
    name: "Léo",
    grade: 14
}
console.log(student);

function updateStudent(student: object, newGrade: number) {
    const updateStudent = { ...student, grade: newGrade }
    return updateStudent
}


console.log(updateStudent(student, 16));


/*
    Exercice 3 Appliquer plusieurs fois.

*/
console.log("---Exercice 3 Appliquer plusieurs fois----\n");

const double = (x: number) => x * 2;

//Avec for.
function applyNTimes(f: (x: number) => number, n: number, x: number): number {

    for (let i = 0; i < n; i++) {

        x = f(x)

    }

    return x;

}

console.log(applyNTimes(double, 4, 5));

//Avec fonction recursive.

function applyNTimesRecurs(f: (x: number) => number, n: number, x: number): number {

    if (n == 0) {
        return x;
    }

    x = f(x);


    return applyNTimesRecurs(double, n - 1, x);

}

console.log(applyNTimesRecurs(double, 4, 5));


/*
    Partie 4 — map, filter, reduce
*/

/*
Garder uniquement les nombres pairs,
Les multiplier par 2,
Calculer leur somme.
Ecrire une seule ligne utilisant filter, map, puis reduce.
*/

console.log("---Partie 4 — map, filter, reduce----\n");
const numbers = [1, 2, 3, 4, 5, 6];

//Fonction qui initialise modulo pour retourner un booleen via un ternaire et détermine si pair/impair.
//Pour filter.
const evenFilter = (x: number) => x % 2 === 0 ? true : false;
//Fonction qui multiplie par 2.
//Pour map.
const multiplyPerTwo = (x: number) => x * 2;
//Fonction qui additionne deux valeurs données en argument.
//Pour reduce.
const addValues = (a: number, b: number) => a + b;


console.log(numbers.filter(evenFilter).map(multiplyPerTwo).reduce(addValues, 0));


/*
    Exercice 4.2 — Somme moyenne et produit
    une fonction sum utilisant reduce,
    une fonction average qui utilise sum,
    une fonction product qui multiplie tous les éléments.
*/

function sum(list: number[]) {
    return list.reduce((a, b) => a + b);

}

function average(list: number[]) {
    return sum(list) / list.length;

}

function product(list: number[]) {
    return list.reduce((a, b) => a * b);

}

console.log(sum(numbers));
console.log(average(numbers));
console.log(product(numbers));


/*--Partie 5 — Autres fonctions de liste--*/

const users = [
    { name: "Alice", age: 25 },
    { name: "Bob", age: 15 },
    { name: "Charlie", age: 30 },
    { name: "Diana", age: 17 }

];

/*Exercice 5.1 — find*/
/*Trouver le premier utilisateur majeur avec find.*/
console.log("--Exercice 5.1 — find--\n");

interface user {
    name: string,
    age: number
}

console.log("Trouver le premier utilisateur majeur avec find.");
console.log(users.find((user: user) => user.age > 17));
console.log("-Vérifier s’il y a au moins un mineur (some)");
console.log(users.some((user: user) => user.age < 18));
console.log("Vérifier si tous les utilisateurs ont plus de 10 ans (every)");
console.log(users.every((user: user) => user.age > 10));

/*--Exercice 5.3 — includes--*/
console.log("--Exercice 5.3 — includes--")
const users_list = users.map((users: user) => users.name);

console.log("Inclus Eve?")
console.log(users_list.includes("eve"));
console.log("Inclus Alice?")
console.log(users_list.includes("Alice"));

/*-- 5.4 FlatMap: hobbies--*/
console.log("-- 5.4 FlatMap: hobbies--\n")

interface usersWithHobbies {
    name: string,
    hobbies: string[]
}

const usersWithHobbies = [
    { name: "Alice", hobbies: ["climbing", "yoga"] },
    { name: "Bob", hobbies: ["gaming"] },
    { name: "Charlie", hobbies: ["reading", "hiking"] },
];

console.log(usersWithHobbies.flatMap((user: usersWithHobbies) => user.hobbies));

/*--Exercice 5.5 — sort et slice--*/
console.log("--Exercice 5.5 — sort et slice--")
console.log("Trier les utilisateurs par âge croissant, sans modifier la liste d’origine.")
console.log("non trié:\n");

console.log(users);

console.log("trié:\n");
//Utilise la méthode .sort() soustrait les age des deux propriétés ages de chacun des objets comparés.
//Donne 1 si a>b et -1 si a<b.
users.sort((usr1,usr2)=>usr1.age-usr2.age);

console.log(users);
console.log(users.slice(0,2));


