console.log("Hello world!");
console.log("Xin chào!");

// // Khai bao bien
// var name = "University";
// var address = "99 Nguyễn Chí Thanh";
// var numberStudents = 1800;

// Toan tu
// var c = 20;
// var d = 30;
// d += c;
// console.log(d);

// var a = 10;
// var b = 20;
// if (a <= b) {
//   console.log("a nhỏ hơn hoặc bằng b");
// } else {
//   console.log("a lớn hơn b");
// }

// var a = 10;
// var b = 20;

// if (a != b) {
//   console.log("a khac b");
// } else {
//   console.log("a giong b");
// }

// var e = true;
// var f = false;

// console.log(!e);
// console.log(!f);

//Funtion
function tich(a, b) {
  console.log(a * b);
}
tich(10, 20);

// object
var infoUser = {
  name: "Mai Huy Minh",
  age: 21,
  email: "minh119962@gmail.com",
  phone: "0375124875",
  tich: function (a, b) {
    alert(a * b);
  },
};
console.log(infoUser.age);
infoUser.tich(10, 30);

//array

var listUser = ["Truong Quoc Anh", "Nguyen Vu Phong", "Mai Huy Minh"];

console.log(listUser);
listUser.tich = function (a, b) {
  alert(a * b);
};

listUser.tich(20, 30);
// console.log(listUser)
console.log(listUser[2]);
