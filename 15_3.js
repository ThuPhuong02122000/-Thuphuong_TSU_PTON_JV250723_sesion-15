//  Viết chương trình khởi tạo nhập vào một mảng số nguyên. 
//  Hiển hiện giá trị lớn nhất trong mảng đó và giá trị trung bình của các phần tử trong mảng.
let n = parseInt(prompt("Số lượng phần tử trong mảng là:"));
let arr = [];
for (let i = 0; i < n; i++) {
    let num = parseInt(prompt("Nhập phần tử thứ " + (i + 1) + ":"));
    arr.push(num);
}
// Tìm giá trị lớn nhất
let max = arr[0];
let sum = arr[0];
for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
        max = arr[i];
    }
    sum += arr[i];
}

// Tính trung bình
let avg = sum / arr.length;

// Hiển thị kết quả
alert("Giá trị lớn nhất: " + max + "\nGiá trị trung bình: " + avg);