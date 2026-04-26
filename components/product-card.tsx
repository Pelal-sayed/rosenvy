"use client"

import Image from "next/image"
import { useCart } from "@/contexts/cart-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Product } from "@/lib/data"
import { ShoppingCart } from "lucide-react"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()
  const isOutOfStock = product.stock === 0

  const handleAddToCart = () => {
    if (!isOutOfStock) {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image
      })
    }
  }

  return (
    <Card className="group overflow-hidden">
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform group-hover:scale-105"
        />
        {isOutOfStock && (
          <div className="absolute inset-0 bg-foreground/60 flex items-center justify-center">
            <span className="bg-destructive text-destructive-foreground px-4 py-2 rounded-lg font-bold">
              نفذت الكمية
            </span>
          </div>
        )}
      </div>
      <CardContent className="p-4">
        <h3 className="font-bold text-lg mb-1">{product.name}</h3>
        <p className="text-muted-foreground text-sm mb-3 line-clamp-1">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-primary font-bold text-lg">{product.price} ج.م</span>
          <Button
            size="sm"
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className="gap-2"
          >
            <ShoppingCart className="h-4 w-4" />
            أضف للسلة
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
