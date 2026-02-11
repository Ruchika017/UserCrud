import { Button } from "@mui/material";

const UserList = ({ users, onEdit, onDelete }) => {
  return (
    <>
      {users.map((user) => (
        <div key={user.id} style={{ marginBottom: 10 }}>
          <strong>
            {user.firstName} {user.lastName}
          </strong>{" "}
          – {user.email}
          <div>
            <Button size="small" onClick={() => onEdit(user)}>
              Edit
            </Button>
            <Button size="small" color="error" onClick={() => onDelete(user.id)}>
              Delete
            </Button>
          </div>
        </div>
      ))}
    </>
  );
};

export default UserList;
