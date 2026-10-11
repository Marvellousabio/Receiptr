import { NextRequest, NextResponse } from 'next/server';
import type { FilterQuery } from 'mongoose';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import Receipt from '@/lib/models/Receipt';
import dbConnect from '@/lib/db';
import { CreateReceiptSchema, ReceiptQuerySchema, ReceiptItem } from '@/lib/validation/receipt';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();

    // Parse and validate query parameters
    const { searchParams } = new URL(request.url);
    const rawParams = {
      page: searchParams.get('page') || '1',
      limit: searchParams.get('limit') || '20',
      search: searchParams.get('search') || undefined,
      date: searchParams.get('date') || undefined,
      sortBy: searchParams.get('sortBy') || 'createdAt',
      sortOrder: searchParams.get('sortOrder') || 'desc',
    };

    const queryValidation = ReceiptQuerySchema.safeParse(rawParams);
    
    if (!queryValidation.success) {
      return NextResponse.json(
        { error: 'Invalid query parameters', details: queryValidation.error.issues },
        { status: 400 }
      );
    }

    const { page, limit, search, date, sortBy, sortOrder } = queryValidation.data;
    const skip = (page - 1) * limit;

    // Build query
    type ReceiptFilter = FilterQuery<{
      userId: string;
      customerName: string;
      receiptNumber: string;
      createdAt: Date;
    }>;
    const query: ReceiptFilter = { userId: session.user.id };

    if (search) {
      query.$or = [
        { customerName: { $regex: search, $options: 'i' } },
        { receiptNumber: { $regex: search, $options: 'i' } },
      ];
    }

    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      query.createdAt = { $gte: startDate, $lt: endDate };
    }

    // Execute queries in parallel - get total count and paginated results
    const [total, receipts] = await Promise.all([
      Receipt.countDocuments(query),
      Receipt.find(query)
        .sort({ [sortBy]: sortOrder === 'asc' ? 1 : -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
    ]);

    const totalPages = Math.ceil(total / limit);

    return NextResponse.json({
      receipts,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    });
  } catch (error) {
    console.error('Get receipts error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();

    // Parse and validate request body
    const body = await request.json();
    const validation = CreateReceiptSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: validation.error.issues },
        { status: 400 }
      );
    }

    const { type, customerName, items, paymentMethod, dueDate, notes, terms } = validation.data;

    // Get user VAT rate
    const User = (await import('@/lib/models/User')).default;
    const user = await User.findById(session.user.id);
    const vatRate = user?.vatRate || 0;

    // Calculate totals
    const subtotal = items.reduce((sum: number, item: ReceiptItem) => sum + (item.quantity * item.price), 0);
    const roundedSubtotal = Math.round(subtotal * 100) / 100;
    const vat = Math.round((roundedSubtotal * vatRate) / 100 * 100) / 100;
    const total = Math.round((roundedSubtotal + vat) * 100) / 100;

    const prefix = type === 'invoice' ? 'INV' : 'RC';
    const receiptNumber = `${prefix}-${Date.now()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

    const receipt = await Receipt.create({
      userId: session.user.id,
      receiptNumber,
      type,
      customerName,
      items,
      subtotal: roundedSubtotal,
      vat,
      total,
      paymentMethod: type === 'invoice' ? 'Other' : paymentMethod,
      status: type === 'invoice' ? 'pending' : 'paid',
      dueDate: dueDate ? new Date(`${dueDate}T00:00:00.000Z`) : undefined,
      notes,
      terms,
    });

    return NextResponse.json(
      { message: `${type === 'invoice' ? 'Invoice' : 'Receipt'} created successfully`, receipt },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create receipt error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
