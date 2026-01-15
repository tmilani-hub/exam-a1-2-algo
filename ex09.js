// ex09.js

function inverserTableau(tab) {
	let newtab = [];
	for (let i = 0; i < tab.length; i++) {
		newtab.unshift(tab[i]);
	}
	return newtab;
}

console.log(inverserTableau([1, 2, 3])); // Résultat attendu: [3, 2, 1]
console.log(inverserTableau(["a", "b", "c"])); // Résultat attendu: ["c", "b", "a"]
console.log(inverserTableau([])); // Résultat attendu: []
