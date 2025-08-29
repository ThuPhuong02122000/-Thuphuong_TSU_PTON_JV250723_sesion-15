// Viết chương trình đếm số nguyên âm trong một chuỗi.

// Nhập chuỗi số từ bàn phím (cách nhau bằng dấu cách)
let input = prompt("Nhập vào một chuỗi số (cách nhau bởi dấu cách):");

// Tách chuỗi thành mảng các số
let arr = input.split(" ").map(Number);

let count = 0;

// Duyệt mảng và đếm số âm
for (let i = 0; i < arr.length; i++) {
    if (arr[i] < 0) {
        count++;
    }
}

// Hiển thị kết quả
alert("Có " + count + " số nguyên âm trong chuỗi.");
