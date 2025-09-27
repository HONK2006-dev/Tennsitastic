import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 bg-gradient-to-b from-white to-green-50 dark:from-gray-900 dark:to-gray-800">
      <main className="flex flex-col gap-[32px] row-start-2 items-center max-w-3xl text-center">
        <div className="relative">
          <h1 className="text-4xl sm:text-5xl font-bold text-[#4CAF50] dark:text-[#66BB6A]">
            Tennistastic Dokumentation
          </h1>
          <div className="absolute -top-6 -right-6 w-12 h-12 rounded-full bg-[#FFD700] dark:bg-[#FFC107] opacity-50"></div>
        </div>
        
        <p className="text-xl text-gray-700 dark:text-gray-200 mt-4">
          Willkommen bei der offiziellen Dokumentation für Tennistastic - 
          die innovative App für Tennisspieler zum Buchen von Plätzen, 
          Organisieren von Spielen und Verwalten von Trainings.
        </p>

        <div className="flex flex-col gap-6 mt-8 w-full max-w-md relative">
          <div className="absolute -left-4 -top-4 w-8 h-8 rounded-full bg-[#FF6B6B] dark:bg-[#FF8A80] opacity-50"></div>
          <Link
            href="/Docs"
            className="rounded-lg border border-solid border-transparent transition-colors flex items-center justify-center bg-[#4CAF50] hover:bg-[#3d9140] dark:bg-[#66BB6A] dark:hover:bg-[#4CAF50] text-white gap-2 font-medium text-lg h-14 px-6 w-full shadow-md"
          >
            Zur Dokumentation
          </Link>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            <Link
              href="/Web"
              className="rounded-lg border border-solid border-[#FFD700] dark:border-[#FFC107] transition-colors flex items-center justify-center bg-white hover:bg-[#fffaeb] dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-100 font-medium text-base h-12 px-4 shadow-sm"
            >
              Web-Dokumentation
            </Link>
            <Link
              href="/Docs/app"
              className="rounded-lg border border-solid border-[#FFD700] dark:border-[#FFC107] transition-colors flex items-center justify-center bg-white hover:bg-[#fffaeb] dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-100 font-medium text-base h-12 px-4 shadow-sm"
            >
              App-Dokumentation
            </Link>
            <Link
              href="/Mobile"
              className="rounded-lg border border-solid border-[#FFD700] dark:border-[#FFC107] transition-colors flex items-center justify-center bg-white hover:bg-[#fffaeb] dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-100 font-medium text-base h-12 px-4 shadow-sm"
            >
              Mobile-Dokumentation
            </Link>
            <Link
              href="/Managment"
              className="rounded-lg border border-solid border-[#FFD700] dark:border-[#FFC107] transition-colors flex items-center justify-center bg-white hover:bg-[#fffaeb] dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-100 font-medium text-base h-12 px-4 shadow-sm"
            >
              Admin-Dokumentation
            </Link>
          </div>
        </div>
      </main>
      <footer className="row-start-3 text-center text-[#4CAF50] dark:text-[#66BB6A] text-sm font-medium">
        © {new Date().getFullYear()} Tennistastic. Alle Rechte vorbehalten.
      </footer>
    </div>
  );
}
