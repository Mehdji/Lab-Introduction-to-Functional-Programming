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

function add(a:number,b:number): number{
    return a + b;

}

console.log(add(2,2));

function increment():number{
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
    grade : 14
}
console.log(student);

function updateStudent(student:object,newGrade:number){
    const updateStudent = {...student,grade:newGrade}
    return updateStudent
}


console.log(updateStudent(student,16));


/*
    Exercice 3 Appliquer plusieurs fois.

*/
console.log("---Exercice 3 Appliquer plusieurs fois----\n");

const double = (x:number)=>x*2;

//Avec for.
function applyNTimes(f: (x: number) => number, n: number, x:number):number{
    
    for(let i =0; i < n; i++){

        x=f(x)

    }
        
    return x;

}

console.log(applyNTimes(double,4,5));

//Avec fonction recursive.

function applyNTimesRecurs(f: (x: number) => number, n: number, x:number):number{

    if (n == 0){
        return x;
    }

    x=f(x);
    

    return applyNTimesRecurs(double,n-1,x);

}

console.log(applyNTimesRecurs(double,4,5));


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
const evenFilter = (x:number)=> x%2 === 0 ? true : false;
//Fonction qui multiplie par 2.
//Pour map.
const multiplyPerTwo = (x:number)=>x*2;
//Fonction qui additionne deux valeurs données en argument.
//Pour reduce.
const addValues = (a:number,b:number)=>a+b;


console.log(numbers.filter(evenFilter).map(multiplyPerTwo).reduce(addValues,0));


/*
    Exercice 4.2 — Somme moyenne et produit
    une fonction sum utilisant reduce,
    une fonction average qui utilise sum,
    une fonction product qui multiplie tous les éléments.
*/

function sum(list:number[]){
    return list.reduce((a,b)=>a+b);
    
}

function average(list:number[]){
    return sum(list)/list.length;

}

function product(list:number[]){
    return list.reduce((a,b)=>a*b);

}

console.log(sum(numbers));
console.log(average(numbers));
console.log(product(numbers));