
const rows = 5; 
const columns = 12;

const dp = new Array(rows);
const walls = [[0,3],[0,9],[1,1],[1,5],[2,2],[2,7],[2,11],[3,4]]

async function bottomUp(){


  for(let i = 0; i < rows; i++){
    dp[i] = new Array(columns);
  }

  dp[rows-1][columns-1] = 1;
  updateCell(rows-1, columns-1, 1);
  await sleep(200);

  for(let i = 0; i < rows; i++){
    for(let j = 0; j < columns; j++){
      for(let g = 0; g < 8; g++){
        if(i === walls[g][0] && j === walls[g][1]){
          dp[i][j] = true;
        }
           
      }
    }
  } 
  
  for(let i = rows-1; i >= 0; i --) {
    for(let j = columns-1; j >= 0; j--){
      //skkipper hvis vi er op end position
      if(i === rows-1 && j === columns-1){
        continue;
      }
      /skips der hvor der er walls 
      if(dp[i][j] === true){
        continue;
      }
      let result = right(i,j) + down(i,j)
      dp[i][j] = result;
      updateCell(i, j, result);
      await sleep(50);

    }
  }

  // Highlight final result at S
  updateCell(0, 0, dp[0][0]);

}


function right(i,j){ 

  if(j < columns-1){
    if(dp[i][j+1] === true){
      return 0;
    }
    return dp[i][j+1];
  }
  else{
    return 0;
  }
}

function down(i, j){

  if(i < rows-1){ 
    if(dp[i+1][j] === true){
      return 0; 
    }
    return dp[i+1][j];
  }
  else {
    return 0; 
  }
}



function isWall(i,  j) {
  for(let g = 0; g < walls.length; g++){
    if(i === walls[g][0] && j === walls[g][1]){
      return true;
    }
  }
  return false;
}

function initializeGrid(){
  const table = document.getElementById("gridTable");
  table.innerHTML = '';

  for(let i = 0; i < rows; i++) {
    const row = table.insertRow();

    for(let j = 0; j < columns; j++) {
      const cell = row.insertCell();
      cell.id = `cell-${i}-${j}`;

      if(isWall(i, j)) {
        cell.className = 'wall';
      } else if(i === 0 && j === 0) {
        cell.textContent = 'S';
      } else if(i === rows-1 && j === columns-1) {
        cell.textContent = 'E';
      }
    }
  }
}

function updateCell(i, j, value) {
  const cell = document.getElementById(`cell-${i}-${j}`);

  if(cell && !cell.classList.contains('wall')) {
    if(i === 0 && j === 0) {
      cell.textContent = `S=${value}`;
      cell.classList.add('highlight');
    } else if(i === rows-1 && j === columns-1) {
      cell.textContent = `E=${value}`;
    } else {
      cell.textContent = value;
    }
    cell.classList.add('filled');
  }
}

// Sleep function for animation delays
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Main function called when button is clicked
async function startBeregning() {
  const btn = document.getElementById('beregnBtn');
  btn.disabled = true;
  btn.textContent = 'Beregner...';

  // Reset and initialize grid
  initializeGrid();
  await sleep(300);

  // Run the calculation
  await bottomUp();

  // Re-enable button
  btn.disabled = false;
  btn.textContent = 'Beregn Stier Igen';
}

document.addEventListener('DOMContentLoaded', initializeGrid);
