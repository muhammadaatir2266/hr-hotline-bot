# API Specification for Phase 2 Backend Integration

This document specifies the exact API contract expected by the frontend.

## Base URL

```
Development: http://localhost:8000/api/v1
Production: https://api.yourdomain.com/api/v1
```

Set via environment variable:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

---

## Authentication

All requests should include JWT token (if auth is implemented):

```
Authorization: Bearer <token>
```

Frontend will add this header automatically once auth is implemented.

---

## Endpoints

### 1. Chat

#### POST /chat

Send a message and get AI response.

**Request:**
```json
{
  "tenant_id": "acme",
  "user": {
    "id": "u_123",
    "role": "employee",
    "email": "jane@acme.com"
  },
  "message": "How many PTO days do I get?",
  "channel": "web",
  "conversation_id": "conv_abc123"  // Optional, for continuing conversation
}
```

**Response:**
```json
{
  "conversation_id": "conv_abc123",
  "reply": "Full-time employees accrue **15 days** per year. Part-time employees accrue PTO on a pro-rated basis.",
  "citations": [
    {
      "doc_id": "d_45",
      "title": "PTO Policy v3",
      "last_updated": "2025-01-05"
    }
  ],
  "confidence": 0.92,
  "actions": [
    {
      "type": "open_ticket",
      "suggested": false,
      "label": "Talk to HR"
    }
  ],
  "handoff": false
}
```

**Status Codes:**
- `200` - Success
- `400` - Invalid request
- `401` - Unauthorized
- `500` - Server error

---

### 2. Documents

#### GET /docs

Get all documents for a tenant.

**Query Parameters:**
- `tenant_id` (required): Tenant identifier

**Request:**
```
GET /docs?tenant_id=acme
```

**Response:**
```json
[
  {
    "id": "d_45",
    "tenant_id": "acme",
    "title": "PTO Policy v3",
    "audience": "all",
    "version": "3.0",
    "last_updated": "2025-01-05",
    "effective_start": "2025-01-01",
    "effective_end": null,
    "source_uri": "s3://acme-kb/pto-policy-v3.pdf",
    "status": "live",
    "chunk_count": 24
  }
]
```

**Status Codes:**
- `200` - Success
- `401` - Unauthorized
- `500` - Server error

---

#### POST /docs/upload

Upload a new document.

**Request:**
```
Content-Type: multipart/form-data

Fields:
- file: <binary file data>
- tenant_id: "acme"
- audience: "all" | "manager"
- effective_start: "2025-01-01" (optional)
- effective_end: "2025-12-31" (optional)
```

**Response:**
```json
{
  "id": "d_123",
  "tenant_id": "acme",
  "title": "New Policy.pdf",
  "audience": "all",
  "version": "1.0",
  "last_updated": "2025-11-22",
  "source_uri": "s3://acme-kb/new-policy.pdf",
  "status": "parsing",
  "chunk_count": 0
}
```

**Status Codes:**
- `201` - Created
- `400` - Invalid file or parameters
- `401` - Unauthorized
- `413` - File too large
- `500` - Server error

---

#### DELETE /docs/{doc_id}

Delete a document.

**Request:**
```
DELETE /docs/d_45
```

**Response:**
```json
{
  "success": true,
  "message": "Document deleted successfully"
}
```

**Status Codes:**
- `200` - Success
- `404` - Document not found
- `401` - Unauthorized
- `500` - Server error

---

### 3. FAQs

#### GET /faqs

Get all FAQs for a tenant.

**Query Parameters:**
- `tenant_id` (required): Tenant identifier

**Request:**
```
GET /faqs?tenant_id=acme
```

**Response:**
```json
[
  {
    "id": "faq_1",
    "tenant_id": "acme",
    "question": "How many PTO days do I get?",
    "answer_md": "Full-time employees accrue **15 days** per year.",
    "tags": ["pto", "time-off", "vacation"],
    "synonyms": ["vacation days", "paid time off"],
    "created_at": "2024-10-01T10:00:00Z",
    "updated_at": "2024-10-01T10:00:00Z"
  }
]
```

**Status Codes:**
- `200` - Success
- `401` - Unauthorized
- `500` - Server error

---

#### POST /faqs

Create a new FAQ.

