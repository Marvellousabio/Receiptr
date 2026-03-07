import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import Business from '@/lib/models/Business';
import User from '@/lib/models/User';
import dbConnect from '@/lib/db';
import { BusinessSchema } from '@/lib/validation/user';

// GET: Get all businesses for current user
export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();

    const businesses = await Business.find({ userId: session.user.id })
      .sort({ isDefault: -1, createdAt: -1 });

    return NextResponse.json({ businesses });
  } catch (error) {
    console.error('Get businesses error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST: Create a new business
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();

    // Parse and validate request body
    const body = await request.json();
    const validation = BusinessSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: validation.error.issues },
        { status: 400 }
      );
    }

    const { name, address, phone, vatRate, isDefault } = validation.data;
    const website = validation.data.website || '';
    const logoUrl = validation.data.logoUrl || '';

    // If this is set as default, unset other defaults first
    if (isDefault) {
      await Business.updateMany(
        { userId: session.user.id, isDefault: true },
        { isDefault: false }
      );
    }

    // Create business
    const business = await Business.create({
      userId: session.user.id,
      name,
      address,
      phone,
      website: website || '',
      logoUrl: logoUrl || '',
      vatRate: vatRate || 0,
      isDefault: isDefault || false,
    });

    // Add to user's businesses array
    await User.findByIdAndUpdate(session.user.id, {
      $push: { businesses: business._id },
    });

    // If this is the first business or set as default, update user's currentBusiness
    if (isDefault || !(await Business.countDocuments({ userId: session.user.id }))) {
      await User.findByIdAndUpdate(session.user.id, {
        currentBusiness: business._id,
      });
    }

    return NextResponse.json(
      { message: 'Business created successfully', business },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create business error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
