import math

import pytest

from app.safe_eval import UnsafeExpressionError, compile_expression, evaluate_over_range

VALID_EXPRESSIONS = [
    ("sin(x)", lambda x: math.sin(x)),
    ("cos(x)", lambda x: math.cos(x)),
    ("x**2", lambda x: x**2),
    ("x**3 - 4*x + 2", lambda x: x**3 - 4 * x + 2),
    ("sqrt(abs(x))", lambda x: math.sqrt(abs(x))),
    ("exp(x) / 2", lambda x: math.exp(x) / 2),
    ("-x + 1", lambda x: -x + 1),
    ("2 * (x + 1)", lambda x: 2 * (x + 1)),
]

ADVERSARIAL_EXPRESSIONS = [
    "__import__('os').system('dir')",
    "x.__class__",
    "x.__class__.__bases__",
    "open('file.txt').read()",
    "[i for i in range(10)]",
    "(lambda: 1)()",
    "globals()",
    "locals()",
    "eval('1')",
    "exec('pass')",
    "x; import os",
    "getattr(x, '__class__')",
    "x[0]",
    "{1: 2}",
    "1 if x else 2",
]


@pytest.mark.parametrize("expr,fn", VALID_EXPRESSIONS)
def test_valid_expressions_match_reference(expr, fn):
    compiled = compile_expression(expr)
    for sample in (-3.0, -1.0, 0.5, 1.0, 2.5, 7.0):
        if expr.startswith("sqrt") or expr.startswith("exp"):
            pass  # defined for all reals here given abs()/exp()
        assert compiled(sample) == pytest.approx(fn(sample))


@pytest.mark.parametrize("expr", ADVERSARIAL_EXPRESSIONS)
def test_adversarial_expressions_rejected(expr):
    with pytest.raises(UnsafeExpressionError):
        compile_expression(expr)


def test_syntax_error_rejected():
    with pytest.raises(UnsafeExpressionError):
        compile_expression("x +")


def test_unknown_function_rejected():
    with pytest.raises(UnsafeExpressionError):
        compile_expression("foo(x)")


def test_unknown_identifier_rejected():
    with pytest.raises(UnsafeExpressionError):
        compile_expression("y + 1")


def test_evaluate_over_range_basic():
    points = evaluate_over_range("x**2", 0, 2, num_points=5)
    assert len(points) == 5
    assert points[0] == pytest.approx((0, 0))
    assert points[-1][0] == pytest.approx(2)
    assert points[-1][1] == pytest.approx(4)


def test_evaluate_over_range_domain_error_becomes_none():
    points = evaluate_over_range("log(x)", -1, 1, num_points=3)
    ys = [y for _, y in points]
    assert None in ys


def test_endpoint_rejects_adversarial_input(client):
    resp = client.post(
        "/api/graph-plotter/evaluate",
        json={"expression": "__import__('os').system('dir')", "x_min": 0, "x_max": 1},
    )
    assert resp.status_code == 400


def test_endpoint_valid_expression(client):
    resp = client.post(
        "/api/graph-plotter/evaluate",
        json={"expression": "x**2", "x_min": 0, "x_max": 2, "num_points": 5},
    )
    assert resp.status_code == 200
    data = resp.json()
    assert len(data["points"]) == 5
    assert data["points"][-1]["y"] == pytest.approx(4)


def test_endpoint_rejects_bad_range(client):
    resp = client.post(
        "/api/graph-plotter/evaluate",
        json={"expression": "x", "x_min": 5, "x_max": 1},
    )
    assert resp.status_code == 400
