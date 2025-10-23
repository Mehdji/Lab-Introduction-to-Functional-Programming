/*
NAOUI Mehdi
B3 + L CNAM
TP - Introduction au fonctionnel
*/
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
/*
    Exercice 1 — Fonction pure vs impure
    Créer une fonction pure add(a: number, b: number): number
    Créer une fonction impure increment() qui augmente une variable globale.
    Observer la différence en exécutant plusieurs fois chaque fonction.
*/
console.log("---Exercice 1 — Fonction pure vs impure----\n");
var counter = 0;
function add(a, b) {
    return a + b;
}
console.log(add(2, 2));
function increment() {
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
console.log("---Exercice 2: immutabilité----\n");
var student = {
    name: "Léo",
    grade: 14
};
console.log(student);
function updateStudent(student, newGrade) {
    var updateStudent = __assign(__assign({}, student), { grade: newGrade });
    return updateStudent;
}
console.log(updateStudent(student, 16));
/*
    Exercice 3 Appliquer plusieurs fois.

*/
console.log("---Exercice 3 Appliquer plusieurs fois----\n");
var double = function (x) { return x * 2; };
//Avec for.
function applyNTimes(f, n, x) {
    for (var i = 0; i < n; i++) {
        x = f(x);
    }
    return x;
}
console.log(applyNTimes(double, 4, 5));
//Avec fonction recursive.
function applyNTimesRecurs(f, n, x) {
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
var numbers = [1, 2, 3, 4, 5, 6];
//Fonction qui initialise modulo pour retourner un booleen via un ternaire et détermine si pair/impair.
//Pour filter.
var evenFilter = function (x) { return x % 2 === 0 ? true : false; };
//Fonction qui multiplie par 2.
//Pour map.
var multiplyPerTwo = function (x) { return x * 2; };
//Fonction qui additionne deux valeurs données en argument.
//Pour reduce.
var addValues = function (a, b) { return a + b; };
console.log(numbers.filter(evenFilter).map(multiplyPerTwo).reduce(addValues, 0));
/*
    Exercice 4.2 — Somme moyenne et produit
    une fonction sum utilisant reduce,
    une fonction average qui utilise sum,
    une fonction product qui multiplie tous les éléments.
*/
function sum(list) {
    return list.reduce(function (a, b) { return a + b; });
}
function average(list) {
    return sum(list) / list.length;
}
function product(list) {
    return list.reduce(function (a, b) { return a * b; });
}
console.log(sum(numbers));
console.log(average(numbers));
console.log(product(numbers));
