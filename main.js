//1.Создать произвольную кнопку.Создать массив произвольный больше 10 элементов и при нажатии на кнопку возвращать 5 элемент этого массива с выводом на странице
let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
let btn = document.getElementById("button");
let r = document.getElementById("res");

btn.onclick = function () {
  r.innerHTML = arr[4];
};
//2.Создать еще одну кнопку и массив из которого нужно вывести все четные числа (для перебора используйте массив)
let btn2 = document.getElementById("check");
let r2 = document.getElementById("res2");
btn2.onclick = function () {
  let Numbers = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      Numbers.push(arr[i]);
    }
  }
  r2.innerHTML = Numbers.join(", ");
};
//3.Аналогично 2 задаче только уже наоборот вывести все нечетные числа
let btn3 = document.getElementById("check2");
let r3 = document.getElementById("res3");
btn3.onclick = function () {
  let Numbers2 = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 !== 0) {
      Numbers2.push(arr[i]);
    }
  }
  r3.innerHTML = Numbers2.join(", ");
};
//4. Создать двумерный массив, создать кнопку, чтобы по клику вывести все элементы вложенного массива в обратном порядке
let btn4 = document.getElementById("check3");
let r4 = document.getElementById("res4");
let arr2 = [
  [1, 2, 3, 4, 5],
  ["a", "b", "c", "d", "e"],
  [10, 20, 30, 40, 50],
];
btn4.onclick = function () {
  let rArr = arr2[0].reverse();
  r4.innerHTML = rArr.join(", ");
};
