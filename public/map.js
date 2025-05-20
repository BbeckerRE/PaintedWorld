const map = [];
const tileSize = 40;
const canvas = document.getElementById('mapCanvas');
const ctx = canvas.getContext('2d');
const gridWidth = canvas.width / 25;

const drawGrid = () => {
    for (let x = 0; x <= canvas.width; x += tileSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.closePath();
        ctx.stroke();
    }
    for (let y = 0; y <= canvas.height; y += tileSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.closePath();
        ctx.stroke();
    }
}

ctx.fillStyle = '#f5f5dc';
ctx.fillRect(0, 0, canvas.width, canvas.height);

drawGrid();
