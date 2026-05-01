var sub1 = parseFloat(prompt("Enter marks for Subject 1:"));
var sub2 = parseFloat(prompt("Enter marks for Subject 2:"));

if (isNaN(sub1) || isNaN(sub2) || sub1 < 0 || sub1 > 100 || sub2 < 0 || sub2 > 100) {
    alert("Invalid input");
} else {
    if (sub1 < 40 || sub2 < 40) {
        alert("Fail");
    } else {
        var avg = (sub1 + sub2) / 2;

        if (avg >= 75) {
            alert("Excellent");
        } else if (avg >= 60) {
            alert("Good");
        } else if (avg >= 50) {
            alert("Pass");
        } else {
            alert("Fail");
        }

        if (sub1 > 85 && sub2 > 85) {
            alert("Outstanding Performance");
        }
    }
}

//q2

var correctUsername = "abdul rafay";
var correctPassword = "1234";
var attempts = 0;

var username = prompt("Enter username:");

if (username !== correctUsername) {
    alert("Invalid Username");
} else {
    while (attempts < 3) {
        var password = prompt("Enter password:");

        if (password === correctPassword) {
            if (attempts === 0) {
                alert("Login Successful – Welcome Back");
            } else {
                alert("Login Successful");
            }
            break;
        } else {
            attempts++;
            alert("Incorrect Password");
        }
    }

    if (attempts >= 3) {
        alert("Too many attempts");
    }
}

//q3

var products = {
    "laptop": 6000,
    "phone": 3000,
    "mouse": 500
};

var item = prompt("Enter product name:");
var total = 0;

if (!products[item]) {
    alert("Product not available");
} else {
    var price = products[item];
    total += price;

    if (price > 4000) {
        alert("Premium Product Selected");
    }

    if (total > 5000) {
        total *= 0.85;
    } else if (total > 3000) {
        total *= 0.90;
    }

    alert("Final Bill: " + total);
}

//q4

var hours = parseFloat(prompt("Enter working hours:"));

if (isNaN(hours) || hours < 0 || hours > 24) {
    alert("Invalid input");
} else {
    if (hours >= 8) {
        alert("Full Day");
    } else if (hours >= 4) {
        alert("Partially Present");
    } else {
        alert("Absent");
    }

    if (hours > 10) {
        alert("Overtime Detected");
    }
}

//q5

var password = prompt("Enter password:");

if (password.length < 6) {
    alert("Weak Password");
} else {
    var hasLetter = /[a-zA-Z]/.test(password);
    var hasNumber = /[0-9]/.test(password);

    if (hasLetter && hasNumber) {
        alert("Strong Password");
    } else {
        alert("Medium Password");
    }

    if (password.indexOf("123") !== -1) {
        alert("Avoid common patterns");
    }
}

//q6

var balance = 50000;
var amount = parseFloat(prompt("Enter deposit amount:"));

if (isNaN(amount) || amount <= 0) {
    alert("Invalid amount");
} else {
    balance += amount;

    if (amount > 20000) {
        alert("Large Deposit Detected");
    }

    if (balance > 100000) {
        alert("High Account Balance");
    }

    alert("Updated Balance: " + balance);
}

//q7

var days = parseInt(prompt("Enter present days:"));

if (isNaN(days) || days < 0 || days > 30) {
    alert("Invalid input");
} else {
    var percent = (days / 30) * 100;

    if (percent >= 75) {
        alert("Eligible");
    } else if (percent >= 50) {
        alert("Warning");
    } else {
        alert("Not Eligible");
    }

    if (percent === 100) {
        alert("Perfect Attendance");
    }
} 

//qq8

var brands = ["apple", "samsung", "xiaomi"];
var prices = [80000, 40000, 20000];

var input = prompt("Enter brand:");

var index = brands.indexOf(input);

if (index === -1) {
    alert("Brand not available");
} else {
    var price = prices[index];
    alert("Price: " + price);

    if (price > 50000) {
        alert("High-End Device");
    } else if (price >= 20000) {
        alert("Mid-Range Device");
    } else {
        alert("Budget Device");
    }

    if (index === 0) {
        alert("Top Selling Brand");
    }
}

//q9

var score = 0;

var q1 = prompt("2 + 2 = ?");
if (q1 === "4") score++;

var q2 = prompt("Capital of Pakistan?");
if (q2.toLowerCase() === "islamabad") score++;

var q3 = prompt("5 * 2 = ?");
if (q3 === "10") score++;

if (score === 3) {
    alert("Excellent Performance");
    alert("Perfect Score");
} else if (score === 2) {
    alert("Good Job");
} else if (score === 1) {
    alert("Needs Improvement");
} else {
    alert("Try Again");
}

//q10


var p1 = parseFloat(prompt("Enter price 1:"));
var p2 = parseFloat(prompt("Enter price 2:"));
var p3 = parseFloat(prompt("Enter price 3:"));

if (p1 <= 0 || p2 <= 0 || p3 <= 0 || isNaN(p1) || isNaN(p2) || isNaN(p3)) {
    alert("Invalid input");
} else {
    var total = p1 + p2 + p3;

    if (p1 > 2000 || p2 > 2000 || p3 > 2000) {
        alert("Expensive Item Included");
    }

    if (total > 5000) {
        total *= 0.85;
    } else if (total > 3000) {
        total *= 0.90;
    }

    alert("Final Bill: " + total);
}