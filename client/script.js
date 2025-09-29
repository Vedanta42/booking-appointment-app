document.addEventListener('DOMContentLoaded', () => {
    fetchUsers();

    document.getElementById('appointmentForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const email = document.getElementById('email').value;

        try {
            const response = await axios.post('http://localhost:3000/users/add-user', {
                name,
                phone,
                email
            });
            if (response.status === 201) {
                document.getElementById('appointmentForm').reset();
                fetchUsers();
            } else {
                alert('Failed to add user');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Error adding user');
        }
    });
});

async function fetchUsers() {
    try {
        const response = await axios.get('http://localhost:3000/users');
        const users = response.data;
        const tableBody = document.getElementById('userTableBody');
        tableBody.innerHTML = '';
        users.forEach(user => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.phone}</td>
                <td>${user.email}</td>
                <td><button class="delete-btn" onclick="deleteUser(${user.id})">Delete</button></td>
            `;
            tableBody.appendChild(row);
        });
    } catch (error) {
        console.error('Error fetching users:', error);
    }
}

async function deleteUser(id) {
    try {
        const response = await axios.delete(`http://localhost:3000/users/delete-user/${id}`);
        if (response.status === 200) {
            fetchUsers();
        } else {
            alert('Failed to delete user');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error deleting user');
    }
}