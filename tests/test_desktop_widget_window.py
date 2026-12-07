from desktop_app.widget_window import board_cards


def test_floating_board_view_model_reads_validated_blocks():
    cards = board_cards({
        "widgets": [{
            "id": "w1",
            "widget": {"type": "stat", "title": "Revenue"},
            "blocks": [{
                "type": "value",
                "title": "Revenue",
                "label": "Revenue",
                "value": "$184,234",
                "delta": "+12% vs last year",
                "tone": "good",
                "meta": {"source": "Stripe", "source_time": "10:00"},
            }],
        }],
    })
    assert len(cards) == 1
    assert cards[0]["id"] == "w1"
    assert cards[0]["value"] == "$184,234"
    assert cards[0]["meta"]["source"] == "Stripe"


def test_floating_board_ignores_malformed_cards():
    assert board_cards({"widgets": [None, "bad", {"widget": {}, "blocks": []}]}) == [
        {
            "id": "",
            "title": "Widget",
            "type": "",
            "label": "",
            "value": "",
            "delta": "",
            "hint": "",
            "tone": "neutral",
            "rows": [],
            "series": [],
            "meta": {},
            "blocks": [],
        }
    ]
