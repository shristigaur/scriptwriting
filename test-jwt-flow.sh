#!/bin/bash

echo "=== Testing JWT Authentication Flow ==="
echo ""

# Step 1: Register a new user
echo "1. Registering new user..."
REGISTER_RESPONSE=$(curl -s -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"jwttest","email":"jwttest@test.com","password":"test123"}')

echo "Register Response: $REGISTER_RESPONSE"
echo ""

# Extract token from response
TOKEN=$(echo $REGISTER_RESPONSE | grep -o '"token":"[^"]*' | cut -d'"' -f4)

if [ -z "$TOKEN" ]; then
    echo "❌ Registration failed or user already exists"
    echo ""
    
    # Try login instead
    echo "2. Trying to login..."
    LOGIN_RESPONSE=$(curl -s -X POST http://localhost:5000/api/auth/login \
      -H "Content-Type: application/json" \
      -d '{"email":"jwttest@test.com","password":"test123"}')
    
    echo "Login Response: $LOGIN_RESPONSE"
    echo ""
    
    TOKEN=$(echo $LOGIN_RESPONSE | grep -o '"token":"[^"]*' | cut -d'"' -f4)
fi

if [ -z "$TOKEN" ]; then
    echo "❌ Failed to get JWT token"
    exit 1
fi

echo "✅ JWT Token received: ${TOKEN:0:20}..."
echo ""

# Step 3: Test protected endpoint with JWT
echo "3. Testing protected endpoint with JWT..."
PRACTICE_RESPONSE=$(curl -s -X POST http://localhost:5000/api/practice/submit \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"letter":"A","caseMode":"upper","svgData":"<svg></svg>","score":85}')

echo "Practice Submit Response: $PRACTICE_RESPONSE"
echo ""

# Step 4: Test getting history
echo "4. Testing practice history with JWT..."
HISTORY_RESPONSE=$(curl -s -X GET http://localhost:5000/api/practice/history \
  -H "Authorization: Bearer $TOKEN")

echo "History Response: $HISTORY_RESPONSE"
echo ""

echo "=== JWT Authentication Flow Complete ==="
