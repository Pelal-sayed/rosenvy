"use client"

import { AdminSidebar } from "@/components/admin-sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { getStats, getTopProducts } from "@/lib/data"
import { DollarSign, TrendingUp, ShoppingBag, Users } from "lucide-react"

export default function DashboardPage() {
  const stats = getStats()
  const topProducts = getTopProducts()

  const statCards = [
    {
      title: "إجمالي المبيعات",
      value: `${stats.totalSales.toLocaleString()} ج.م`,
      icon: DollarSign,
      color: "text-green-600",
      bg: "bg-green-100"
    },
    {
      title: "إجمالي الأرباح",
      value: `${stats.totalProfit.toLocaleString()} ج.م`,
      icon: TrendingUp,
      color: "text-primary",
      bg: "bg-primary/10"
    },
    {
      title: "عدد الطلبات",
      value: stats.orderCount,
      icon: ShoppingBag,
      color: "text-blue-600",
      bg: "bg-blue-100"
    },
    {
      title: "عدد العملاء",
      value: stats.customerCount,
      icon: Users,
      color: "text-pink-600",
      bg: "bg-secondary"
    },
  ]

  return (
    <div className="flex min-h-screen bg-secondary/30">
      <AdminSidebar />
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-6">لوحة التحكم</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {statCards.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.title}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.title}</p>
                      <p className="text-2xl font-bold mt-1">{stat.value}</p>
                    </div>
                    <div className={`p-3 rounded-full ${stat.bg}`}>
                      <Icon className={`h-6 w-6 ${stat.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>المنتجات الأكثر مبيعا</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>المنتج</TableHead>
                  <TableHead>عدد المبيعات</TableHead>
                  <TableHead>إجمالي الربح</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topProducts.map((product, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell>{product.sales}</TableCell>
                    <TableCell>{product.profit.toLocaleString()} ج.م</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
