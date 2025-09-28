import React from 'react'
import Header from "@/components/Header";

const Layout = ({ children } : { children: React.ReactNode}) => {
    return (
        <div className="min-h-screen">
            <main className="text-gray-400">
                <Header />
                <div className="container py-10">
                    {children}
                </div>
            </main>
        </div>
    )
}
export default Layout

