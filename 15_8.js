// Viết chương trình khởi tạo nhập vào 2 mảng số nguyên gồm 10 phần tử, gọi là mảng a và b. 
// Mảng c là một mảng được khai báo gồm 20 phần tử số nguyên. 
// Chương trình sẽ lưu các phần tử được nối từ hai mảng b và a vào mảng c. Hiển thị mảng c.

// Khởi tạo mảng a
let a = [];
for (let i = 0; i < 10; i++) {
    let num = parseInt(prompt("Nhập phần tử thứ " + (i + 1) + " của mảng a:"));
    a.push(num);
}

// Khởi tạo mảng b
let b = [];
for (let i = 0; i < 10; i++) {
    let num = parseInt(prompt("Nhập phần tử thứ " + (i + 1) + " của mảng b:"));
    b.push(num);
}

// Khởi tạo mảng c bằng cách nối a và b
let c = a.concat(b);

// Hiển thị mảng c
alert("Mảng c sau khi nối a và b là: " + c.join(", "));
