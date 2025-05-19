const map = [];
const tileSize = 40;
const mapWidth = 25;
const mapHeight = 25;
const canvas = document.getElementById('mapCanvas');
const ctx = canvas.getContext('2d');

ctx.fillStyle = '#f5f5dc';
ctx.fillRect(0, 0, canvas.width, canvas.height);