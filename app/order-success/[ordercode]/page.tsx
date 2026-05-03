"use client"

import { useParams } from "next/navigation"

export default function OrderSuccessPage() {
  const params = useParams()
  const orderCode = params.ordercode as string

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-lg shadow-md text-center max-w-md">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-8 h-8 text-green-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h1 className="text-2xl font-bold mb-2">تم استلام طلبك بنجاح</h1>
        <p className="text-gray-600 mb-6">
          شكراً لك! سيتم التواصل معك قريباً لتأكيد الطلب
        </p>

        <div className="bg-secondary rounded-lg p-4 mb-6">
          <p className="text-sm text-muted-foreground mb-2">رقم الطلب</p>
          <p className="text-4xl font-extrabold tracking-wider text-primary select-all">{orderCode}</p>
        </div>

        <p className="text-xs text-gray-500 mb-4">
          احتفظ برقم الطلب للمتابعة مع خدمة العملاء
        </p>

        <a
          href="/"
          className="inline-block bg-[#C4A484] text-white px-6 py-2 rounded-lg"
        >
          العودة للرئيسية
        </a>
      </div>
    </div>
  )
}