function solution(n) {
  let arr = n.split("");
  let a,
    b,
    c,
    d,
    e,
    f = null;
  for (let i = 0; i < arr.length; i++) {
    if (!(arr.includes("#") || arr.includes("*"))) {
      if (arr.indexOf("S")) {
        a = arr[arr.indexOf("S") - 1] ** 1;
      }
      if (arr.indexOf("D")) {
        b = arr[arr.indexOf("D") - 1] ** 2;
      }
      if (arr.indexOf("T")) {
        c = arr[arr.indexOf("T") - 1] ** 3;
      }
      return a + b + c;
    }
    4, 2, 5, 6;
    if (n[1] === "S") {
      a = n[0] ** 1;
    } else if (n[1] === "D") {
      a = n[0] ** 2;
    } else if (n[1] === "T") {
      a = n[0] ** 3;
    }

    if (n[2] === "#") {
      c = -1;
    } else if (n[2] === "*") {
      a = a * 2;
    }

    if (n[3] === "S") {
      b = n[2] ** 1;
    } else if (n[3] === "D") {
      b = n[2] ** 2;
    } else if (n[3] === "T") {
      b = n[2] ** 3;
    }

    if (n[4] === "S") {
      b = n[3] ** 1;
    } else if (n[4] === "D") {
      b = n[3] ** 2;
    } else if (n[4] === "T") {
      b = n[3] ** 3;
    }

    if (n[4] === "#") {
      d = -1;
    } else if (n[4] === "*") {
      b = b * 2;
      if (n[2] === "*") {
        a = a * 2;
      }
    }

    if (n[6] === "S") {
      c = n[5] ** 1;
    } else if (n[6] === "D") {
      c = n[5] ** 2;
    } else if (n[6] === "T") {
      c = n[5] ** 3;
    }

    if (n[6] === "#") {
      e = -1;
    } else if (n[6] === "*") {
      c = c * 2;
      if (n[4] === "*") {
        b = b * 2;
      }
    }

    if (n[7] === "S") {
      c = n[6] ** 1;
    } else if (n[7] === "D") {
      c = n[6] ** 2;
    } else if (n[7] === "T") {
      c = n[6] ** 3;
    }
  }
  console.log(a, b, c, d, e);
}

solution("1D2S#10S");
