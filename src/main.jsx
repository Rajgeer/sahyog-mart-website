import React from 'react'
import ReactDOM from 'react-dom/client'
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'
import App from './App.jsx'
import './styles.css'

const theme = createTheme({
  palette: { primary: { main: '#147343', dark: '#0d4d2d' }, secondary: { main: '#f59e0b' }, background: { default: '#fbfcf8', paper: '#ffffff' } },
  typography: { fontFamily: 'Hind, Manrope, sans-serif', button: { textTransform: 'none', fontWeight: 700 } },
  shape: { borderRadius: 16 },
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><ThemeProvider theme={theme}><CssBaseline /><App /></ThemeProvider></React.StrictMode>,
)
