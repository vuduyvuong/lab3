const API_URL = "http://localhost:8080/api/students";
let editingId = null;

// LOAD ALL
function loadStudents() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            let table = document.getElementById("studentTable");
            table.innerHTML = "";

            data.forEach(s => {
                table.innerHTML += `
                    <tr>
                        <td>${s.id}</td>
                        <td>${s.name}</td>
                        <td>${s.age}</td>
                        <td>${s.email}</td>
                        <td>
                            <button onclick="editStudent(${s.id})">Sửa</button>
                            <button onclick="deleteStudent(${s.id})">Xóa</button>
                        </td>
                    </tr>
                `;
            });
        });
}

// ADD / UPDATE
function addStudent() {
    let student = {
        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        email: document.getElementById("email").value
    };

    // 👉 NẾU ĐANG SỬA
    if (editingId !== null) {
        fetch(`${API_URL}/update/${editingId}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(student)
        }).then(() => {
            alert("Cập nhật thành công");
            editingId = null;
            clearForm();
            loadStudents();
        });
    }
    // 👉 THÊM MỚI
    else {
        fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(student)
        }).then(() => {
            alert("Thêm thành công");
            clearForm();
            loadStudents();
        });
    }
}

// EDIT (đổ dữ liệu từ DB lên form)
function editStudent(id) {
    fetch(`${API_URL}/${id}`)
        .then(res => res.json())
        .then(student => {
            document.getElementById("name").value = student.name;
            document.getElementById("age").value = student.age;
            document.getElementById("email").value = student.email;

            editingId = id;
        });
}

// DELETE
function deleteStudent(id) {
    if (!confirm("Xóa sinh viên này?")) return;

    fetch(`${API_URL}/${id}`, { method: "DELETE" })
        .then(() => {
            alert("Đã xóa");
            loadStudents();
        });
}

// SEARCH
function searchStudent() {
    let name = document.getElementById("searchName").value;

    fetch(`${API_URL}/search?name=${name}`)
        .then(res => res.json())
        .then(data => {
            let table = document.getElementById("studentTable");
            table.innerHTML = "";

            data.forEach(s => {
                table.innerHTML += `
                    <tr>
                        <td>${s.id}</td>
                        <td>${s.name}</td>
                        <td>${s.age}</td>
                        <td>${s.email}</td>
                        <td>
                            <button onclick="editStudent(${s.id})">Sửa</button>
                            <button onclick="deleteStudent(${s.id})">Xóa</button>
                        </td>
                    </tr>
                `;
            });
        });
}

function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("email").value = "";
}

// LOAD KHI MỞ TRANG
loadStudents();
