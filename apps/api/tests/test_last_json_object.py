import pytest
from app.routers.resources import _last_json_object


@pytest.mark.parametrize(
    ("text", "expected"),
    [
        ('not json\n{"ok": true}', {"ok": True}),
        ('{"ok": true}\ndone', {"ok": True}),
        ('{"a": 1}\n{"a": 2}\n\n', {"a": 2}),
        ('{"a": 1}\n[1]', {"a": 1}),
        ("", {}),
        ('{"a": 1', {}),
    ],
)
def test_last_json_object(text: str, expected: dict[str, object]) -> None:
    assert _last_json_object(text) == expected
