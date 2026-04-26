"use client"

import { useState } from "react"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { findCustomer, getCustomerOrders, Customer, Order } from "@/lib/data"
import { Search, User, Mail, Phone, ShoppingBag } from "lucide-react"

const statusConfig = {
  PENDING: { label: "قيد المراجعة", className: "bg-yellow-100 text-yellow-800" },
  SHIPPED: { label: "تم الشحن", className: "bg-blue-100 text-blue-800" },
  DONE: { label: "تم التوصيل", className: "bg-green-100 text-green-800" }
}

export default function CustomersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [foundCustomer, setFoundCustomer] = useState<Customer | null>(null)
  const [customerOrders, setCustomerOrders] = useState<Order[]>([])

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (query.length >= 2) {
      const customer = findCustomer(query)
      setFoundCustomer(customer || null)
      if (customer) {
        setCustomerOrders(getCustomerOrders(customer.phone))
      } else {
        setCustomerOrders([])
      }
    } else {
      setFoundCustomer(null)
      setCustomerOrders([])
    }
  }

  return (
    <div className="flex min-h-screen bg-secondary/30">
      <AdminSidebar />
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-6">العملاء</h1>

        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="relative max-w-md">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="ابحث بالاسم أو رقم الهاتف"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="pr-10"
              />
            </div>
          </CardContent>
        </Card>

        {foundCustomer ? (
          <>
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>بيانات العميل</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="flex items-center gap-3 p-4 bg-secondary rounded-lg">
                    <div className="p-2 bg-primary/10 rounded-full">
                      <User className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">الاسم</p>
                      <p className="font-medium">{foundCustomer.name}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-secondary rounded-lg">
                    <div className="p-2 bg-primary/10 rounded-full">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">الإيميل</p>
                      <p className="font-medium">{foundCustomer.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-secondary rounded-lg">
                    <div className="p-2 bg-primary/10 rounded-full">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">الهاتف</p>
                      <p className="font-medium" dir="ltr">{foundCustomer.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-secondary rounded-lg">
                    <div className="p-2 bg-primary/10 rounded-full">
                      <ShoppingBag className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">عدد الطلبات</p>
                      <p className="font-medium">{foundCustomer.orderCount}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>طلبات العميل</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>رقم الطلب</TableHead>
                        <TableHead>التاريخ</TableHead>
                        <TableHead>الإجمالي</TableHead>
                        <TableHead>طريقة الدفع</TableHead>
                        <TableHead>الحالة</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {customerOrders.map((order) => (
                        <TableRow key={order.id}>
                          <TableCell className="font-medium">{order.id}</TableCell>
                          <TableCell>{order.date}</TableCell>
                          <TableCell>{order.total} ج.م</TableCell>
                          <TableCell>{order.paymentMethod}</TableCell>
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
          </>
        ) : searchQuery.length >= 2 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              لم يتم العثور على عميل بهذا الاسم أو رقم الهاتف
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              ابدأ بالبحث للعثور على بيانات العميل
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
