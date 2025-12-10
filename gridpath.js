
const rows = 5; 

const columns = 12; 
const dp = new Array(rows);

function bottomUp(n){


  for(let i = 0; i < rows; i++){
    dp[i] = new Array(columns);
  }

  for(let i = 0; i < rows; i ++) {
    for(let j = 0; j < columns; j++){
      let result = right(dp[i][j]) + down(dp[i][j])
      dp[i][j] = result;

    }
  }
    
  
}


function right(i,j){
  if(dp[i][j-1] <= 1){
    return 1;
  }
  else {
    return dp[i][j-1];
  }
}

function down(i, j){
  if(dp[i-1][j]) <= 1 {
    return 1;
  }
  else {
    return dp[i-1][j]; 
  }
}
