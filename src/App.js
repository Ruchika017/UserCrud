import { Container, Typography } from "@mui/material";
import UsersPage from "./pages/UsersPage";

function App() {
  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h4" color='darkslategray' component="h1" gutterBottom align="center">
        User Management
      </Typography>

      <UsersPage />
    </Container>
  );
}

export default App;
