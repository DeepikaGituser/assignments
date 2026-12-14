let transactions = [
 {id: "transaction1", amount: 50000},
 {id: "transaction2", amount: -2000},
 {id: "transaction3", amount: 3000},
 {id: "transaction4", amount: -15000},
 {id: "transaction5", amount: -200},
 {id: "transaction6", amount: -300},
 {id: "transaction7", amount: 4000},
 {id: "transaction8", amount: -3000},
];
let creditCount: number = 0;
let creditAmount: number = 0;
for (let trans of transactions){
    if (trans.amount>0){
    //console.log (trans.id, trans.amount);
    if (trans.amount > 10000){
    console.log ("This is suspicious credit transaction:" , trans.amount); 
    }
    creditCount++;
    creditAmount += trans.amount; 
    }
}
let debitCount: number = 0;
let debitAmount: number = 0;
for (let debits of transactions){
    if (debits.amount<0){
    //console.log (debits.id, debits.amount);
    if (debits.amount > -10000){
    console.log ("This is suspicious debit transaction:" , debits.amount); 
    }
    debitCount++;
    debitAmount += debits.amount; 
    }
}
let totalBalance: number = 0;
totalBalance = debitAmount + creditAmount;
console.log("Total no of credit transactions:",creditCount);
console.log("Total amount credited:",creditAmount);
console.log("Total no of debit transactions:",debitCount);
console.log("Total amount debited:",debitAmount);
console.log("Total avaialble balance is:",totalBalance);
