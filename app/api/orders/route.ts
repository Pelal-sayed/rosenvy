import { NextResponse } from "next/server"
import { PrismaClient } from "../../../app/generated/prisma"

const prisma = new PrismaClient()

function generateOrderCode() {
  const date = new Date()
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const dateStr = `${year}${month}${day}`
  const random = String(Math.floor(Math.random() * 1000)).padStart(3, '0')
  return `ORD-${dateStr}-${random}`
}

export async function POST(req: Request) {
  try {
    const data = await req.json()

    const order = await prisma.order.create({
      data: {
        orderCode: generateOrderCode(),
        customerName: data.name,
        customerPhone: data.phone,
        customerAddress: data.address,
        paymentMethod: data.paymentMethod,
        total: data.total,
        status: "PENDING",
        items: {
          create: data.items.map((item: any) => ({
            quantity: item.quantity,
            price: item.price
          }))
        }
      },
      include: {
        items: true
      }
    })

    return NextResponse.json({
      success: true,
      orderCode: order.orderCode,
      order
    })
  } catch (error) {
    console.log(error)
    return NextResponse.json(
      { success: false, error: "Failed to create order" },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const orders = await prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        items: true
      }
    })
    return NextResponse.json(orders)
  } catch (error) {
    console.log(error)
    return NextResponse.json(
      { success: false, error: "Failed to fetch orders" },
      { status: 500 }
    )
  }
}