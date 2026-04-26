'use client'

import { signIn } from 'next-auth/react'
import { FcGoogle } from 'react-icons/fc'

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">ROSENVY</h1>
          <h2 className="mt-2 text-xl font-semibold text-gray-700">تسجيل الدخول</h2>
          <p className="mt-2 text-sm text-gray-500">أهلاً بك في متجر الورد</p>
        </div>

        <div className="mt-8">
          <button
            onClick={() => signIn('google', { callbackUrl: '/' })}
            className="flex w-full items-center justify-center gap-3 rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-700 transition hover:bg-gray-50"
          >
            <FcGoogle className="text-2xl" />
            <span className="font-semibold">المتابعة باستخدام جوجل</span>
          </button>
        </div>

        <p className="mt-6 text-center text-xs text-gray-400">
          بتسجيلك فإنك توافق على شروط الاستخدام
        </p>

      </div>
    </div>
  )
}