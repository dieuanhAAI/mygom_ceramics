import { NextRequest, NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import { join } from 'path';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get('category');

  const products = await prisma.product.findMany({
    where: category ? { category } : undefined,
    orderBy: { createdAt: 'asc' },
  });

  return NextResponse.json(products);
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (session?.user?.role !== 'admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const formData = await req.formData();
  const file = formData.get('image') as File | null;

  let image: string | null = null;
  if (file && file.size > 0) {
    const filename = `${Date.now()}-${file.name.replace(/\s+/g, '-')}`;
    await writeFile(
      join(process.cwd(), 'public', 'uploads', filename),
      Buffer.from(await file.arrayBuffer())
    );
    image = `/uploads/${filename}`;
  }

  const name = formData.get('name') as string;
  const slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

  const product = await prisma.product.create({
    data: {
      slug,
      name,
      price: parseFloat(formData.get('price') as string),
      description: formData.get('description') as string,
      longDescription: formData.get('longDescription') as string,
      category: formData.get('category') as string,
      dimensions: (formData.get('dimensions') as string) || null,
      material: formData.get('material') as string,
      stock: parseInt(formData.get('stock') as string, 10),
      featured: formData.get('featured') === 'true',
      color: (formData.get('color') as string) || '#C4A882',
      image,
    },
  });

  return NextResponse.json(product);
}
