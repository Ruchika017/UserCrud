import { useEffect, useState } from "react";
import UserForm from "../components/UserForm";
import UserList from '../components/UserList';
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "../api/userApi";

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  const fetchUsers = async () => {
    const res = await getUsers();
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleCreateOrUpdate = async (data) => {
    if (selectedUser) {
      await updateUser(selectedUser.id, data);
      setSelectedUser(null);
    } else {
      await createUser(data);
    }
    fetchUsers();
  };

  const handleDelete = async (id) => {
    await deleteUser(id);
    fetchUsers();
  };

  return (
    <>
      <UserForm
        onSubmit={handleCreateOrUpdate}
        selectedUser={selectedUser}
      />
      <UserList
        users={users}
        onEdit={setSelectedUser}
        onDelete={handleDelete}
      />
    </>
  );
};

export default UsersPage;
