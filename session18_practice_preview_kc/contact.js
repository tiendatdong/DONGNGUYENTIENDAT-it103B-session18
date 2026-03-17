const form = document.getElementById("contact-form");
const nameInput = document.getElementById("contact-name");
const phoneInput = document.getElementById("contact-phone");
const emailInput = document.getElementById("contact-email");
const tbody = document.getElementById("contact-tbody");

let contacts = [
  {
    name: "Nguyễn Văn An",
    phone: "0901234567",
    email: "nguyenvanan@email.com",
  },
  {
    name: "Trần Thị Bình",
    phone: "0912345678",
    email: "tranthibinh@email.com",
  },
  { name: "Lê Văn Cường", phone: "0923456789", email: "levancuong@email.com" },
  {
    name: "Phạm Thị Dung",
    phone: "0934567890",
    email: "phamthidung@email.com",
  },
  { name: "Hoàng Văn Em", phone: "0945678901", email: "hoangvanem@email.com" },
];

const phoneRegex = /^(0|\+84)[0-9]{9,10}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function renderContacts() {
  tbody.innerHTML = "";

  if (contacts.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5" class="empty-state">Không có dữ liệu</td>
      </tr>
    `;
    return;
  }

  contacts.forEach((contact, index) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${contact.name}</td>
      <td>${contact.phone}</td>
      <td>${contact.email}</td>
      <td>
        <div class="action-buttons">
          <button class="btn-edit" onclick="editContact(${index})">Sửa</button>
          <button class="btn-delete" onclick="deleteContact(${index})">Xóa</button>
        </div>
      </td>
    `;

    tbody.appendChild(tr);
  });
}
function validate(name, phone, email, isEdit = false, index = -1) {
  if (!name) {
    alert("Họ tên không được để trống!");
    return false;
  }

  if (name.length < 2) {
    alert("Họ tên phải có ít nhất 2 ký tự!");
    return false;
  }

  for (let char of name) {
    if (!char.match(/[a-zA-ZÀ-ỹ\s]/)) {
      alert("Họ tên không hợp lệ!");
      return false;
    }
  }

  if (!phone) {
    alert("Số điện thoại không được để trống!");
    return false;
  }

  if (!phoneRegex.test(phone)) {
    alert("Số điện thoại không hợp lệ! (0xxxxxxxxx hoặc +84xxxxxxxxx)");
    return false;
  }

  if (!email) {
    alert("Email không được để trống!");
    return false;
  }

  if (!emailRegex.test(email)) {
    alert("Email không hợp lệ!");
    return false;
  }

  const isDuplicate = contacts.some((c, i) => {
    if (isEdit && i === index) return false;
    return c.email === email;
  });

  if (isDuplicate) {
    alert("Email đã tồn tại trong danh bạ!");
    return false;
  }

  return true;
}
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  const email = emailInput.value.trim();

  if (!validate(name, phone, email)) return;

  contacts.push({ name, phone, email });

  renderContacts();
  form.reset();

  alert("Thêm liên hệ thành công!");
});

function deleteContact(index) {
  if (confirm("Bạn có chắc muốn xóa?")) {
    contacts.splice(index, 1);
    renderContacts();
  }
}
function editContact(index) {
  const contact = contacts[index];

  const newName = prompt("Nhập họ tên:", contact.name);
  if (newName === null) return;

  const newPhone = prompt("Nhập số điện thoại:", contact.phone);
  if (newPhone === null) return;

  const newEmail = prompt("Nhập email:", contact.email);
  if (newEmail === null) return;

  if (!validate(newName.trim(), newPhone.trim(), newEmail.trim(), true, index))
    return;

  contacts[index] = {
    name: newName.trim(),
    phone: newPhone.trim(),
    email: newEmail.trim(),
  };

  renderContacts();
  alert("Cập nhật thành công!");
}
renderContacts();
