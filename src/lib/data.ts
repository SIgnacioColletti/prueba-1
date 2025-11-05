export type Product = {
  id: string;
  name: string;
  category: string;
  stock: number;
  price: number;
  imageUrl: string;
  imageHint: string;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalSpent: number;
  lastOrder: string;
};

export type Sale = {
  id: string;
  customerName: string;
  productName: string;
  quantity: number;
  totalPrice: number;
  date: string;
};

export const products: Product[] = [
  { id: 'PROD001', name: 'Wireless Headphones', category: 'Electronics', stock: 120, price: 99.99, imageUrl: 'https://picsum.photos/seed/PROD001/64/64', imageHint: 'headphones' },
  { id: 'PROD002', name: 'Smartwatch', category: 'Electronics', stock: 75, price: 199.99, imageUrl: 'https://picsum.photos/seed/PROD002/64/64', imageHint: 'smartwatch' },
  { id: 'PROD003', name: 'Mechanical Keyboard', category: 'Computers', stock: 50, price: 149.50, imageUrl: 'https://picsum.photos/seed/PROD003/64/64', imageHint: 'keyboard' },
  { id: 'PROD004', name: 'Laptop Stand', category: 'Accessories', stock: 200, price: 49.99, imageUrl: 'https://picsum.photos/seed/PROD004/64/64', imageHint: 'laptop stand' },
  { id: 'PROD005', name: 'Bluetooth Speaker', category: 'Audio', stock: 90, price: 79.00, imageUrl: 'https://picsum.photos/seed/PROD005/64/64', imageHint: 'speaker' },
  { id: 'PROD006', name: '4K Webcam', category: 'Computers', stock: 0, price: 129.99, imageUrl: 'https://picsum.photos/seed/PROD006/64/64', imageHint: 'webcam' },
];

export const customers: Customer[] = [
  { id: 'CUST001', name: 'Alice Johnson', email: 'alice.j@example.com', phone: '123-456-7890', totalSpent: 1549.50, lastOrder: '2023-10-15' },
  { id: 'CUST002', name: 'Bob Smith', email: 'bob.s@example.com', phone: '234-567-8901', totalSpent: 899.75, lastOrder: '2023-10-20' },
  { id: 'CUST003', name: 'Charlie Brown', email: 'charlie.b@example.com', phone: '345-678-9012', totalSpent: 249.99, lastOrder: '2023-09-05' },
  { id: 'CUST004', name: 'Diana Prince', email: 'diana.p@example.com', phone: '456-789-0123', totalSpent: 2300.00, lastOrder: '2023-10-28' },
  { id: 'CUST005', name: 'Eve Adams', email: 'eve.a@example.com', phone: '567-890-1234', totalSpent: 499.98, lastOrder: '2023-10-12' },
];

export const sales: Sale[] = [
  { id: 'SALE001', customerName: 'Diana Prince', productName: 'Smartwatch', quantity: 2, totalPrice: 399.98, date: '2023-10-28' },
  { id: 'SALE002', customerName: 'Bob Smith', productName: 'Wireless Headphones', quantity: 1, totalPrice: 99.99, date: '2023-10-20' },
  { id: 'SALE003', customerName: 'Alice Johnson', productName: 'Mechanical Keyboard', quantity: 1, totalPrice: 149.50, date: '2023-10-15' },
  { id: 'SALE004', customerName: 'Eve Adams', productName: 'Laptop Stand', quantity: 3, totalPrice: 149.97, date: '2023-10-12' },
  { id: 'SALE005', customerName: 'Charlie Brown', productName: 'Bluetooth Speaker', quantity: 1, totalPrice: 79.00, date: '2023-09-05' },
];
