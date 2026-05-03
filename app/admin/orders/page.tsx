"use client"

import { useEffect, useMemo, useState } from "react"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Eye, ChevronDown } from "lucide-react"

const statusConfig = {
  PENDING: { label: "قيد المراجعة", variant: "warning" as const, className: "bg-yellow-100 text-yellow-800 hover:bg-yellow-100" },
  SHIPPED: { label: "تم الشحن", variant: "default" as const, className: "bg-blue-100 text-blue-800 hover:bg-blue-100" },
  DONE: { label: "تم التوصيل", variant: "success" as const, className: "bg-green-100 text-green-800 hover:bg-green-100" }
}

type ApiOrderItem = {
  id: string
  quantity: number
  price: number
  productId?: string | null
  product?: { name?: string | null } | null
}

type ApiOrder = {
  id: string
  orderCode: string
  customerName: string
  customerPhone: string
  customerAddress: string
  paymentMethod: string
  total: number
  status: "PENDING" | "SHIPPED" | "DONE"
  createdAt: string
  items: ApiOrderItem[]
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<ApiOrder[]>([])
  const [selectedOrder, setSelectedOrder] = useState<ApiOrder | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const handleStatusChange = (orderId: string, newStatus: ApiOrder["status"]) => {
    setOrders(prev => 
      prev.map(order => 
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    )
  }

  const handleViewDetails = (order: ApiOrder) => {
    setSelectedOrder(order)
    setIsDialogOpen(true)
  }

  const mappedOrders = useMemo(() => {
    return orders.map((o) => ({
      ...o,
      date: new Date(o.createdAt).toLocaleString("ar-EG"),
    }))
  }, [orders])

  useEffect(() => {
    let cancelled = false

    const fetchOrders = async () => {
      try {
        const res = await fetch("/api/orders", { cache: "no-store" })
        if (!res.ok) return
        const data = await res.json()
        if (!cancelled) setOrders(data)
      } catch {
        // ignore
      }
    }

    fetchOrders()
    const interval = window.setInterval(fetchOrders, 3000)

    return () => {
      cancelled = true
      window.clearInterval(interval)
    }
  }, [])

  return (
    <div className="flex min-h-screen bg-secondary/30">
      <AdminSidebar />
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-6">الطلبات</h1>

        <Card>
          <CardHeader>
            <CardTitle>قائمة الطلبات</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>رقم الطلب</TableHead>
                    <TableHead>اسم العميل</TableHead>
                    <TableHead>الهاتف</TableHead>
                    <TableHead>الإجمالي</TableHead>
                    <TableHead>الحالة</TableHead>
                    <TableHead>التاريخ</TableHead>
                    <TableHead>الإجراءات</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mappedOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.orderCode}</TableCell>
                      <TableCell>{order.customerName}</TableCell>
                      <TableCell dir="ltr" className="text-right">{order.customerPhone}</TableCell>
                      <TableCell>{order.total} ج.م</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-auto p-0">
                              <Badge className={statusConfig[order.status].className}>
                                {statusConfig[order.status].label}
                                <ChevronDown className="h-3 w-3 mr-1" />
                              </Badge>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="start">
                            <DropdownMenuItem onClick={() => handleStatusChange(order.id, "PENDING")}>
                              قيد المراجعة
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleStatusChange(order.id, "SHIPPED")}>
                              تم الشحن
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleStatusChange(order.id, "DONE")}>
                              تم التوصيل
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                      <TableCell>{order.date}</TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleViewDetails(order)}
                        >
                          <Eye className="h-4 w-4 ml-1" />
                          عرض التفاصيل
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>تفاصيل الطلب {selectedOrder?.orderCode}</DialogTitle>
            </DialogHeader>
            {selectedOrder && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">اسم العميل</p>
                    <p className="font-medium">{selectedOrder.customerName}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">البريد الإلكتروني</p>
                    <p className="font-medium">-</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">رقم الهاتف</p>
                    <p className="font-medium" dir="ltr">{selectedOrder.customerPhone}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">طريقة الدفع</p>
                    <p className="font-medium">{selectedOrder.paymentMethod}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-muted-foreground">العنوان</p>
                    <p className="font-medium">{selectedOrder.customerAddress}</p>
                  </div>
                </div>

                <div>
                  <p className="font-medium mb-2">المنتجات</p>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>المنتج</TableHead>
                        <TableHead>الكمية</TableHead>
                        <TableHead>السعر</TableHead>
                        <TableHead>الإجمالي</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedOrder.items.map((item, index) => (
                        <TableRow key={index}>
                          <TableCell>{item.product?.name || item.productId || "منتج"}</TableCell>
                          <TableCell>{item.quantity}</TableCell>
                          <TableCell>{item.price} ج.م</TableCell>
                          <TableCell>{item.price * item.quantity} ج.م</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                <div className="flex justify-between items-center pt-4 border-t">
                  <span className="font-bold">الإجمالي الكلي</span>
                  <span className="font-bold text-lg text-primary">{selectedOrder.total} ج.م</span>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </main>
    </div>
  )
}
