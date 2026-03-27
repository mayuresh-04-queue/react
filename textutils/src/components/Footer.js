import React from 'react'

export default function Footer(props) {
    return (
        <footer className={`text-center py-3 mt-auto bg-${props.mode} text-${props.mode==='light'?'dark':'light'}`}>
            <p className="mb-0">Website made by <strong>Mayuresh Ugale</strong></p>
        </footer>
    )
}