# Scoreboard Update Module Specification

## Overview

This module is responsible for handling score updates on the backend application server. It will receive API calls triggered by a user action on the frontend and process the score update accordingly.

## Features

- Accept score update requests from the frontend.
- Update the user's score in the database.
- Return updated top 10 leaderboard.
- Support real-time leaderboard updates via WebSocket (optional).
- Implement security measures to prevent unauthorized access or score manipulation.

---

## API Specification

### `POST /api/score/update`

**Description:**
Receives a score update request and updates the user's score accordingly.

**Request Body:**

```json
{
  "user_id": "string",
  "score_delta": "number",
  "auth_token": "string"
}
```

**Response:**

```json
{
  "success": true,
  "message": "Score updated successfully",
  "leaderboard": [
    {
      "user_id": "string",
      "score": "number"
    },
    ...
  ]
}
```

**Status Codes:**

- `200 OK`: Update successful
- `400 Bad Request`: Invalid payload
- `401 Unauthorized`: Invalid or missing token
- `500 Internal Server Error`: Something went wrong

---

## Flow of Execution

```plaintext
[User Completes Action]
        |
        V
[Frontend triggers API call to /api/score/update]
        |
        V
[API Server validates auth_token and payload]
        |
        V
[Update score in database]
        |
        V
[Recalculate top 10 users]
        |
        V
[Update top 10 user to Redis]
        |
        v
[Use websocket to push this list to frontend]
        |
        V
[Frontend updates UI in real-time]
```

---

## Security Considerations

- **Token Authentication:** Every request must include a valid authentication token (`auth_token`).
- **Rate Limiting:** Prevent abuse by limiting the number of update requests per user/IP.
- **Validation:** Ensure `score_delta` is within an acceptable range.
- **Audit Logging:** Log every score change for review or rollback if needed.

---

## Suggestions for Improvement

- **WebSocket Integration:** Implement a WebSocket service to broadcast leaderboard changes to all connected clients in real-time.
- **Score History:** Maintain a history of user scores for analytics or rollback.
- **Admin Interface:** Allow administrators to monitor or reset scores.
- **Caching Layer:** Use Redis or similar service to cache top 10 leaderboard for performance.
- **Message queue:** Decouple score update and broadcast processes
- **Unittest:** Ensure robustness of scoring logic.

---

## Dependencies

- Node.js (It's suitable for realtime application)
- Database (PostgreSQL, MongoDB)
- Redis (It's very fast to read data)
- WebSocket (Push data in realtime)
- Kafka or Rabbit MQ ()

---

## Notes

- This module should be stateless and horizontally scalable.
- Authentication service must be integrated for `auth_token` verification.