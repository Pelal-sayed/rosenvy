"use client"

import Link from "next/link"
import { useAuth } from "@/contexts/auth-context"
import { StoreHeader } from "@/components/store-header"
import { StoreFooter } from "@/components/store-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { orders } from "@/lib/data"
import { LogIn, Package } from "lucide-react"

const statusConfig = {
  PENDING: { label: "قيد المراجعة", className: "bg-yellow-100 text-yellow-800" },
  SHIPPED: { label: "تم الشحن", className: "bg-blue-100 text-blue-800" },
  DONE: { label: "تم التوصيل", className: "bg-green-100 text-green-800" }
}

export default function OrdersPage() {
  const { isAuthenticated, login } = useAuth()

  // Demo: Show orders for the demo user
  const userOrders = isAuthenticated 
    ? orders.filter(o => o.customerEmail === "ahmed@example.com" || o.customerEmail === "user@example.com")
    : []

  const handleLogin = () => {
    login({
      id: "1",
      name: "أحمد محمد",
      email: "ahmed@example.com",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ahmed"
    })
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col">
        <StoreHeader />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center py-16">
            <LogIn className="h-24 w-24 text-muted-foreground mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-2">سجل دخولك أولاً</h1>
            <p className="text-muted-foreground mb-6">يجب تسجيل الدخول لعرض طلباتك</p>
            <Button onClick={handleLogin}>تسجيل الدخول</Button>
          </div>
        </main>
        <StoreFooter />
      </div>
    )
  }

  if (userOrders.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <StoreHeader />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center py-16">
            <Package className="h-24 w-24 text-muted-foreground mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-2">لا توجد طلبات</h1>
            <p className="text-muted-foreground mb-6">لم تقم بأي طلبات بعد</p>
            <Link href="/">
              <Button>تسوق الآن</Button>
            </Link>
          </div>
        </main>
        <StoreFooter />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <StoreHeader />
      
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl font-bold mb-6">طلباتي</h1>
          
          <Card>
            <CardHeader>
              <CardTitle>سجل الطلبات</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>رقم الطلب</TableHead>
                      <TableHead>التاريخ</TableHead>
                      <TableHead>الإجمالي</TableHead>
                      <TableHead>الحالة</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {userOrders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-medium">{order.id}</TableCell>
                        <TableCell>{order.date}</TableCell>
                        <TableCell>{order.total} ج.م</TableCell>
                        <TableCell>
                          <Badge className={statusConfig[order.status].className}>
                            {statusConfig[order.status].label}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <StoreFooter />
    </div>
  )
}
