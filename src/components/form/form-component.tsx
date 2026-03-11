import * as React from 'react'
import { Box, Button, Container, TextField, Typography, Paper } from '@mui/material'
import { SaveForm } from '@/actions/catalogos/administracion-empresa-cafeteria-action'

export default function ProfileForm() {
    const [form, setForm] = React.useState({
        name: '',
        lastName: '',
        address: '',
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        })
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

    }

    return (
        <Container maxWidth="sm" sx={{ mt: 8 }}>
            <Paper elevation={3} sx={{ p: 4 }}>
                <Typography variant="h5" gutterBottom>
                    Profile Form
                </Typography>
                <Box component="form" onSubmit={(e) => SaveForm(new FormData(e.currentTarget))} noValidate autoComplete="off">
                    <TextField label="Name" name="name" variant="outlined" margin="normal" fullWidth value={form.name} onChange={handleChange} required />
                    <TextField label="Last Name" variant="outlined" margin="normal" fullWidth name="lastName" value={form.lastName} onChange={handleChange} required />
                    <TextField label="Address" variant="outlined" margin="normal" fullWidth name="address" value={form.address} onChange={handleChange} required multiline rows={3} />
                    <Button type="submit" variant="contained" color="primary" sx={{ mt: 3 }} fullWidth > Submit </Button>
                </Box>
            </Paper>
        </Container>
    )
}