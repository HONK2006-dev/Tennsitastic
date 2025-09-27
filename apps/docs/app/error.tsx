"use client"
import React from 'react';

export default function Error() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-8">
            <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-200 mb-4">
                404 - Seite nicht gefunden
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 text-center">
                Die angeforderte Seite existiert nicht.
            </p>
            <a
                href="/apps/docs/public"
                className="px-6 py-3 bg-[#4CAF50] hover:bg-[#3d9140] dark:bg-[#66BB6A] dark:hover:bg-[#4CAF50] text-white font-medium rounded-lg transition-colors"
            >
                Zurück zur Startseite
            </a>
        </div>
    );
}