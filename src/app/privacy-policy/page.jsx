import React from 'react'
import PrivacyPolicyPage from './Privacy'

export const metadata = {
    alternates: {
        canonical: "/privacy-policy",
    },
};

export default function page() {
    return (
        <PrivacyPolicyPage />
    )
}
