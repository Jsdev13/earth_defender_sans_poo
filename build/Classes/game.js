var Game = /** @class */ (function () {
    function Game() {
        // Init Game canvas
        this.CANVAS_WIDTH = 900;
        this.CANVAS_HEIGHT = 600;
    }
    return Game;
}());
export { Game };
window.onload = main;
function main() {
    var CANVAS_WIDTH = 1000;
    var CANVAS_HEIGHT = 800;
    var canvas = document.querySelector("canvas");
    var context = canvas.getContext("2d");
    // Hauteur/Longueur canvas
    canvas.width = CANVAS_WIDTH;
    canvas.height = CANVAS_HEIGHT;
    // recuperer l'image
    var alienImg = document.querySelector("img.alien");
    var playerImg = document.querySelector("img.player");
    var starImg = document.querySelector("img.star");
    // POS PLAYER BASE
    var playerPos = {
        x: CANVAS_WIDTH / 2,
        y: CANVAS_HEIGHT - 100
    };
    var direction = 0;
    var alienPos1 = {
        x: Math.random() * 500,
        y: 0
    };
    var alienPos2 = {
        x: Math.random() * 500,
        y: 0
    };
    var alienPos3 = {
        x: Math.random() * 500,
        y: 0
    };
    var alienPos4 = {
        x: Math.random() * 500,
        y: 0
    };
    setInterval(function () {
        // Efface le contenu du canvas
        context.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        // Dessine l'arrière-plan en violet
        context.fillStyle = "#68046bff";
        context.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        // Affiche les etoiles random
        for (var i = 0; i < 50; i++) {
            context.drawImage(starImg, Math.random() * CANVAS_WIDTH, Math.random() * CANVAS_HEIGHT, starImg.width, starImg.height);
        }
        // Dessine les aliens 
        context.drawImage(alienImg, alienPos1.x, alienPos1.y, alienImg.width, alienImg.height);
        context.drawImage(alienImg, alienPos2.x, alienPos2.y, alienImg.width, alienImg.height);
        context.drawImage(alienImg, alienPos3.x, alienPos3.y, alienImg.width, alienImg.height);
        context.drawImage(alienImg, alienPos4.x, alienPos4.y, alienImg.width, alienImg.height);
        // Déplace l'alien vers le bas pour la prochaine boucle
        alienPos1.y += 1;
        alienPos2.y += 1;
        alienPos3.y += 1;
        alienPos4.y += 1;
        // Dessine le joueur
        context.drawImage(playerImg, playerPos.x, playerPos.y, playerImg.width, playerImg.height);
        playerPos.x += 10 * direction;
    }, 10);
    // KEY DOWN
    document.addEventListener("keydown", function (event) {
        switch (event.key) {
            // Vers la droite 
            case "d":
            case "D":
                direction = 1;
                break;
            // Vers la gauche
            case "q":
            case "Q":
                direction = -1;
                break;
            default:
                break;
        }
    });
    // Key Released
    document.addEventListener("keyup", function (event) {
        switch (event.key) {
            // Player Stops
            case "d":
            case "D":
            case "q":
            case "Q":
                direction = 0;
                break;
            default:
                break;
        }
    });
}
