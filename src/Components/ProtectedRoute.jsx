import React, { memo } from 'react'
import { Navigate } from 'react-router-dom'

import { useAuth } from '../Context/useAuth'
import Pageloder from './Pageloder'

interface ProtectedRouteProps {
    children: React.ReactNode
    allowedRole ? : string
}

function ProtectedRoute({
    children,
    allowedRole,
}: ProtectedRouteProps) {
    const { user, loading } = useAuth()

    /* =====================================================
       Loading State
    ===================================================== */
    if (loading) {
        return <Pageloder / >
    }

    /* =====================================================
       User Not Logged In
    ===================================================== */
    if (!user) {
        return ( <
            Navigate to = "/login"
            replace /
            >
        )
    }

    /* =====================================================
       Role Authorization Check
    ===================================================== */
    const isUnauthorized =
        allowedRole &&
        user.role !== allowedRole

    if (isUnauthorized) {
        return ( <
            Navigate to = "/unauthorized"
            replace /
            >
        )
    }

    /* =====================================================
       Authorized Access
    ===================================================== */
    return < > { children } < />
}

export default memo(ProtectedRoute)