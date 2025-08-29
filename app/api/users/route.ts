import { NextRequest, NextResponse } from 'next/server'

// Mock user data
const users = [
  { id: 1, name: 'Raj Patel', email: 'raj@example.com', role: 'admin' },
  { id: 2, name: 'Priya Sharma', email: 'priya@example.com', role: 'user' },
  { id: 3, name: 'Amit Kumar', email: 'amit@example.com', role: 'user' },
]

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const limit = searchParams.get('limit')
  const offset = searchParams.get('offset')
  
  let result = users
  
  if (offset) {
    const offsetNum = parseInt(offset, 10)
    result = result.slice(offsetNum)
  }
  
  if (limit) {
    const limitNum = parseInt(limit, 10)
    result = result.slice(0, limitNum)
  }
  
  return NextResponse.json({
    users: result,
    total: users.length,
    page: {
      limit: limit ? parseInt(limit, 10) : users.length,
      offset: offset ? parseInt(offset, 10) : 0
    }
  })
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, role = 'user' } = body
    
    if (!name || !email) {
      return NextResponse.json(
        { error: 'Name and email are required' },
        { status: 400 }
      )
    }
    
    const newUser = {
      id: users.length + 1,
      name,
      email,
      role
    }
    
    users.push(newUser)
    
    return NextResponse.json(
      { message: 'User created successfully', user: newUser },
      { status: 201 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid JSON body' },
      { status: 400 }
    )
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json()
    const { id, name, email, role } = body
    
    if (!id) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      )
    }
    
    const userIndex = users.findIndex(user => user.id === id)
    
    if (userIndex === -1) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }
    
    users[userIndex] = {
      ...users[userIndex],
      ...(name && { name }),
      ...(email && { email }),
      ...(role && { role })
    }
    
    return NextResponse.json({
      message: 'User updated successfully',
      user: users[userIndex]
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid JSON body' },
      { status: 400 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const id = searchParams.get('id')
  
  if (!id) {
    return NextResponse.json(
      { error: 'User ID is required' },
      { status: 400 }
    )
  }
  
  const userIndex = users.findIndex(user => user.id === parseInt(id, 10))
  
  if (userIndex === -1) {
    return NextResponse.json(
      { error: 'User not found' },
      { status: 404 }
    )
  }
  
  const deletedUser = users.splice(userIndex, 1)[0]
  
  return NextResponse.json({
    message: 'User deleted successfully',
    user: deletedUser
  })
}
