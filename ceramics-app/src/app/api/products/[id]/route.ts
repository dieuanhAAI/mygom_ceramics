import { NextRequest, NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import { join } from 'path';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await prisma.product.findFirst({
    where: { OR: [{ id }, { slug: id }] },
  });
  if (!product) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(product);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (session?.user?.role !== 'admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const { id } = await params;
  const formData = await req.formData();
  const file = formData.get('image') as File | null;

  let image: string | undefined;
  if (file && file.size > 0) {
    const filename = `${Date.now()}-${file.name.replace(/\s+/g, '-')}`;
    await writeFile(
      join(process.cwd(), 'public', 'uploads', filename),
      Buffer.from(await file.arrayBuffer())
    );
    image = `/uploads/${filename}`;
  }

  const product = await prisma.product.update({
    where: { id },
    data: {
      name: formData.get('name') as string,
      price: parseFloat(formData.get('price') as string),
      description: formData.get('description') as string,
      longDescription: formData.get('longDescription') as string,
      category: formData.get('category') as string,
      dimensions: (formData.get('dimensions') as string) || null,
      material: formData.get('material') as string,
      stock: parseInt(formData.get('stock') as string, 10),
      featured: formData.get('featured') === 'true',
      color: (formData.get('color') as string) || '#C4A882',
      ...(image ? { image } : {}),
    },
  });

  return NextResponse.json(product);
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (session?.user?.role !== 'admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const { id } = await params;
  await prisma.product.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
