const board = document.querySelector('#board');
const replay = document.querySelector('#replay');
const columns = [0, 1, 1, 2, 5, 2, 2, 3, 5, 3, 6, 3, 3];
const cells = Array.from({length: 42}, () => {
  const cell = document.createElement('span');
  cell.className = 'cell';
  board.append(cell);
  return cell;
});
function draw(turns) {
  const heights = Array(7).fill(0);
  cells.forEach(cell => { cell.className = 'cell'; });
  columns.slice(0, turns).forEach((column, turn) => {
    const row = 5 - heights[column]++;
    const cell = cells[row * 7 + column];
    cell.classList.add(turn % 2 === 0 ? 'orange' : 'cream');
    if (turns === columns.length && row + column === 5 && column < 4) cell.classList.add('win');
  });
  board.setAttribute('aria-label', turns === columns.length ? 'Final position. Four orange pieces form a rising diagonal.' : 'Four in a Row example, move ' + turns + ' of 13.');
}
draw(columns.length);
replay.hidden = false;
replay.addEventListener('click', () => {
  replay.disabled = true;
  let turn = 0;
  draw(turn);
  const timer = setInterval(() => {
    draw(++turn);
    if (turn === columns.length) {
      clearInterval(timer);
      replay.disabled = false;
    }
  }, 240);
});
