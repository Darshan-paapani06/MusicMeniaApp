import React, { memo } from 'react'
import {
    Play,
    Pause,
    Music2,
    Volume2,
} from 'lucide-react'

/* =========================================================
   Utility Helpers
========================================================= */

const formatTime = (seconds: number) => {
    if (!seconds || isNaN(seconds)) return '0:00'

    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
        .toString()
        .padStart(2, '0')

    return `${mins}:${secs}`
}

/* =========================================================
   Theme Classes
========================================================= */

const themeClasses = {
    dark: {
        card: 'bg-gray-900 border-gray-700/40',
        text: 'text-white',
        sub: 'text-gray-400',
        muted: 'text-gray-500',
        seekBg: '#374151',
        empty: 'bg-gray-800',
        button: 'border-gray-700 hover:bg-gray-800 text-gray-300',
    },

    light: {
        card: 'bg-white border-gray-200',
        text: 'text-gray-900',
        sub: 'text-gray-500',
        muted: 'text-gray-400',
        seekBg: '#e5e7eb',
        empty: 'bg-gray-100',
        button: 'border-gray-300 hover:bg-gray-100 text-gray-700',
    },
}

/* =========================================================
   Equalizer Bars
========================================================= */

const EQ_HEIGHTS = {
    lg: [
        [8, 18],
        [12, 6],
        [18, 10],
        [10, 20],
    ],

    sm: [
        [5, 12],
        [8, 4],
        [12, 7],
        [7, 14],
    ],
}

const EqBars = memo(({ size = 'sm' }) => {
    const heights = EQ_HEIGHTS[size]
    const width = size === 'lg' ? 'w-1' : 'w-[3px]'

    return ( <
        div className = "flex items-end gap-[2px]" > {
            heights.map(([a], index) => ( <
                div key = { index }
                className = { `${width} bg-emerald-400 rounded-full` }
                style = {
                    {
                        height: `${a}px`,
                        animation: `mBar${index + 1} .7s ease-in-out infinite`,
                        animationDelay: `${index * 0.12}s`,
                    }
                }
                />
            ))
        } <
        /div>
    )
})

/* =========================================================
   Progress Bar
========================================================= */

function ProgressBar({
    dark,
    progress,
    onSeek,
    isPlaying,
}) {
    const theme = dark ?
        themeClasses.dark :
        themeClasses.light

    return ( <
        div className = "
        relative h - 1 rounded - full overflow - hidden cursor - pointer "
        style = {
            {
                background: theme.seekBg,
            }
        } >
        <
        div className = "
        h - full bg - emerald - 500 transition - all duration - 100 "
        style = {
            {
                width: `${isPlaying ? progress : 0}%`,
            }
        }
        />

        <
        input type = "range"
        min = "0"
        max = "100"
        step = "0.5"
        value = { isPlaying ? Math.round(progress) : 0 }
        onChange = {
            (e) =>
            isPlaying &&
            onSeek(parseFloat(e.target.value))
        }
        className = "
        absolute inset - 0 w - full opacity - 0 cursor - pointer " /
        >
        <
        /div>
    )
}

/* =========================================================
   Volume Slider
========================================================= */

function VolumeSlider({
    dark,
    volume,
    onVolume,
}) {
    const theme = dark ?
        themeClasses.dark :
        themeClasses.light

    return ( <
        div className = "flex items-center gap-2" >
        <
        Volume2 size = { 13 }
        className = { theme.sub }
        />

        <
        div className = "
        flex - 1 relative h - 1 rounded - full overflow - hidden cursor - pointer "
        style = {
            {
                background: theme.seekBg,
            }
        } >
        <
        div className = "h-full bg-emerald-500/70"
        style = {
            {
                width: `${volume * 100}%`,
            }
        }
        />

        <
        input type = "range"
        min = "0"
        max = "1"
        step = "0.02"
        value = { volume }
        onChange = {
            (e) =>
            onVolume(
                parseFloat(e.target.value)
            )
        }
        className = "
        absolute inset - 0 w - full opacity - 0 cursor - pointer " /
        >
        <
        /div> <
        /div>
    )
}

