"use client";
import React from 'react';
import { MaxWidthWrapper } from '@/components';
import { Toaster } from '@/components/ui/sonner';

interface Props {
    children: React.ReactNode
}

const Layout = ({ children }: Props) => {
    
    return (
        <MaxWidthWrapper>
            <Toaster richColors theme="dark" position="bottom-right" />
            <main className="mx-auto w-full relative">
                {children}
            </main>
        </MaxWidthWrapper>
    );
};

export default Layout; 