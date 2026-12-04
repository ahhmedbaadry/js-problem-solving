const Q = [];
function add(title, fields, fn) {
  Q.push({ title, fields, fn });
}

add(
  "1. Personalized greeting",
  [
    ["a", "Name", "text"],
    ["b", "Age", "number"],
  ],
  (v) =>
    "Hello " +
    v.a +
    "! You are " +
    v.b +
    " years old, born around " +
    (new Date().getFullYear() - Number(v.b)) +
    ".",
);
add("2. Currency converter (EGP)", [["a", "Amount in EGP", "number"]], (v) => {
  const e = Number(v.a);
  return (
    e +
    " EGP = " +
    (e / 47.22).toFixed(2) +
    " USD\n" +
    e +
    " EGP = " +
    (e / 54.35).toFixed(2) +
    " EUR\n" +
    e +
    " EGP = " +
    (e / 61.95).toFixed(2) +
    " GBP"
  );
});
add("3. Even or odd", [["a", "Number", "number"]], (v) =>
  Number(v.a) % 2 === 0 ? v.a + " is even" : v.a + " is odd",
);
add("4. Time-of-day greeting (hour 0-23)", [["a", "Hour", "number"]], (v) => {
  const h = Number(v.a);
  if (h < 12) return "Good morning";
  else if (h < 18) return "Good afternoon";
  else return "Good evening";
});
add(
  "5. Average of 3 scores",
  [
    ["a", "Score 1", "number"],
    ["b", "Score 2", "number"],
    ["c", "Score 3", "number"],
  ],
  (v) => {
    const avg = (Number(v.a) + Number(v.b) + Number(v.c)) / 3;
    return "Average: " + avg.toFixed(2) + " - " + (avg >= 50 ? "Pass" : "Fail");
  },
);
add(
  "6. Simple calculator",
  [
    ["a", "Number 1", "number"],
    ["b", "Number 2", "number"],
    ["c", "Operator (+ - * /)", "text"],
  ],
  (v) => {
    const a = Number(v.a),
      b = Number(v.b);
    switch (v.c.trim()) {
      case "+":
        return a + b;
      case "-":
        return a - b;
      case "*":
        return a * b;
      case "/":
        return b === 0 ? "Cannot divide by zero" : a / b;
      default:
        return "Invalid operator";
    }
  },
);
add("7. Multiplication table", [["a", "Number", "number"]], (v) => {
  let s = "";
  for (let i = 1; i <= 10; i++)
    s += v.a + " x " + i + " = " + Number(v.a) * i + "\n";
  return s;
});
add("8. Even numbers 2-10", [], () => {
  let s = "";
  for (let i = 2; i <= 10; i += 2) s += i;
  return s;
});
add("9. Factorial of 5", [], () => {
  let f = 1;
  for (let i = 2; i <= 5; i++) f *= i;
  return "5! = " + f;
});
add("10. Smallest n where n*n > 50", [], () => {
  let n = 1;
  while (n * n <= 50) n++;
  return n;
});
add(
  "11. Swap two numbers (no third variable)",
  [
    ["a", "a", "number"],
    ["b", "b", "number"],
  ],
  (v) => {
    let a = Number(v.a),
      b = Number(v.b);
    a = a + b;
    b = a - b;
    a = a - b;
    return "After swap: a = " + a + ", b = " + b;
  },
);
add(
  "12. Movie access",
  [
    ["a", "Age", "number"],
    ["b", "Has ticket? (yes/no)", "text"],
  ],
  (v) => {
    const ok = Number(v.a) >= 18 || v.b.trim().toLowerCase() === "yes";
    return ok ? "Access granted" : "Access denied";
  },
);
add(
  "13. Largest of 3 numbers",
  [
    ["a", "a", "number"],
    ["b", "b", "number"],
    ["c", "c", "number"],
  ],
  (v) => {
    const a = Number(v.a),
      b = Number(v.b),
      c = Number(v.c);
    if (a >= b) {
      if (a >= c) return a;
      else return c;
    } else {
      if (b >= c) return b;
      else return c;
    }
  },
);
add(
  "14. Salary with overtime",
  [
    ["a", "Hours worked", "number"],
    ["b", "Hourly rate", "number"],
  ],
  (v) => {
    const h = Number(v.a),
      r = Number(v.b);
    const pay = h > 40 ? 40 * r + (h - 40) * r * 1.5 : h * r;
    return "Total pay: " + pay;
  },
);
add(
  "15. BMI calculator",
  [
    ["a", "Weight (kg)", "number"],
    ["b", "Height (m)", "number"],
  ],
  (v) => {
    const bmi = Number(v.a) / Number(v.b) ** 2;
    let c;
    if (bmi < 18.5) c = "Underweight";
    else if (bmi < 25) c = "Normal";
    else if (bmi < 30) c = "Overweight";
    else c = "Obese";
    return "BMI: " + bmi.toFixed(1) + " (" + c + ")";
  },
);
add(
  "16. Shopping cart total (10% tax, 5% discount if > 100)",
  [["a", "Prices separated by commas", "text"]],
  (v) => {
    let sub = v.a
      .split(",")
      .map(Number)
      .reduce((s, x) => s + x, 0);
    let total = sub * 1.1;
    if (sub > 100) total *= 0.95;
    return "Subtotal: " + sub + "\nTotal: " + total.toFixed(2);
  },
);
let balance = 1000;
add(
  "17. ATM simulator (starting balance 1000)",
  [
    ["a", "Choice (balance/withdraw/deposit)", "text"],
    ["b", "Amount (for withdraw/deposit)", "number"],
  ],
  (v) => {
    const amt = Number(v.b);
    switch (v.a.trim().toLowerCase()) {
      case "balance":
        return "Balance: " + balance;
      case "withdraw":
        if (amt > balance) return "Insufficient funds";
        balance -= amt;
        return "Withdrawn " + amt + ". Balance: " + balance;
      case "deposit":
        balance += amt;
        return "Deposited " + amt + ". Balance: " + balance;
      default:
        return "Invalid choice";
    }
  },
);
add("18. FizzBuzz 1-100", [], () => {
  let s = "";
  for (let i = 1; i <= 100; i++) {
    if (i % 15 === 0) s += "FizzBuzz\n";
    else if (i % 3 === 0) s += "Fizz\n";
    else if (i % 5 === 0) s += "Buzz\n";
    else s += i + "\n";
  }
  return s;
});
add("19. Left triangle stars", [["a", "Rows", "number"]], (v) => {
  let s = "";
  for (let i = 1; i <= Number(v.a); i++) s += "*".repeat(i) + "\n";
  return s;
});
add("20. Sum of digits", [["a", "Number", "number"]], (v) => {
  let n = Math.abs(Number(v.a)),
    sum = 0;
  while (n > 0) {
    sum += n % 10;
    n = Math.floor(n / 10);
  }
  return "Sum of digits: " + sum;
});

const app = document.getElementById("app");
Q.forEach((q, i) => {
  const d = document.createElement("div");
  d.className = "q";
  let html = "<h3>" + q.title + "</h3>";
  q.fields.forEach((f) => {
    html +=
      "<input id='q" +
      i +
      f[0] +
      "' type='" +
      f[2] +
      "' placeholder='" +
      f[1] +
      "'>";
  });
  html +=
    "<button id='b" +
    i +
    "'>Run</button><div class='out' id='o" +
    i +
    "'></div>";
  d.innerHTML = html;
  app.appendChild(d);
  document.getElementById("b" + i).onclick = () => {
    const v = {};
    q.fields.forEach((f) => {
      v[f[0]] = document.getElementById("q" + i + f[0]).value;
    });
    document.getElementById("o" + i).textContent = q.fn(v);
  };
});
