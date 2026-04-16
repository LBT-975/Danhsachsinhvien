class Student {
  constructor(fullName, studentId) {
    this.fullName = fullName;
    this.studentId = studentId;
    this.coursePeriod = this.getCourse();
    this.faculty = "Công nghệ thông tin"; // bạn có thể sửa nếu cần
    this.email = this.generateEmail();
  }

  removeVietnameseTones(str) {
    return str.normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D");
  }

  // lấy khóa từ MSSV (2 số đầu)
  getCourse() {
    return this.studentId.substring(0, 2);
  }

  generateEmail() {
    let name = this.removeVietnameseTones(this.fullName).toLowerCase().trim();
    let parts = name.split(" ");

    let firstName = parts.pop(); // tên
    let initials = parts.map(p => p[0]).join(""); // chữ cái đầu

    return `${firstName}${initials}.${this.studentId.toLowerCase()}@hvnh.edu.vn`;
  }
}

// đọc file
document.getElementById("fileInput").addEventListener("change", function (e) {
  const file = e.target.files[0];
  const reader = new FileReader();

  reader.onload = function (e) {
    const data = new Uint8Array(e.target.result);
    const workbook = XLSX.read(data, { type: "array" });

    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const jsonData = XLSX.utils.sheet_to_json(sheet);

    renderTable(jsonData);
  };

  reader.readAsArrayBuffer(file);
});

function renderTable(data) {
  const tbody = document.querySelector("#studentTable tbody");
  tbody.innerHTML = "";

  data.forEach(row => {
    let student = new Student(
      row["Họ tên"],
      row["Mã SV"]
    );

    let tr = `
      <tr>
        <td>${student.fullName}</td>
        <td>${student.studentId}</td>
        <td>Khóa ${student.coursePeriod}</td>
        <td>Khoa ${student.faculty}</td>
        <td>${student.email}</td>
      </tr>
    `;

    tbody.innerHTML += tr;
  });
}