**Request:**
```json
{
  "tenant_id": "acme",
  "question": "What is the dress code?",
  "answer_md": "Business casual is the standard dress code.",
  "tags": ["dress-code", "policy"],
  "synonyms": ["attire", "clothing policy"]
}
```

**Response:**
```json
{
  "id": "faq_123",
  "tenant_id": "acme",
  "question": "What is the dress code?",
  "answer_md": "Business casual is the standard dress code.",
  "tags": ["dress-code", "policy"],
  "synonyms": ["attire", "clothing policy"],
  "created_at": "2025-11-22T10:00:00Z",
  "updated_at": "2025-11-22T10:00:00Z"
}
```

**Status Codes:**
- `201` - Created
- `400` - Invalid request
- `401` - Unauthorized
- `500` - Server error

---

#### PUT /faqs/{faq_id}

Update an existing FAQ.

**Request:**
```json
{
  "question": "What is the dress code?",
  "answer_md": "Business casual is the standard. Jeans allowed on Fridays.",
  "tags": ["dress-code", "policy", "casual-friday"],
  "synonyms": ["attire", "clothing policy"]
}
```

**Response:**
```json
{
  "id": "faq_123",
  "tenant_id": "acme",
  "question": "What is the dress code?",
  "answer_md": "Business casual is the standard. Jeans allowed on Fridays.",
  "tags": ["dress-code", "policy", "casual-friday"],
  "synonyms": ["attire", "clothing policy"],
  "created_at": "2025-11-22T10:00:00Z",
  "updated_at": "2025-11-22T15:30:00Z"
}
```

**Status Codes:**
- `200` - Success
- `404` - FAQ not found
- `400` - Invalid request
- `401` - Unauthorized
- `500` - Server error

---

#### DELETE /faqs/{faq_id}

Delete an FAQ.

**Request:**
```
DELETE /faqs/faq_123
```

**Response:**
```json
{
  "success": true,
  "message": "FAQ deleted successfully"
}
```

**Status Codes:**
- `200` - Success
- `404` - FAQ not found
- `401` - Unauthorized
- `500` - Server error

---

### 4. Tickets

#### GET /tickets

Get all tickets for a tenant.

**Query Parameters:**
- `tenant_id` (required): Tenant identifier
- `status` (optional): Filter by status (open, in_progress, resolved, closed)

**Request:**
```
GET /tickets?tenant_id=acme&status=open
```

**Response:**
```json
[
  {
    "id": "ZEND-123",
    "tenant_id": "acme",
    "external_ref": "ZEND-123",
    "case_type": "payroll_issue",
    "severity": "P1",
    "status": "in_progress",
    "user": {
      "id": "u_123",
      "email": "jane@acme.com"
    },
    "subject": "Paycheck discrepancy",
    "context": {
      "intent": "payroll",
      "confidence": 0.41,
      "policy_hits": ["PTO Policy v3"]
    },
    "created_at": "2025-11-20T14:30:00Z",
    "updated_at": "2025-11-21T09:15:00Z"
  }
]
```

**Status Codes:**
- `200` - Success
- `401` - Unauthorized
- `500` - Server error

---

#### GET /tickets/{ticket_id}

Get ticket details including transcript.

**Request:**
```
GET /tickets/ZEND-123
```

**Response:**
```json
{
  "id": "ZEND-123",
  "tenant_id": "acme",
  "external_ref": "ZEND-123",
  "case_type": "payroll_issue",
  "severity": "P1",
  "status": "in_progress",
  "user": {
    "id": "u_123",
    "email": "jane@acme.com"
  },
  "subject": "Paycheck discrepancy",
  "transcript": [
    {
      "id": "msg_1",
      "conversation_id": "conv_1",
      "role": "user",
      "content": "My paycheck is missing overtime hours",
      "created_at": "2025-11-20T14:30:00Z"
    },
    {
      "id": "msg_2",
      "conversation_id": "conv_1",
      "role": "assistant",
      "content": "I understand this is urgent. Let me escalate this to payroll.",
      "created_at": "2025-11-20T14:30:05Z"
    }
  ],
  "context": {
    "intent": "payroll",
    "confidence": 0.41,
    "policy_hits": ["PTO Policy v3"]
  },
  "created_at": "2025-11-20T14:30:00Z",
  "updated_at": "2025-11-21T09:15:00Z"
}
```

