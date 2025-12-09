
const rows = 5; 

const columns = 12; 

function bottomUp(n){

  const dp = new Array(n +1);

  for(int i = 0; i <= rows; i ++) {
    for(int j = 0; j <=columns; j++){
      right(dp[i][j]) + down(dp[i][j])
      dp[i][j] = 0;

    }
  }
    
  
}


function right(dp[i][j]){
  if(dp[i][j-1] <= 1){
    return 1;
  }
  else {
    return dp[i][j-1];
  }
}

function down(dp[i][j]){
  if(dp[i-1][j]) <= 1 {
    return 1;
  }
  else {
    return dp[i-1][j]; 
  }
}
