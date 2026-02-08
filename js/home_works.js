

let moveX = 0
let moveY = 0
const block = document.querySelector('.child_block');
const parentBlock = document.querySelector('.parent_block');
const sizeX = parentBlock.clientWidth - block.offsetWidth;
const sizeY = parentBlock.clientHeight - block.offsetHeight;

function moveBlock() {
    if (moveY === 0 && moveX < sizeX) {
        moveX++;
        block.style.left = `${moveX}px`;
    }
    else if (moveX >= sizeX && moveY < sizeY) {
        moveY++;
        block.style.top = `${moveY}px`;
    }
    else if (moveY >= sizeY && moveX > 0) {
        moveX--;
        block.style.left = `${moveX}px`;
    }
    else if (moveX === 0 && moveY > 0) {
        moveY--;
        block.style.top = `${moveY}px`;
    }
    requestAnimationFrame(moveBlock);
}
moveBlock();



