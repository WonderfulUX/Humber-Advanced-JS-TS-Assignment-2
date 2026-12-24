
const accounts = [
    {
        id: 101,
        holder: 'Ali Hassan',
        balance: 2500,
        isActive: true,
        transactions: [200, -50, -100]
    },
    {
        id: 102,
        holder: 'Sara Ali',
        balance: null,
        isActive: true,
        transactions: [500, -10]
    },
    {
        id: 103,
        holder: null,
        balance: 900,
        isActive: false,
        transactions: [100, -20, -30]
    },
    {
        id: 104,
        holder: 'John Doe',
        balance: 5000,
        isActive: true,
        transactions: [1000, -200, -300, 150]
    }
];

const roleCapabilities = {
    Viewer: {
        viewAccount(accountId) {
            return `${this.name} viewed account ${accountId}`;
        }
    },

    Auditor: {
        viewAuditLogs() {
            return `${this.name} viewed audit logs`;
        }
    },

    Approver: {
        approveLoan(loanId) {
            return `${this.name} approved loan ${loanId}`;
        }
    },

    TransferOperator: {
        transferFunds(fromId, toId, amount) {
            return `${this.name} transferred $${amount} from ${fromId} to ${toId}`;
        }
    }
};




//Task 1
function formatAccount(account) {
    return {
        id: account.id,
        status: account.isActive ? 'ACTIVE' : 'INACTIVE',
        holder: account.holder ?? 'UNKNOWN',
        balance: account.balance ?? 0,
        availableBalance: account.balance ?? 0,
    }
}
const formattedAccounts = accounts.map(account => formatAccount(account))
// UNCOMMENT LINES BELOW TO SEE TASK 1 RESULT
//console.log(formattedAccounts)


//Task 2
let result = [];

result = accounts.filter(account => account.isActive && (account.balance ?? 0) > 1000)
    .map(account => {
        return {
            id: account.id,
            holder: (account.holder ?? 'UNKNOWN').toUpperCase(),
            balanceWithBonus: (account.balance ?? 0) * 1.02
        }
    })

// UNCOMMENT LINES BELOW TO SEE TASK 2 RESULT
//console, log(result)

// ----- QUESTION -----
//  using filter and map indicate that we are filtering the accountsm, and then run some formatting,
// improves readability



// task 3

function getNetTransactionTotal(account) {
    console.log(account.transactions.reduce((accumulator, currentvalue) => accumulator + currentvalue, 0));
}
// UNCOMMENT LINES BELOW TO SEE TASK 3 RESULTS
// getNetTransactionTotal(accounts[1])
// getNetTransactionTotal(accounts[3])

// ----- QUESTION -----
// The initial value of the reduce function here is 0 instead of the balance of the account object
// because the it doesn't take into account the balance, this is just the amount that is going to 
// affect the balance

// task 4

function processAccounts(accounts, formatter) {
    return accounts.map(formatter)
}
const summaries = processAccounts(accounts, formatAccount);
// UNCOMMENT LINES BELOW TO SEE TASK 4 RESULT
// console.log(summaries)

// ----- QUESTION -----
// A first class citizen is a function that caan be passed as an argument to another function, or assigned to a variable.
// So the formatter, passed to the processAccount function is then  a first class citizen 

// Task 5
const accountAlert = {
    bankName: 'Secure Bank',

    sendAlert() {
        console.log(this)
        console.log(this.bankName + ' alert sent');
    }
};
const accountAlert2 = {
    bankName: 'Another Secure Bank',
};

// UNCOMMENT LINES BELOW TO SEE TASK 5 RESULTS
// setTimeout(accountAlert.sendAlert.bind(accountAlert), 1000);
// setTimeout(() => {
//     accountAlert.sendAlert()
// }, 1000);

// ----- QUESTION -----
// There's no benefit in this particular case using one version or the other 



// Task 6
const createFeeCalculator = (rate) => (amount) => amount * rate

const wireFee = createFeeCalculator(0.015);

const internationalFee = createFeeCalculator(0.03);

const atmFee = createFeeCalculator(0.005);

// UNCOMMENT LINES BELOW TO SEE TASK 6 RESULTS
// console.log(wireFee(1000))        // → 15
// console.log(wireFee(2000));          // → 30
// console.log(internationalFee(1000)); // → 30
// console.log(atmFee(500));            // → 2.5

// ----- QUESTION -----
// Currying allows to create multiple function from a generic function
// it makes the code cleaner and easier to read

//Task 7

function createEmployee(name) {
    return {
        name
    };
}

// Build these three employees:

const ali = Object.assign(createEmployee('Ali'), roleCapabilities.Viewer, roleCapabilities.Auditor)// Admin-level: Viewer + Auditor
const sara = Object.assign(createEmployee('Sara'), roleCapabilities.Viewer, roleCapabilities.TransferOperator)/// Operations: Viewer + TransferOperator
const mona = Object.assign(createEmployee('Mona'), roleCapabilities.Approver, roleCapabilities.Viewer)/// Senior: Approver + Auditor + Viewer

// UNCOMMENT LINES BELOW TO SEE TASK 7 RESULTS
// console.log(ali.viewAccount(33))
// console.log(sara.transferFunds(22, 44, 300))
// console.log(mona.approveLoan(177482882))

// ----- QUESTION -----
// This is very little code to add new properties to any object and this is a very flexible method instead of
// having a fixed stucture


//Task 8

class BankEmployee {
    constructor(name) {
        this.name = name;
    }

    getName() {
        return this.name;
    }
}

// Your task: apply two capabilities to the prototype here
Object.assign(BankEmployee.prototype, roleCapabilities.Viewer, roleCapabilities.Auditor);

// Then create an instance and prove the methods work:
const reviewer = new BankEmployee('Layla');

// UNCOMMENT LINES BELOW TO SEE TASK 8 RESULTS
// console.log(reviewer.viewAccount(103))
// console.log(reviewer.viewAuditLogs())

// ----- QUESTION -----
// For every new instance of the BankEmployee object, the roles are gonna be available, and we save memory, whereas for the task 8
// we have more flexibility assigning roles but would have to repeat the same Object.assign instuction when creating
// a new BankEmployee with the same roles


//Task 9
// Q1. Why is a pure function easier to test in a banking application?
// It returns predictable results.

// Q2. When would you choose bind instead of calling the method directly?
// We would use bind to use the function when we might loose context

// Q3. What is the difference between a first-class function and a higher-order function?
// The first class function can be assigned to a variable or passed to a function as a parameter, or returned from a function,
// and be used as a property of an object or be pushed to an array as a value.
// The higher-order function is a function that take another function as an argument or returns another function.

// Q4. What is the difference between currying and bind? When would you use each one?
// Bind is used when we need to keep the context of a variable, so if we need to run an async function with a 
// value that is going to be lost after the execution of the script, then we can use bind
// With currying, there are no variables that need to be saved. 

// Q5. Why do teams prefer composition over deep inheritance hierarchies in permission systems?
// It easier for scaling and to expand the range of properties of the object.
// Doing so, you're not sacrificing flexibility over useless inherited properties.


// Bonus task

const secureTransfer = {
    transferIfApproved(amount, approved) {
        console.log(approved ? `A transfer of $${amount} is successful` : 'Transfer has been denied')
    }
};

// Add the capability to sara:
Object.assign(sara, secureTransfer);

// UNCOMMENT LINES BELOW TO SEEBONUS TASK RESULTS
sara.transferIfApproved(5000, false);
// → 'Transfer denied'
sara.transferIfApproved(5000, true);
// → success message with amount