let students = [
  { id: 1, name: "Nguyễn Văn An", age: 19, gpa: 9.0, status: "active" },
  { id: 2, name: "Nguyễn Văn Bằng", age: 22, gpa: 5.0, status: "active" },
  { id: 3, name: "Nguyễn Văn Công", age: 39, gpa: 2.0, status: "inactive" },
  { id: 4, name: "Lê Thành Đạt", age: 29, gpa: 5.0, status: "inactive" },
];

let nextId = 5;

const createStudent = () => {
  let name = prompt("Mời nhập tên: ");
  if (!name || name.trim() === "") {
    alert("Tên không được để trống");
    return;
  }

  let age = Number(prompt("Mời nhập tuổi:"));
  if (age <= 0 || isNaN(age)) {
    alert("Tuổi không hợp lệ");
    return;
  }

  let gpa = Number(prompt("Mời nhập điểm:"));
  if (gpa < 0 || gpa > 10 || isNaN(gpa)) {
    alert("Điểm không hợp lệ");
    return;
  }

  let status = prompt("Mời nhập trạng thái (active/inactive): ");
  if (!status || (status !== "active" && status !== "inactive")) {
    alert("Trạng thái không hợp lệ");
    return;
  }

  let newStudent = {
    id: nextId++,
    name: name,
    age: age,
    gpa: gpa,
    status: status,
  };

  students.push(newStudent);
  console.table(students);
};

const ReadAllStudent = (students) => {
  let output = "Danh Sách:\n";
  students.forEach((student) => {
    output += `|ID: ${student.id} |Name: ${student.name} |AGE: ${student.age} |GPA: ${student.gpa} |Status: ${student.status} |\n`;
  });
  alert(output);
};

const filterScholarship = () => {
  let listScholarship = students.filter((student) => student.gpa > 8.0);

  let output = "Danh sách sinh viên đạt học bổng:\n";

  listScholarship.forEach((student) => {
    output += `|ID: ${student.id} |Name: ${student.name} |AGE: ${student.age} |GPA: ${student.gpa} |Status: ${student.status} |\n`;
  });

  alert(output);
};

const updateStudent = (findId) => {
  let studentUpdate = students.find((student) => student.id == findId);

  if (!studentUpdate) {
    alert("Không tìm thấy sinh viên");
    return;
  }

  let newName = prompt(`Mời nhập tên mới (${studentUpdate.name}):`);
  if (!newName || newName.trim() === "") {
    alert("Tên không hợp lệ!");
    return;
  }

  let newGpa = Number(prompt(`Mời nhập GPA mới (${studentUpdate.gpa}):`));
  if (newGpa < 0 || newGpa > 10 || isNaN(newGpa)) {
    alert("GPA không hợp lệ");
    return;
  }

  studentUpdate.name = newName;
  studentUpdate.gpa = newGpa;

  alert("Cập nhật thành công!");
};

const deleteStudent = () => {
  const id = Number(prompt("Nhập id cần xóa:"));
  const initialLength = students.length;

  students = students.filter((s) => s.id !== id);

  if (students.length === initialLength) {
    alert("Không tìm thấy sinh viên!");
  } else {
    alert("Xóa thành công!");
    console.table(students);
  }
};

const complianceVerification = () => {
  const hasUnder18 = students.some((student) => student.age < 18);
  const allActive = students.every((student) => student.status === "active");

  let output = "=== Compliance Verification ===\n";

  output += hasUnder18
    ? "Có ít nhất một sinh viên dưới 18 tuổi.\n"
    : "Không có sinh viên nào dưới 18 tuổi.\n";

  output += allActive
    ? "Toàn bộ sinh viên đều ACTIVE.\n"
    : "Không phải tất cả sinh viên đều ACTIVE.\n";

  alert(output);
};

const academicStatistics = () => {
  if (students.length === 0) {
    alert("Danh sách rỗng!");
    return;
  }

  const totalGpa = students.reduce((sum, student) => {
    return sum + student.gpa;
  }, 0);

  const averageGpa = totalGpa / students.length;

  alert(`GPA trung bình toàn danh sách: ${averageGpa.toFixed(2)}`);
};

const dataNormalizationNew = () => {
  const normalizedList = students.map((student) => {
    return {
      ...student,
      name: student.name.toUpperCase(),
    };
  });

  console.table(normalizedList);
  alert("Đã chuẩn hóa dữ liệu (xem console)");
};

let choice;

while (choice !== 9) {
  choice = Number(
    prompt(`
1. Create Student
2. Read All Students
3. Filter Scholarship Candidates
4. Update Student Profile
5. Delete Record
6. Compliance Verification
7. Academic Statistics
8. Data Normalization
9. Exit
`),
  );

  switch (choice) {
    case 1:
      createStudent();
      break;

    case 2:
      ReadAllStudent(students);
      break;

    case 3:
      filterScholarship();
      break;

    case 4:
      let findId = Number(prompt("Mời nhập Id cần tìm: "));
      updateStudent(findId);
      break;

    case 5:
      deleteStudent();
      break;

    case 6:
      complianceVerification();
      break;

    case 7:
      academicStatistics();
      break;

    case 8:
      dataNormalizationNew();
      break;

    case 9:
      alert("Đã thoát!");
      break;

    default:
      alert("Lựa chọn không hợp lệ");
      break;
  }
}
