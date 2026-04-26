import Link from "next/link"
import { StoreHeader } from "@/components/store-header"
import { StoreFooter } from "@/components/store-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, Home, Package } from "lucide-react"

interface OrderSuccessPageProps {
  params: Promise<{ id: string }>
}

export default async function OrderSuccessPage({ params }: OrderSuccessPageProps) {
  const { id } = await params

  return (
    <div className="min-h-screen flex flex-col">
      <StoreHeader />
      
      <main className="flex-1 flex items-center justify-center py-16">
        <div className="container mx-auto px-4 max-w-md">
          <Card>
            <CardContent className="pt-8 pb-8 text-center">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="h-12 w-12 text-green-600" />
              </div>
              
              <h1 className="text-2xl font-bold mb-2">تم استلام طلبك بنجاح</h1>
              <p className="text-muted-foreground mb-6">
                شكراً لك! سيتم التواصل معك قريباً لتأكيد الطلب
              </p>
              
              <div className="bg-secondary rounded-lg p-4 mb-6">
                <p className="text-sm text-muted-foreground mb-1">رقم الطلب</p>
                <p className="text-2xl font-bold text-primary">RSV-{id}</p>
              </div>

              <div className="space-y-3">
                <Link href="/orders" className="block">
                  <Button className="w-full gap-2">
                    <Package className="h-4 w-4" />
                    تتبع طلبي
                  </Button>
                </Link>
                <Link href="/" className="block">
                  <Button variant="outline" className="w-full gap-2">
                    <Home className="h-4 w-4" />
                    العودة للرئيسية
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <StoreFooter />
    </div>
  )
}
