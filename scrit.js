// const age =20;
// age = 21;

let name ="Ali"
console.log(name)

// 2-masala
function ageCategory(age) {
    if (age >= 0 && age <= 12) {
        return "Bola";
    } else if (age >= 13 && age <= 17) {
        return "O'smir";
    } else if (age >= 18 && age <= 59) {
        return "Kattalar";
    } else if (age >= 60) {
        return "Keksa";
    } else {
        return "Noto'g'ri yosh";
    }
}

const age = 60;
console.log(ageCategory(age));
// 3-masala 
function getDay(day) {
  switch (day) {
    case 1:
      return "Dushanba";
    case 2:
      return "Seshanba";
    case 3:
      return "Chorshanba";
    case 4:
      return "Payshanba";
    case 5:
      return "Juma";
    case 6:
      return "Shanba";
    case 7:
      return "Yakshanba";
    default:
      return "Noto'g'ri kun raqami";
  }
}

console.log(getDay(3));

// 4-masala
for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0) {
    console.log(i);
  }
}

// 5-masala
let i = 1;

while (i <= 50) {
  if (i > 40) {
    break;
  }

  if (i % 7 === 0) {
    i++;
    continue;
  }

  console.log(i);
  i++;
}