/* =========================================================
   Music Card
========================================================= */

const DesktopMusicCard = memo(
    ({
        music,
        isPlaying,
        isActuallyPlaying,
        onPlay,
        dark,
        progress,
        currentTime,
        duration,
        onSeek,
        volume,
        onVolume,
    }) => {
        const theme = dark ?
            themeClasses.dark :
            themeClasses.light

        return ( <
            div className = { `
                    group
                    relative
                    rounded-2xl
                    border
                    overflow-hidden
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:shadow-2xl
                    ${theme.card}
                    ${
                        isPlaying
                            ? 'ring-2 ring-emerald-500/50 shadow-lg shadow-emerald-500/10'
                            : ''
                    }
                ` } >
            { /* Thumbnail */ } <
            div className = "
            relative aspect - square overflow - hidden bg - gray - 800 " >
            {
                music.thumbnail ? ( <
                    img src = { music.thumbnail }
                    alt = { music.title }
                    className = "
                    w - full h - full object - cover transition - transform duration - 500 group - hover: scale - 105 " /
                    >
                ) : ( <
                    div className = { `
                                w-full
                                h-full
                                flex
                                items-center
                                justify-center
                                ${theme.empty}
                            ` } >
                    <
                    Music2 size = { 36 }
                    className = "text-gray-500" /
                    >
                    <
                    /div>
                )
            }

            { /* Play Overlay */ } <
            div onClick = {
                () => onPlay(music) }
            className = { `
                            absolute
                            inset-0
                            flex
                            items-center
                            justify-center
                            cursor-pointer
                            transition-all
                            duration-300
                            ${
                                isPlaying
                                    ? 'bg-black/25'
                                    : 'bg-black/0 group-hover:bg-black/45'
                            }
                        ` } >
            <
            button className = { `
                                w-13
                                h-13
                                rounded-full
                                flex
                                items-center
                                justify-center
                                transition-all
                                duration-300
                                bg-emerald-500
                                hover:bg-emerald-400
                                hover:scale-110
                                shadow-xl
                                shadow-emerald-900/40
                                ${
                                    isPlaying
                                        ? 'opacity-100 scale-100'
                                        : 'opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100'
                                }
                            ` }
            style = {
                {
                    width: 52,
                    height: 52,
                }
            } >
            {
                isActuallyPlaying ? ( <
                    Pause size = { 20 }
                    className = "text-white fill-white" /
                    >
                ) : ( <
                    Play size = { 20 }
                    className = "text-white fill-white ml-0.5" /
                    >
                )
            } <
            /button> <
            /div>

            { /* Equalizer */ } {
                isPlaying && ( <
                    div className = "
                    absolute top - 3 right - 3 bg - black / 50 backdrop - blur - sm rounded - full px - 2 py - 1.5 flex items - end gap - [2 px] h - 7 " >
                    <
                    EqBars size = "sm" / >
                    <
                    /div>
                )
            } <
            /div>

            { /* Info */ } <
            div className = "px-4 pt-3 pb-1" >
            <
            h3 className = { `
                            font-bold
                            text-sm
                            truncate
                            ${theme.text}
                        ` } >
            { music.title } <
            /h3>

            <
            p className = { `
                            text-xs
                            truncate
                            mt-0.5
                            ${theme.sub}
                        ` } >
            {
                music.artist ? .username ||
                'Unknown Artist'
            } <
            /p> <
            /div>

            { /* Controls */ } <
            div className = "px-4 pb-4 pt-2 space-y-2" >
            <
            div className = "space-y-1" >
            <
            ProgressBar dark = { dark }
            progress = { progress }
            onSeek = { onSeek }
            isPlaying = { isPlaying }
            />

            <
            div className = { `
                                flex
                                justify-between
                                text-[10px]
                                tabular-nums
                                ${theme.sub}
                            ` } >
            <
            span > {
                isPlaying ?
                formatTime(
                    currentTime
                ) :
                    '0:00'
            } <
            /span>

            <
            span > {
                isPlaying ?
                formatTime(
                    duration
                ) :
                    '0:00'
            } <
            /span> <
            /div> <
            /div>

            <
            VolumeSlider dark = { dark }
            volume = { volume }
            onVolume = { onVolume }
            /> <
            /div> <
            /div>
        )
    }
)

