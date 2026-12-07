"""Single source of sample widget data for the visual board."""

SAMPLES = [
    {"type": "stat", "title": "Revenue this month", "label": "Revenue", "value": "$184,234", "delta": "+12% vs last year", "tone": "good"},
    {"type": "chart", "title": "Revenue, last 5 months", "series": [{"label": "Jan", "value": "128"}, {"label": "Feb", "value": "142"}, {"label": "Mar", "value": "136"}, {"label": "Apr", "value": "151"}, {"label": "May", "value": "163"}]},
    {"type": "table", "title": "Deals needing attention", "rows": [{"title": "Northwind", "detail": "Proposal overdue"}, {"title": "Acme", "detail": "No reply for 8 days"}]},
    {"type": "rows", "title": "Inbox", "rows": [{"title": "3 replies", "detail": "Waiting for you", "meta": "Today"}]},
    {"type": "timeline", "title": "Today", "rows": [{"label": "09:30", "value": "Team standup"}, {"label": "14:00", "value": "Client review"}]},
    {"type": "meter", "title": "Monthly goal", "label": "Revenue", "value": "72", "hint": "$184k of $255k"},
    {"type": "person", "title": "Customer", "name": "Morgan Lee", "role": "Northwind Operations", "hint": "Last active today"},
    {"type": "chips", "title": "Priorities", "rows": [{"label": "Revenue"}, {"label": "Retention"}, {"label": "Support"}]},
    {"type": "text", "title": "Summary", "text": "Two high-value deals moved into proposal review."},
    {"type": "facts", "title": "System status", "rows": [{"label": "Uptime", "value": "99.98%"}, {"label": "Errors", "value": "3"}]},
]
