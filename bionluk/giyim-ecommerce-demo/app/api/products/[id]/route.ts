import { NextResponse } from 'next/server';
import { products } from '@/data/products';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const paramsResolved = await params;
  const product = products.find((p) => p.id === paramsResolved.id);

  if (!product) {
    return NextResponse.json(
      { error: 'Ürün bulunamadı' },
      { status: 404 }
    );
  }

  return NextResponse.json(product);
}

