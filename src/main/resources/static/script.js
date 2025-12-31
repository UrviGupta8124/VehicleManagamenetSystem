const API_URL = "http://localhost:8081/api/items";

// Load data when page loads
window.onload = fetchData;

// ================= FETCH ALL =================
function fetchData() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            const table = document.getElementById("itemTable");
            table.innerHTML = "";

            data.forEach(item => {
                table.innerHTML += `
                    <tr>
                        <td>${item.id}</td>
                        <td>${item.field1}</td>
                        <td>${item.field2}</td>
                        <td>${item.field3}</td>
                        <td>
                            <button class="edit"
                                onclick="openEditModal(${item.id}, '${item.field1}', '${item.field2}', '${item.field3}')">
                                Edit
                            </button>
                            <button class="delete"
                                onclick="remove(${item.id})">
                                Delete
                            </button>
                        </td>
                    </tr>
                `;
            });
        });
}

// ================= ADD =================
function add() {
    const field1 = document.getElementById("field1").value;
    const field2 = document.getElementById("field2").value;
    const field3 = document.getElementById("field3").value;

    fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ field1, field2, field3 })
    })
    .then(() => {
        clearAddForm();
        fetchData();
    });
}

// ================= DELETE =================
function remove(id) {
    fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    }).then(() => fetchData());
}

// ================= OPEN EDIT MODAL =================
function openEditModal(id, f1, f2, f3) {
    document.getElementById("editModal").style.display = "flex";

    document.getElementById("editItemId").value = id;
    document.getElementById("editField1").value = f1;
    document.getElementById("editField2").value = f2;
    document.getElementById("editField3").value = f3;

    document.body.style.overflow = "hidden";
}

// ================= UPDATE =================
function update() {
    const id = document.getElementById("editItemId").value;
    const field1 = document.getElementById("editField1").value;
    const field2 = document.getElementById("editField2").value;
    const field3 = document.getElementById("editField3").value;

    fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ field1, field2, field3 })
    })
    .then(() => {
        closeModal();
        fetchData();
    });
}

// ================= CLOSE MODAL =================
function closeModal() {
    document.getElementById("editModal").style.display = "none";
    document.body.style.overflow = "auto";
}

// ================= CLEAR ADD FORM =================
function clearAddForm() {
    document.getElementById("field1").value = "";
    document.getElementById("field2").value = "";
    document.getElementById("field3").value = "";
}
