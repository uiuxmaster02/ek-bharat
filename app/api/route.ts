import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    message: 'Welcome to EK Bharat API',
    version: '1.0.0',
    status: 'active',
    endpoints: {
      users: '/api/users',
      health: '/api/health'
    }
  })
}

export async function POST(request: Request) {
  const body = await request.json()
  
  return NextResponse.json({
    message: 'Data received successfully',
    data: body,
    timestamp: new Date().toISOString()
  })
}
