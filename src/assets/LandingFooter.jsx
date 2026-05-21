import React, { memo } from 'react'
import { useTheme } from '../Context/Theme'

interface FooterLink {
    id ? : number
    label: string
    url: string
}

const quickLinks: FooterLink[] = [
    { id: 1, label: 'Terms & Conditions', url: '/' },
    { id: 2, label: 'Privacy Policy', url: '/' },
    { id: 3, label: 'FAQ', url: '/' },
    { id: 4, label: 'Contact', url: '/' },
]

const socialLinks: FooterLink[] = [
    { label: 'Instagram', url: '/' },
    { label: 'Twitter / X', url: '/' },
    { label: 'YouTube', url: '/' },
    { label: 'Spotify', url: '/' },
]

const footerTheme = {
    dark: {
        wrapper: 'bg-gray-950 text-white border-gray-800',
        title: 'text-gray-400',
        text: 'text-gray-400',
        muted: 'text-gray-500',
        link: 'text-gray-300 hover:text-white',
        border: 'border-gray-800',
        bottomText: 'text-gray-600',
    },

    light: {
        wrapper: 'bg-gray-50 text-gray-900 border-gray-200',
        title: 'text-gray-500',
        text: 'text-gray-500',
        muted: 'text-gray-400',
        link: 'text-gray-600 hover:text-gray-900',
        border: 'border-gray-200',
        bottomText: 'text-gray-400',
    },
}

function FooterSection({
    title,
    items,
    dark,
}: {
    title: string
    items: FooterLink[]
    dark: boolean
}) {
    const currentTheme = dark ?
        footerTheme.dark :
        footerTheme.light

    return ( <
        div >
        <
        h3 className = { `
                    text-2xl
                    font-semibold
                    uppercase
                    tracking-widest
                    inline-block
                    border-b-2
                    border-blue-500
                    mb-5
                    ${currentTheme.title}
                ` } >
        { title } <
        /h3>

        <
        ul className = "space-y-3" > {
            items.map((item) => ( <
                li key = { item.label } >
                <
                a href = { item.url }
                className = { `
                                text-lg
                                md:text-xl
                                transition-all
                                duration-300
                                hover:translate-x-1
                                inline-block
                                ${currentTheme.link}
                            ` } >
                { item.label } <
                /a> <
                /li>
            ))
        } <
        /ul> <
        /div>
    )
}

function LandingFooter() {
    const { theme } = useTheme()

    const dark = theme === 'dark'

    const currentTheme = dark ?
        footerTheme.dark :
        footerTheme.light

    return ( <
        footer className = { `
                border-t
                overflow-hidden
                ${currentTheme.wrapper}
            ` } >
        { /* Main Footer */ } <
        div className = "
        max - w - 7 xl mx - auto px - 6 lg: px - 10 py - 14 grid grid - cols - 1 sm: grid - cols - 2 lg: grid - cols - 4 gap - 12 " >
        { /* Brand Section */ } <
        div className = "lg:col-span-2" >
        <
        div className = "flex items-center gap-3 mb-5" >
        <
        img src = "/music.png"
        alt = "MusicMenia"
        className = "
        h - 11 w - 11 object - contain rounded - full " /
        >

        <
        h2 className = "
        text - 3 xl font - bold tracking - tight " >
        MusicMenia <
        /h2> <
        /div>

        <
        p className = { `
                            text-lg
                            md:text-xl
                            leading-relaxed
                            max-w-md
                            ${currentTheme.text}
                        ` } >
        We are a passionate team of music enthusiasts dedicated to building the ultimate music - sharing experience— discover, upload, and share short clips from artists around you. <
        /p>

        <
        p className = { `
                            mt-5
                            text-base
                            md:text-lg
                            flex
                            items-center
                            gap-2
                            ${currentTheme.muted}
                        ` } >
        📍123 Music Street, Tune City, Maharashtra, India <
        /p> <
        /div>

        { /* Quick Links */ } <
        FooterSection title = "Quick Links"
        items = { quickLinks }
        dark = { dark }
        />

        { /* Social Links */ } <
        FooterSection title = "Follow Us"
        items = { socialLinks }
        dark = { dark }
        /> <
        /div>

        { /* Bottom Footer */ } <
        div className = { `
                    border-t
                    ${currentTheme.border}
                ` } >
        <
        div className = "
        max - w - 7 xl mx - auto px - 6 lg: px - 10 py - 5 flex flex - col md: flex - row items - center justify - between gap - 4 " >
        <
        p className = { `
                            text-sm
                            sm:text-base
                            md:text-lg
                            ${currentTheme.bottomText}
                        ` } >
        ©{ new Date().getFullYear() }
        MusicMenia.All rights reserved. <
        /p>

        <
        p className = { `
                            text-sm
                            sm:text-base
                            md:text-lg
                            tracking-[0.25em]
                            text-center
                            ${currentTheme.bottomText}
                        ` } >
        🎵DISCOVER· CREATE· SHARE <
        /p> <
        /div> <
        /div> <
        /footer>
    )
}

export default memo(LandingFooter)