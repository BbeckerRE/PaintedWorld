const map = [];
const tileSize = 40;
const colorPicker = document.getElementById('customColorPicker');
const clearTile = document.getElementById('clearTile');
const tileColors = {
    tileGrass: '#1cc421',
    tileWater: '#1e42e1',
    tileSand: '#c2a85c',
    tileRock: '#444d4d',
    customTile: '#00fbff'
};

// Get Drawing Context for Canvas
const canvas = document.getElementById('mapCanvas');
const ctx = canvas.getContext('2d');

// Draws the Background Tile Grid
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

// Fills the Canvas Background Color
ctx.fillStyle = '#f5f5dc';
ctx.fillRect(0, 0, canvas.width, canvas.height);

drawGrid();

let selectedTile = null;

tilePalette.addEventListener('mousedown', event => {
    if (event.target.classList.contains('tile')) {
        selectedTile = event.target.id;
    }
});

// Initializes the map Array
const mapArray = () => {
    map.length = 0;
    for (let i = 0; i < 25; i++) {
        map.push(new Array(25).fill(null));
    }
};
mapArray();

function placeTileAt(event) {
        let rect = canvas.getBoundingClientRect();
        let x = (event.clientX - rect.left) / tileSize;
        let y = (event.clientY - rect.top) / tileSize;
        let col = Math.floor(x);
        let row = Math.floor(y);

        if (selectedTile === 'eraser' || event.shiftKey) {
        map[row][col] = null;
        ctx.fillStyle = '#f5f5dc';
        ctx.fillRect(col * tileSize, row * tileSize, tileSize, tileSize);
        drawGrid();
        } else if (selectedTile !== null) {
        map[row][col] = selectedTile;
        ctx.fillStyle = tileColors[selectedTile];
        ctx.fillRect(col * tileSize, row * tileSize, tileSize, tileSize);
        drawGrid();
    }
};

// Functionality for clicking tiles, placing them on the canvas, && erasing.
let isDragging = false;
canvas.addEventListener('mousedown', event => {
        isDragging = true;
        placeTileAt(event);
});
canvas.addEventListener('mousemove', event => {
    if (isDragging === true) {
        placeTileAt(event);
    }
});
canvas.addEventListener('mouseup', () => isDragging = false);
//canvas.addEventListener('mouseleave', () => isDragging = false);


colorPicker.addEventListener('input', event => {
    const color = event.target.value;
    tileColors['customTile'] = color;
    selectedTile = 'customTile';
});

colorPicker.addEventListener('click', event => {
    if (event.target.id === 'customColorPicker') {
        selectedTile = 'customTile';
    };
});

clearTile.addEventListener('click', () => {
    map.length = 0;
    mapArray();
    ctx.fillStyle = '#f5f5dc';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawGrid();
});
