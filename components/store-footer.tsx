import { Flower2 } from "lucide-react"

export function StoreFooter() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-primary p-2 rounded-lg">
                <Flower2 className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl">ROSENVY</span>
            </div>
            <p className="text-background/70">
              ورد يعبر عنك - أجمل باقات الورد والهدايا لجميع المناسبات
            </p>
          </div>
          
          <div>
            <h3 className="font-bold mb-4">روابط سريعة</h3>
            <ul className="space-y-2 text-background/70">
              <li><a href="/" className="hover:text-primary transition-colors">الرئيسية</a></li>
              <li><a href="/cart" className="hover:text-primary transition-colors">السلة</a></li>
              <li><a href="/orders" className="hover:text-primary transition-colors">طلباتي</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold mb-4">تواصل معنا</h3>
            <ul className="space-y-2 text-background/70">
              <li>القاهرة، مصر</li>
              <li dir="ltr" className="text-right">01012345678</li>
              <li>info@rosenvy.com</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-background/20 mt-8 pt-8 text-center text-background/50">
          <p>© 2024 ROSENVY - جميع الحقوق محفوظة</p>
        </div>
      </div>
    </footer>
  )
}
