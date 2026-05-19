import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, email, address, city, country, notes, items, total } = body;

  const reference = `MYGOM-${Date.now().toString(36).toUpperCase()}`;

  const order = await prisma.order.create({
    data: {
      reference,
      name,
      email,
      address,
      city,
      country,
      notes: notes || null,
      total,
      items: {
        create: items.map((i: { productId: string; name: string; price: number; quantity: number }) => ({
          productId: i.productId,
          name: i.name,
          price: i.price,
          quantity: i.quantity,
        })),
      },
    },
  });

  return NextResponse.json({ reference: order.reference });
}

export async function GET() {
  const session = await auth();
  if (session?.user?.role !== 'admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const orders = await prisma.order.findMany({
    include: { items: true },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json(orders);
}
