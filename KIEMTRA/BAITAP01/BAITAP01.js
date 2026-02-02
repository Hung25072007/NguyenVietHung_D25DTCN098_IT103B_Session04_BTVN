let n = +prompt("Nhập một số nguyên bất kì")
;
  if (n % 2 === 0) {
    alert(`Số ${n} là số chẵn`);
  } else {
    alert(`Số ${n} là số lẻ`);
  }

  if (n > 0) {
    alert(`Số ${n} là số dương`);
  } else if (n < 0) {
    alert(`Số ${n} là số âm`);
  } else {
    alert(`Số ${n} bằng 0`);
  }

  if (n > 0) {
    for (let i = 1; i <= n; i++) {
      alert(i);
    }
  } else {
    alert("Giá trị n không hợp lệ để tạo dãy số");
  }

