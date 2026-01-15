// ex10.js

function filtrerDoublon(tab) {
	let newtab = [];
	for (let i = 0; i < tab.length; i++) {
		for (let y = i + 1; y < tab.length; y++) {
			if (tab[i] === "") {
				break;
			}
			if (tab[i] === tab[y]) {
				newtab.push(tab[i]);
				tab[y] = "";
				break;
			}
		}
	}
	return newtab;
}

console.log(filtrerDoublon([1, 2, 3])); // Résultat attendu: [1]
console.log(filtrerDoublon([1, 1, 2, 2, 3])); // Résultat attendu: [1, 2]
console.log(filtrerDoublon([1, 1, 4, 3, 4, 2])); // Résultat attendu: [1, 4]
console.log(filtrerDoublon([0, 0, 16, 25, 24, 16, 24, 2, 16, 4])); // Résultat attendu: [0, 16, 24]
