export interface Product {
  id: string
  name: string
  description: string
  price: number
  cost: number
  stock: number
  image: string
}

export interface Order {
  id: string
  customerName: string
  customerEmail: string
  customerPhone: string
  customerAddress: string
  items: { productId: string; productName: string; quantity: number; price: number }[]
  total: number
  status: "PENDING" | "SHIPPED" | "DONE"
  paymentMethod: string
  date: string
}

export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  orderCount: number
}

export const products: Product[] = [
  {
    id: "1",
    name: "باقة الورد الأحمر",
    description: "باقة رومانسية من الورد الأحمر الطازج",
    price: 250,
    cost: 120,
    stock: 15,
    image: "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=400&h=400&fit=crop"
  },
  {
    id: "2", 
    name: "باقة الأقحوان الأبيض",
    description: "باقة أنيقة من زهور الأقحوان البيضاء",
    price: 180,
    cost: 80,
    stock: 20,
    image: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=400&h=400&fit=crop"
  },
  {
    id: "3",
    name: "باقة الزنبق الوردي",
    description: "باقة ساحرة من زهور الزنبق الوردية",
    price: 320,
    cost: 150,
    stock: 8,
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop"
  },
  {
    id: "4",
    name: "باقة عباد الشمس",
    description: "باقة مشرقة من زهور عباد الشمس",
    price: 200,
    cost: 90,
    stock: 12,
    image: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=400&h=400&fit=crop"
  },
  {
    id: "5",
    name: "باقة الأوركيد",
    description: "باقة فاخرة من زهور الأوركيد النادرة",
    price: 450,
    cost: 200,
    stock: 5,
    image: "https://images.unsplash.com/photo-1566873535350-a3f5d4a804b7?w=400&h=400&fit=crop"
  },
  {
    id: "6",
    name: "باقة البنفسج",
    description: "باقة جميلة من زهور البنفسج العطرة",
    price: 150,
    cost: 60,
    stock: 0,
    image: "https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=400&h=400&fit=crop"
  }
]

export const orders: Order[] = [
  {
    id: "RSV-001",
    customerName: "أحمد محمد",
    customerEmail: "ahmed@example.com",
    customerPhone: "01012345678",
    customerAddress: "شارع التحرير، القاهرة",
    items: [
      { productId: "1", productName: "باقة الورد الأحمر", quantity: 2, price: 250 },
      { productId: "3", productName: "باقة الزنبق الوردي", quantity: 1, price: 320 }
    ],
    total: 820,
    status: "DONE",
    paymentMethod: "كاش",
    date: "2024-01-15"
  },
  {
    id: "RSV-002",
    customerName: "سارة علي",
    customerEmail: "sara@example.com",
    customerPhone: "01098765432",
    customerAddress: "المعادي، القاهرة",
    items: [
      { productId: "5", productName: "باقة الأوركيد", quantity: 1, price: 450 }
    ],
    total: 450,
    status: "SHIPPED",
    paymentMethod: "بنك أهلي",
    date: "2024-01-16"
  },
  {
    id: "RSV-003",
    customerName: "محمد حسن",
    customerEmail: "mohamed@example.com",
    customerPhone: "01155544433",
    customerAddress: "مدينة نصر، القاهرة",
    items: [
      { productId: "2", productName: "باقة الأقحوان الأبيض", quantity: 3, price: 180 },
      { productId: "4", productName: "باقة عباد الشمس", quantity: 2, price: 200 }
    ],
    total: 940,
    status: "PENDING",
    paymentMethod: "فوري",
    date: "2024-01-17"
  },
  {
    id: "RSV-004",
    customerName: "أحمد محمد",
    customerEmail: "ahmed@example.com",
    customerPhone: "01012345678",
    customerAddress: "شارع التحرير، القاهرة",
    items: [
      { productId: "4", productName: "باقة عباد الشمس", quantity: 1, price: 200 }
    ],
    total: 200,
    status: "DONE",
    paymentMethod: "بنك مصر",
    date: "2024-01-18"
  }
]

export const customers: Customer[] = [
  {
    id: "1",
    name: "أحمد محمد",
    email: "ahmed@example.com",
    phone: "01012345678",
    orderCount: 2
  },
  {
    id: "2",
    name: "سارة علي",
    email: "sara@example.com",
    phone: "01098765432",
    orderCount: 1
  },
  {
    id: "3",
    name: "محمد حسن",
    email: "mohamed@example.com",
    phone: "01155544433",
    orderCount: 1
  }
]

export const getCustomerOrders = (phone: string) => {
  return orders.filter(order => order.customerPhone === phone)
}

export const findCustomer = (query: string) => {
  return customers.find(
    c => c.name.includes(query) || c.phone.includes(query)
  )
}

export const getTopProducts = () => {
  const productSales: { [key: string]: { name: string; sales: number; profit: number } } = {}
  
  orders.forEach(order => {
    order.items.forEach(item => {
      if (!productSales[item.productId]) {
        productSales[item.productId] = { name: item.productName, sales: 0, profit: 0 }
      }
      productSales[item.productId].sales += item.quantity
      const product = products.find(p => p.id === item.productId)
      if (product) {
        productSales[item.productId].profit += (item.price - product.cost) * item.quantity
      }
    })
  })
  
  return Object.values(productSales).sort((a, b) => b.sales - a.sales)
}

export const getStats = () => {
  const totalSales = orders.reduce((sum, order) => sum + order.total, 0)
  const totalProfit = orders.reduce((sum, order) => {
    return sum + order.items.reduce((itemSum, item) => {
      const product = products.find(p => p.id === item.productId)
      return itemSum + (product ? (item.price - product.cost) * item.quantity : 0)
    }, 0)
  }, 0)
  
  return {
    totalSales,
    totalProfit,
    orderCount: orders.length,
    customerCount: customers.length
  }
}
