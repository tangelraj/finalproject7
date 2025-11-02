import React, { useEffect, useState } from "react";
import { Modal, Button } from "react-bootstrap";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // ✅ Fetch user data from API
  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users", {
          signal: controller.signal,
        });

        if (!res.ok) throw new Error("Failed to fetch users");

        const data = await res.json();
        setUsers(data);
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
    return () => controller.abort();
  }, []);

  // ✅ Handle user click (open modal)
  const handleUserClick = (user) => {
    setSelectedUser(user);
    setShowModal(true);
  };

  // ✅ Close modal
  const handleClose = () => {
    setShowModal(false);
    setSelectedUser(null);
  };

  return (
    <div className="container my-4">
      <h2 className="mb-4 text-center">User List</h2>

      {/* Loading Spinner */}
      {loading && (
        <div className="d-flex justify-content-center my-4">
          <div className="spinner-border text-danger" role="status" />
        </div>
      )}

      {/* Error Message */}
      {error && <div className="text-center text-danger">{error}</div>}

      {/* User List */}
      {!loading && !error && (
        <>
          {users.length === 0 ? (
            <div className="text-center">No users found.</div>
          ) : (
            <ul className="list-group">
              {users.map((user) => (
                <li
                  key={user.id}
                  className="list-group-item d-flex justify-content-between align-items-center"
                  onClick={() => handleUserClick(user)}
                  style={{ cursor: "pointer" }}
                >
                  <div>
                    <strong>{user.name}</strong>
                    <div className="text-muted small">{user.email}</div>
                  </div>
                  <span className="badge bg-primary rounded-pill">
                    @{user.username}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      {/* ✅ Modal for showing user details */}
      <Modal show={showModal} onHide={handleClose} centered>
        {selectedUser && (
          <>
            <Modal.Header closeButton className="bg-danger text-white">
              <Modal.Title>{selectedUser.name}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <p><strong>Username:</strong> {selectedUser.username}</p>
              <p><strong>Email:</strong> {selectedUser.email}</p>
              <p><strong>Phone:</strong> {selectedUser.phone}</p>
              <p><strong>Website:</strong> {selectedUser.website}</p>
              <p><strong>Company:</strong> {selectedUser.company?.name}</p>
              <p><strong>Address:</strong><br />
                {selectedUser.address?.suite}, {selectedUser.address?.street},<br />
                {selectedUser.address?.city} - {selectedUser.address?.zipcode}
              </p>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={handleClose}>
                Close
              </Button>
            </Modal.Footer>
          </>
        )}
      </Modal>
    </div>
  );
}
