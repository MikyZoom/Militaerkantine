import { MongoClient } from 'mongodb'
import { v4 as uuidv4 } from 'uuid'
import { NextResponse } from 'next/server'

// MongoDB connection
let client
let db

async function connectToMongo() {
  if (!client) {
    client = new MongoClient(process.env.MONGO_URL)
    await client.connect()
    db = client.db(process.env.DB_NAME)
  }
  return db
}

// Helper function to handle CORS
function handleCORS(response) {
  response.headers.set('Access-Control-Allow-Origin', process.env.CORS_ORIGINS || '*')
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  response.headers.set('Access-Control-Allow-Credentials', 'true')
  return response
}

// OPTIONS handler for CORS
export async function OPTIONS() {
  return handleCORS(new NextResponse(null, { status: 200 }))
}

// Route handler function
async function handleRoute(request, { params }) {
  const { path = [] } = params
  const route = `/${path.join('/')}`
  const method = request.method

  try {
    const db = await connectToMongo()

    // Root endpoint - GET /api/root (since /api/ is not accessible with catch-all)
    if (route === '/root' && method === 'GET') {
      return handleCORS(NextResponse.json({ message: "Hello World" }))
    }
    // Root endpoint - GET /api/root (since /api/ is not accessible with catch-all)
    if (route === '/' && method === 'GET') {
      return handleCORS(NextResponse.json({ message: "Hello World" }))
    }

    // Status endpoints - POST /api/status
    if (route === '/status' && method === 'POST') {
      const body = await request.json()
      
      if (!body.client_name) {
        return handleCORS(NextResponse.json(
          { error: "client_name is required" }, 
          { status: 400 }
        ))
      }

      const statusObj = {
        id: uuidv4(),
        client_name: body.client_name,
        timestamp: new Date()
      }

      await db.collection('status_checks').insertOne(statusObj)
      return handleCORS(NextResponse.json(statusObj))
    }

    // Status endpoints - GET /api/status
    if (route === '/status' && method === 'GET') {
      const statusChecks = await db.collection('status_checks')
        .find({})
        .limit(1000)
        .toArray()

      // Remove MongoDB's _id field from response
      const cleanedStatusChecks = statusChecks.map(({ _id, ...rest }) => rest)
      
      return handleCORS(NextResponse.json(cleanedStatusChecks))
    }

    // Restaurant Reservation - POST /api/contact/restaurant
    if (route === '/contact/restaurant' && method === 'POST') {
      const body = await request.json()
      const reservation = {
        id: uuidv4(),
        ...body,
        type: 'restaurant',
        createdAt: new Date(),
        status: 'pending'
      }
      await db.collection('restaurant_reservations').insertOne(reservation)
      return handleCORS(NextResponse.json({
        success: true,
        message: 'Restaurant reservation received',
        id: reservation.id
      }))
    }

    // Hotel Inquiry - POST /api/contact/hotel
    if (route === '/contact/hotel' && method === 'POST') {
      const body = await request.json()
      const inquiry = {
        id: uuidv4(),
        ...body,
        type: 'hotel',
        createdAt: new Date(),
        status: 'pending'
      }
      await db.collection('hotel_inquiries').insertOne(inquiry)
      return handleCORS(NextResponse.json({
        success: true,
        message: 'Hotel inquiry received',
        id: inquiry.id
      }))
    }

    // Event Inquiry - POST /api/contact/event
    if (route === '/contact/event' && method === 'POST') {
      const body = await request.json()
      const inquiry = {
        id: uuidv4(),
        ...body,
        type: 'event',
        createdAt: new Date(),
        status: 'pending'
      }
      await db.collection('event_inquiries').insertOne(inquiry)
      return handleCORS(NextResponse.json({
        success: true,
        message: 'Event inquiry received',
        id: inquiry.id
      }))
    }

    // Meeting Inquiry - POST /api/contact/meeting
    if (route === '/contact/meeting' && method === 'POST') {
      const body = await request.json()
      const inquiry = {
        id: uuidv4(),
        ...body,
        type: 'meeting',
        createdAt: new Date(),
        status: 'pending'
      }
      await db.collection('meeting_inquiries').insertOne(inquiry)
      return handleCORS(NextResponse.json({
        success: true,
        message: 'Meeting inquiry received',
        id: inquiry.id
      }))
    }

    // Newsletter Subscription - POST /api/newsletter
    if (route === '/newsletter' && method === 'POST') {
      const body = await request.json()
      const existingSubscriber = await db.collection('newsletter_subscribers').findOne({ email: body.email })
      
      if (existingSubscriber) {
        return handleCORS(NextResponse.json({
          success: false,
          message: 'Email already subscribed'
        }, { status: 400 }))
      }
      
      const subscriber = {
        id: uuidv4(),
        ...body,
        subscribedAt: new Date(),
        active: true
      }
      await db.collection('newsletter_subscribers').insertOne(subscriber)
      return handleCORS(NextResponse.json({
        success: true,
        message: 'Newsletter subscription successful',
        id: subscriber.id
      }))
    }

    // Route not found
    return handleCORS(NextResponse.json(
      { error: `Route ${route} not found` }, 
      { status: 404 }
    ))

  } catch (error) {
    console.error('API Error:', error)
    return handleCORS(NextResponse.json(
      { error: "Internal server error" }, 
      { status: 500 }
    ))
  }
}

// Export all HTTP methods
export const GET = handleRoute
export const POST = handleRoute
export const PUT = handleRoute
export const DELETE = handleRoute
export const PATCH = handleRoute