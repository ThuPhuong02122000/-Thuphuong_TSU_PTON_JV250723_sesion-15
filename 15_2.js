// Viết chương trình khởi tạo nhập vào một mảng số nguyên gồm 10 phần tử khác nhau. 
// Chương trình hiển thị ra được phần tử có giá trị lớn nhất trong mảng và vị trí của phần tử đó.

// Khởi tạo mảng rỗng
let arr = [];

// Nhập 10 phần tử khác nhau
for (let i = 0; i < 10; i++) {
    let num;
    do {
        num = parseInt(prompt("Nhập số nguyên khác nhau thứ " + (i + 1) + ":"));
    } while (arr.includes(num)); // kiểm tra xem số đã tồn tại chưa
    arr.push(num);
}

// Giả sử phần tử đầu tiên là lớn nhất
let max = arr[0];
let index = 0;

// Duyệt mảng để tìm phần tử lớn nhất và vị trí
for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
        max = arr[i];
        index = i;
    }
}

// Hiển thị kết quả
alert("Giá trị lớn nhất là: " + max + " tại vị trí (index) " + index);