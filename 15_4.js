// Viết chương trình khởi tạo nhập vào một mảng số nguyên và đảo ngược các phần tử trong mảng đó.

let n = parseInt(prompt("Số lượng phần tử trong mảng là:"));
let arr = [];
for (let i = 0; i < n; i++) {
    let num = parseInt(prompt("Nhập phần tử thứ " + (i + 1) + ":"));
    arr.push(num);
}

// Đảo ngược mảng
let reversedArr = arr.slice().reverse(); // slice() để không làm thay đổi mảng gốc

// Hiển thị kết quả
alert("Mảng ban đầu: " + arr.join(", "));
alert("Mảng sau khi đảo ngược: " + reversedArr.join(", "));