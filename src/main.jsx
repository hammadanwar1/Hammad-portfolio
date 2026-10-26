import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import 'lenis/dist/lenis.css'
import './index.css'
import App from './App.jsx'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)
// Motion spec defaults: expo.out, 1.2s.
gsap.defaults({ ease: 'expo.out', duration: 1.2 })

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
