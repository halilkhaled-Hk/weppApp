// Données de stock statiques pour le test
const staticStockData = [
    { name: "Produit A", quantity: 15, minQuantity: 5 },
    { name: "Produit B", quantity: 0, minQuantity: 10 }, // Cet article fera échouer le test
    { name: "Produit C", quantity: 220, minQuantity: 50 },
    { name: "Produit D", quantity: 3, minQuantity: 5 }, // Stock faible
    { name: "Produit E", quantity: 45, minQuantity: 10 },
];

const stockListElement = document.getElementById('stock-list');
const totalItemsElement = document.getElementById('total-items');
const testResultElement = document.getElementById('test-result');
const runTestButton = document.getElementById('run-test-button');

/**
 * Affiche les données de stock dans l'interface utilisateur.
 */
function renderStock() {
    stockListElement.innerHTML = '';
    let totalItems = 0;

    staticStockData.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.classList.add('stock-item');

        const quantityClass = item.quantity <= item.minQuantity ? 'low-stock' : '';

        itemDiv.innerHTML = `
            <span class="item-name">${item.name}</span>
            <span class="item-quantity ${quantityClass}">Quantité: ${item.quantity}</span>
        `;

        stockListElement.appendChild(itemDiv);
        totalItems += item.quantity;
    });

    totalItemsElement.textContent = \`Total d'articles en stock : \${totalItems}\`;
}

/**
 * Exécute le test de stock.
 * Le test réussit si tous les articles ont une quantité > 0.
 * C'est un exemple simple de "test" pour une intégration CI/CD.
 */
function runStockTest() {
    // Réinitialiser l'affichage du résultat
    testResultElement.classList.add('hidden');
    testResultElement.classList.remove('success', 'failure');
    testResultElement.textContent = 'Résultat du Test : En cours...';

    // Simuler un délai pour le test (comme une requête API)
    setTimeout(() => {
        const failedItems = staticStockData.filter(item => item.quantity <= 0);

        if (failedItems.length === 0) {
            // Test réussi
            testResultElement.textContent = 'Résultat du Test : SUCCÈS. Tous les articles sont en stock (> 0).';
            testResultElement.classList.add('success');
            console.log("Test de stock réussi.");
        } else {
            // Test échoué
            const failedNames = failedItems.map(item => item.name).join(', ');
            testResultElement.textContent = \`Résultat du Test : ÉCHEC. Les articles suivants sont en rupture de stock : \${failedNames}\`;
            testResultElement.classList.add('failure');
            console.error(\`Test de stock échoué. Articles en rupture : \${failedNames}\`);
        }

        testResultElement.classList.remove('hidden');
    }, 500); // Délai de 500ms pour simuler le temps de traitement
}

// Événement pour le bouton de test
runTestButton.addEventListener('click', runStockTest);

// Initialisation de l'affichage du stock au chargement de la page
document.addEventListener('DOMContentLoaded', renderStock);