**Status Codes:**
- `200` - Success
- `404` - Ticket not found
- `401` - Unauthorized
- `500` - Server error

---

#### POST /tickets

Create a new ticket (escalation).

**Request:**
```json
{
  "tenant_id": "acme",
  "user": {
    "id": "u_123",
    "email": "jane@acme.com"
  },
  "subject": "Question about benefits",
  "case_type": "benefits_question",
  "severity": "P3",
  "transcript": [
    {
      "role": "user",
      "content": "How do I change my health insurance?",
      "created_at": "2025-11-22T10:00:00Z"
    },
    {
      "role": "assistant",
      "content": "Let me connect you with HR for personalized assistance.",
      "created_at": "2025-11-22T10:00:03Z"
    }
  ],
  "context": {
    "intent": "benefits",
    "confidence": 0.65,
    "policy_hits": ["Benefits Summary 2025"]
  }
}
```

**Response:**
```json
{
  "id": "ZEND-456",
  "tenant_id": "acme",
  "external_ref": "ZEND-456",
  "case_type": "benefits_question",
  "severity": "P3",
  "status": "open",
  "user": {
    "id": "u_123",
    "email": "jane@acme.com"
  },
  "subject": "Question about benefits",
  "created_at": "2025-11-22T10:00:10Z"
}
```

**Status Codes:**
- `201` - Created
- `400` - Invalid request
- `401` - Unauthorized
- `500` - Server error

---

## Error Response Format

All errors should follow this format:

```json
{
  "error": {
    "code": "INVALID_REQUEST",
    "message": "The tenant_id field is required",
    "details": {
      "field": "tenant_id",
      "reason": "missing"
    }
  }
}
```

**Common Error Codes:**
- `INVALID_REQUEST` - Bad request data
- `UNAUTHORIZED` - Missing or invalid auth token
- `NOT_FOUND` - Resource not found
- `RATE_LIMIT_EXCEEDED` - Too many requests
- `INTERNAL_ERROR` - Server error

---

## CORS Configuration

Backend should allow requests from frontend domain:

```python
# FastAPI example
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://yourdomain.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

## Rate Limiting

Recommended limits:
- Chat: 60 requests/minute per user
- Documents: 10 uploads/hour per tenant
- FAQs: 100 requests/minute per tenant
- Tickets: 30 requests/minute per user

---

## Webhooks (Optional)

For real-time updates, backend can send webhooks:

### Ticket Status Changed
```json
{
  "event": "ticket.status_changed",
  "ticket_id": "ZEND-123",
  "old_status": "open",
  "new_status": "in_progress",
  "timestamp": "2025-11-22T10:00:00Z"
}
```

### Document Indexed
```json
{
  "event": "document.indexed",
  "doc_id": "d_123",
  "status": "live",
  "chunk_count": 42,
  "timestamp": "2025-11-22T10:00:00Z"
}
```

---

## Testing

### Sample cURL Commands

**Chat:**
```bash
curl -X POST http://localhost:8000/api/v1/chat \
  -H "Content-Type: application/json" \
  -d '{
    "tenant_id": "acme",
    "user": {"id": "u_123", "role": "employee", "email": "test@acme.com"},
    "message": "How many PTO days?",
    "channel": "web"
  }'
```

**Get Documents:**
```bash
curl http://localhost:8000/api/v1/docs?tenant_id=acme
```

**Create FAQ:**
```bash
curl -X POST http://localhost:8000/api/v1/faqs \
  -H "Content-Type: application/json" \
  -d '{
    "tenant_id": "acme",
    "question": "Test question?",
    "answer_md": "Test answer",
    "tags": ["test"]
  }'
```

---

## Implementation Checklist

Backend developer should implement:

- [ ] All endpoints listed above
- [ ] Request validation
- [ ] Error handling with consistent format
- [ ] CORS configuration
- [ ] Rate limiting
- [ ] Logging (with PII redaction)
- [ ] Health check endpoint (`GET /health`)
- [ ] API documentation (OpenAPI/Swagger)

---

## Frontend Integration

Once backend is ready:

1. Update `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

2. Update `lib/api-client.ts` to use real API calls instead of mock data

3. Test all flows:
   - Chat conversation
   - Document upload
   - FAQ management
   - Ticket creation

---

**Questions?** Contact the frontend developer or refer to `PHASE1_HANDOVER.md`

