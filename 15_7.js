// Viết chương trình khởi tạo nhập vào một mảng số nguyên gồm 10 phần tử. 
// Chương trình sắp xếp mảng theo thứ tự giảm dần và hiển thị ra mảng đã được sắp xếp.

// Khởi tạo mảng số nguyên với 10 phần tử
let arr = [];
for (let i = 0; i < 10; i++) {
    let num = parseInt(prompt("Nhập số nguyên thứ " + (i + 1) + ":"));
    arr.push(num);
}

// Sắp xếp mảng theo thứ tự giảm dần
arr.sort(function (a, b) {
    return b - a;  // sắp xếp từ lớn đến bé
});

// Hiển thị mảng đã sắp xếp
alert("Mảng sau khi sắp xếp giảm dần: " + arr.join(", "));
