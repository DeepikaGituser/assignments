function customerCheck (
"customerName" = String;
"creditScore" = number;
"income" = String;
"isEmployed" = String;
"DTI" = number;
): void {
if (creditScore>=750){
    console.log (" Your loan is automatically approved.");
} else if (creditScore > 650 and <750){
        if (income >= "$50,000" ) {
            if (isEmployed = "yes") { 
                if (DTI<40) {
                    console.log ("the loan is approved.");
                } else {
                    console.log ("the loan is Denied.");
                } else {
                    console.log ("the loan is Denied.");
                }
            } else {
                
                    console.log ("the loan is Denied.");
            }
     } else {
                     console.log ("the loan is Denied.");
     }
    }
}

customerCheck (
"John Doe";
720;
"55000.0";
"yes";
35;
);