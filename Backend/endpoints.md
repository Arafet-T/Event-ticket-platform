# Organizer

### Create Event
POST /api/events
* Request Body : Event

### List Events
GET /api/events

### Retrieve Event
GET /api/events/{event_id}

### Update Event
PUT /api/events/{event_id}
* Request Body : Event

### Delete Event
DELETE /api/events/{event_id}

### List Ticket Validations
GET /api/events/{event_id}/ticket-validations

### List Ticket Sales For an Event
GET /api/events/{event_id}/tickets

### Retrieve Ticket Sale
GET /api/events/{event_id}/tickets/{ticket_id}

### Partial Update for a Ticket
PATCH /api/events/{event_id}/tickets
* Request Body : Partial Ticket (We just want to update the status)

### List Ticket Types for an event
GET /api/events/{event_id}/ticket-types

### Retrieve Ticket Type for an event
GET /api/events/{event_id}/ticket-types/{ticket-type_id}

### Delete Ticket Type of an event
DELETE /api/events/{event_id}/ticket-types/{ticket-type_id}

### Partial Update for Ticket type
PATCH /api/events/{event_id}/ticket-types/{ticket-type_id}
* Request body : Partial Ticket Type (we don't want to change the price of the ticket type)


# Attendee

### Search Published Events
GET /api/published-events

### Retrieve Published Event
GET /api/published-event/{published-event_id}

### Purchase Ticket
=> External API (Stripe)

### List Tickets (for user)
GET /api/tickets

### Retrieve Ticket (for user)
GET /api/tickets/{ticket_id}

### Retrieve Ticket QR Code
GET /api/tickets/{ticket_id}/qr-codes


# Staff Member

### List Events (already done)

### Validate a Ticket
POST /api/events/{event_id}/ticket-validations