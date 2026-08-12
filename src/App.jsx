// Nome: Alexandre Pereira de Saza
// Atividade de Frameworks para Web Front-End

import { Container, Typography, Box, Button } from '@mui/material'

function App() {
  return (
    <Container>
      <Box sx={{ textAlign: 'center', marginTop: 5 }}>
        
        <Typography variant="h3">
          Atividade React.js
        </Typography>

        <h2>Alexandre Pereira de Saza</h2>

        <Typography sx={{ marginTop: 2 }}>
          Projeto desenvolvido utilizando React.js, Vite e Material UI.
        </Typography>

        <Button
          variant="contained"
          sx={{ marginTop: 3 }}
        >
          Material UI funcionando
        </Button>

      </Box>
    </Container>
  )
}

export default App