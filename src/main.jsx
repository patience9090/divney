import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './fonts.css'
import './brand-tokens.css'
import './corporate.css'
import './corporate-hero.css'
import './experience.css'
import './brand-theme.css'

const root = document.getElementById('root')
const app = <BrowserRouter><App /></BrowserRouter>
// Reuse pre-rendered content in production; Vite's empty development root renders normally.
if (root.hasChildNodes() && root.dataset.renderedPath === window.location.pathname) hydrateRoot(root, app)
else createRoot(root).render(app)