/* =========================================================
   Skeleton Card
========================================================= */

function DesktopSkeletonCard({ dark }) {
    const theme = dark ?
        themeClasses.dark :
        themeClasses.light

    const skeleton = dark ?
        'bg-gray-800' :
        'bg-gray-200'

    return ( <
        div className = { `
                rounded-2xl
                border
                overflow-hidden
                animate-pulse
                ${theme.card}
            ` } >
        <
        div className = { `aspect-square ${skeleton}` }
        />

        <
        div className = "p-4 space-y-2" >
        <
        div className = { `
                        h-3.5
                        rounded-full
                        w-3/4
                        ${skeleton}
                    ` }
        />

        <
        div className = { `
                        h-2.5
                        rounded-full
                        w-1/2
                        ${skeleton}
                    ` }
        /> <
        /div> <
        /div>
    )
}

/* =========================================================
   Main Layout
========================================================= */

export default function DesktopMusicLayout(props) {
    const {
        dark,
        musicLoad,
        error,
        filtered,
        playingId,
        playingTrack,
        isPlaying,
        togglePlay,
        page,
        setPage,
        setSearch,
        pagination,
        search,
        fetchMusic,
        progress,
        currentTime,
        duration,
        handleSeek,
        handleVolume,
        volume,
    } = props

    const theme = dark ?
        themeClasses.dark :
        themeClasses.light

    return ( <
        div className = "
        hidden sm: block max - w - 7 xl mx - auto px - 4 py - 18 " >
        { /* Loading */ } {
            musicLoad && ( <
                div className = "
                grid grid - cols - 2 sm: grid - cols - 3 lg: grid - cols - 4 xl: grid - cols - 5 gap - 4 " >
                {
                    Array.from({
                        length: 10,
                    }).map((_, i) => ( <
                        DesktopSkeletonCard key = { i }
                        dark = { dark }
                        />
                    ))
                } <
                /div>
            )
        }

        { /* Music Grid */ } {
            !musicLoad &&
                !error &&
                filtered.length > 0 && ( <
                    div className = "
                    grid pt - 10 grid - cols - 2 sm: grid - cols - 3 lg: grid - cols - 4 xl: grid - cols - 5 gap - 4 " >
                    {
                        filtered.map(
                            (music, index) => ( <
                                div key = {
                                    String(
                                        music._id
                                    )
                                }
                                className = "fade-up"
                                style = {
                                    {
                                        animationDelay: `${index * 45}ms`,
                                    }
                                } >
                                <
                                DesktopMusicCard music = { music }
                                isPlaying = {
                                    String(
                                        playingId
                                    ) ===
                                    String(
                                        music._id
                                    )
                                }
                                isActuallyPlaying = {
                                    isPlaying &&
                                    String(
                                        playingId
                                    ) ===
                                    String(
                                        music._id
                                    )
                                }
                                onPlay = {
                                    togglePlay
                                }
                                dark = { dark }
                                progress = {
                                    progress
                                }
                                currentTime = {
                                    currentTime
                                }
                                duration = {
                                    duration
                                }
                                onSeek = {
                                    handleSeek
                                }
                                volume = {
                                    volume
                                }
                                onVolume = {
                                    handleVolume
                                }
                                /> <
                                /div>
                            )
                        )
                    } <
                    /div>
                )
        } <
        /div>
    )
}