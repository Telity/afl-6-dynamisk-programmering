
const rows = 5; 

const columns = 12; 
const dp = new Array(rows);
dp[rows-1][columns-1] = 1; 
function bottomUp(n){


  for(let i = 0; i < rows; i++){
    dp[i] = new Array(columns);
  }

  for(let i = rows-1; i <= 0; i --) {
    for(let j = columns-1; j <= 0; j--){
      let result = right(i,j) + down(i,j)
      dp[i][j] = result;

    }
  }
    
  
}


function right(i,j){
  if(dp[i][j+1] > 0){
    return dp[i][j+1];
  }
  else {
    return 0;
  }
}

function down(i, j){
  if(dp[i+1][j] > 0) {
    return dp[i+1][j];
  }
  else {
    return 0; 
  }
}
