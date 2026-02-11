import { useEffect, useState } from "react";
import { TextField, Button, Box } from "@mui/material";
import { userFormConfig } from "../config/userFormConfig";
import { userValidationSchema } from "../utils/validationSchema";

const initialState = userFormConfig.reduce((acc, field) => {
  acc[field.name] = "";
  return acc;
}, {});

const UserForm = ({ onSubmit, selectedUser }) => {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (selectedUser) setFormData(selectedUser);
  }, [selectedUser]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await userValidationSchema.validate(formData, { abortEarly: false });
      setErrors({});
      onSubmit(formData);
      setFormData(initialState);
    } catch (err) {
      const formErrors = {};
      err.inner.forEach((e) => {
        formErrors[e.path] = e.message;
      });
      setErrors(formErrors);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mb: 3 }}>
      {userFormConfig.map((field) => (
        <TextField
          key={field.name}
          label={field.label}
          name={field.name}
          type={field.type}
          value={formData[field.name]}
          onChange={handleChange}
          error={!!errors[field.name]}
          helperText={errors[field.name]}
          fullWidth
          margin="normal"
        />
      ))}

      <Button variant="contained" type="submit">
        {selectedUser ? "Update User" : "Create User"}
      </Button>
    </Box>
  );
};

export default UserForm;
