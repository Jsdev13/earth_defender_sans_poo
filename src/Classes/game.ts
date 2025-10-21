export class Game {

    private context: CanvasRenderingContext2D;
    public readonly CANVAS_WIDTH: number = 900;
    public readonly CANVAS_HEIGHT: number = 600;

    constructor() {
        // Init Game canvas


    }
}

window.onload = main;

function main() {
    const CANVAS_WIDTH = 1000;
    const CANVAS_HEIGHT = 800;

    const canvas = document.querySelector("canvas");
    const context = canvas.getContext("2d");

    // Hauteur/Longueur canvas

    canvas.width = CANVAS_WIDTH;
    canvas.height = CANVAS_HEIGHT;

    // recuperer l'image
    const alienImg: HTMLImageElement = document.querySelector("img.alien");
    const playerImg: HTMLImageElement = document.querySelector("img.player");
    const starImg: HTMLImageElement = document.querySelector("img.star");

    // POS PLAYER BASE
    const playerPos = {
        x: CANVAS_WIDTH / 2,
        y: CANVAS_HEIGHT - 100
    };
    
    
    // Direction specifique au joueur
    type Direction = 0 | 1 | -1;
    let direction: Direction = 0;

    const alienPos1 = {
        x: Math.random() * 500,
        y: 0
    }

    const alienPos2 = {
        x: Math.random() * 500,
        y: 0
    }

    const alienPos3 = {
        x: Math.random() * 500,
        y: 0
    }

    const alienPos4 = {
        x: Math.random() * 500,
        y: 0
    }

    setInterval(() => {
        // Efface le contenu du canvas
        context.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        // Dessine l'arrière-plan en violet
        context.fillStyle = "#68046bff";
        context.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        // Affiche les etoiles random
        for (let i = 0; i < 50; i++) {
            context.drawImage(
                starImg,
                Math.random() * CANVAS_WIDTH,
                Math.random() * CANVAS_HEIGHT,
                starImg.width,
                starImg.height
            );
        }

        // Dessine les aliens 
        context.drawImage(
            alienImg,
            alienPos1.x,
            alienPos1.y,
            alienImg.width,
            alienImg.height
        );
        
        context.drawImage(
            alienImg,
            alienPos2.x,
            alienPos2.y,
            alienImg.width,
            alienImg.height
        );
        context.drawImage(
            alienImg,
            alienPos3.x,
            alienPos3.y,
            alienImg.width,
            alienImg.height
        );
        context.drawImage(
            alienImg,
            alienPos4.x,
            alienPos4.y,
            alienImg.width,
            alienImg.height
        );

        // Déplace l'alien vers le bas pour la prochaine boucle
        alienPos1.y += 1;
        alienPos2.y += 1;
        alienPos3.y += 1;
        alienPos4.y += 1;

        // Dessine le joueur
        context.drawImage(
            playerImg,
            playerPos.x,
            playerPos.y,
            playerImg.width,
            playerImg.height
        );
        playerPos.x += 10 * direction;

    }, 10);

    // KEY DOWN
    document.addEventListener("keydown", (event) => {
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
    document.addEventListener("keyup", (event) => {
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