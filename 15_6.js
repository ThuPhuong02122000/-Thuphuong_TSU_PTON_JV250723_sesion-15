// Viết chương trình khởi tạo nhập vào một mảng số nguyên gồm 10 phần tử. 
// Nhập phần tử số nguyên và tìm xem số đó có nằm trong mảng số nguyên không? 
// Nếu có thuộc mảng số nguyên thì in ra "Number X is in the array" còn lại in ra "Number X is not in the array".

// Khởi tạo mảng số nguyên với 10 phần tử
let arr = [];
for (let i = 0; i < 10; i++) {
    let num = parseInt(prompt("Nhập số nguyên thứ " + (i + 1) + ":"));
    arr.push(num);
}

// Nhập số cần kiểm tra
let x = parseInt(prompt("Nhập số nguyên cần kiểm tra:"));

// Kiểm tra số đó có trong mảng hay không
if (arr.includes(x)) {
    alert("Number " + x + " is in the array");
} else {
    alert("Number " + x + " is not in the array");
}
