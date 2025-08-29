//  Viết chương trình khởi tạo nhập vào một mảng số nguyên gồm 10 phần tử. 
// Chương trình thực hiện tính và hiển thị xem có bao nhiêu số nguyên lớn hơn hoặc bằng 10.

// Khởi tạo mảng rỗng
let arr = [];

// Nhập 10 phần tử
for (let i = 0; i < 10; i++) {
    let num = parseInt(prompt("Nhập số nguyên thứ " + (i + 1) + ":"));
    arr.push(num);
}

// push() dùng để thêm phần tử num vào cuối mảng arr.\
// Sau 10 vòng lặp, arr sẽ có 10 số nguyên mà người dùng nhập vào.


// Đếm số >= 10
let count = 0;
for (let i = 0; i < arr.length; i++) {
    if (arr[i] >= 10) {
        count++;
    }
}

// Hiển thị kết quả
alert("Có " + count + " số nguyên >=10 trong mảng.");