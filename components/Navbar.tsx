"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="text-2xl font-bold text-orange-600">
            PawRescue
          </Link>
          <div className="flex gap-4 items-center">
            <Link
              href="/report"
              className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition"
            >
              Report Now
            </Link>
            {session ? (
              <>
                <Link
                  href="/admin"
                  className="text-gray-600 hover:text-gray-900 text-sm"
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: "/admin/login" })}
                  className="text-gray-600 hover:text-gray-900 text-sm"
                >
                  Sign out
                </button>
              </>
            ) : (
              <Link
                href="/admin/login"
                className="text-gray-600 hover:text-gray-900 text-sm"
              >
                Admin
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
