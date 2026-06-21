"""Safe evaluator for user-supplied math expressions (Graph Plotter module).

Never use eval()/exec() on raw user input. This walks a parsed AST and only
permits a closed whitelist of nodes: numeric literals, the variable name
"x", arithmetic binary/unary operators, and calls to a fixed set of math
functions. Anything else (attribute access, comprehensions, lambdas,
subscripts, arbitrary names/calls) is rejected by default.
"""

import ast
import math
import operator
from collections.abc import Callable

ALLOWED_FUNCS: dict[str, Callable[[float], float]] = {
    "sin": math.sin,
    "cos": math.cos,
    "tan": math.tan,
    "exp": math.exp,
    "log": math.log,
    "sqrt": math.sqrt,
    "abs": abs,
}

ALLOWED_BINOPS = {
    ast.Add: operator.add,
    ast.Sub: operator.sub,
    ast.Mult: operator.mul,
    ast.Div: operator.truediv,
    ast.Pow: operator.pow,
}

ALLOWED_UNARYOPS = {ast.USub: operator.neg, ast.UAdd: operator.pos}


class UnsafeExpressionError(ValueError):
    pass


def _eval_node(node: ast.AST, x_value: float) -> float:
    if isinstance(node, ast.Expression):
        return _eval_node(node.body, x_value)
    if isinstance(node, ast.Constant):
        if isinstance(node.value, bool) or not isinstance(node.value, (int, float)):
            raise UnsafeExpressionError(f"Disallowed constant: {node.value!r}")
        return float(node.value)
    if isinstance(node, ast.Name):
        if node.id == "x":
            return x_value
        raise UnsafeExpressionError(f"Unknown identifier: {node.id}")
    if isinstance(node, ast.BinOp) and type(node.op) in ALLOWED_BINOPS:
        left = _eval_node(node.left, x_value)
        right = _eval_node(node.right, x_value)
        return ALLOWED_BINOPS[type(node.op)](left, right)
    if isinstance(node, ast.UnaryOp) and type(node.op) in ALLOWED_UNARYOPS:
        return ALLOWED_UNARYOPS[type(node.op)](_eval_node(node.operand, x_value))
    if isinstance(node, ast.Call):
        if node.keywords or not isinstance(node.func, ast.Name):
            raise UnsafeExpressionError("Disallowed function call")
        if node.func.id not in ALLOWED_FUNCS:
            raise UnsafeExpressionError(f"Disallowed function: {node.func.id}")
        args = [_eval_node(arg, x_value) for arg in node.args]
        return float(ALLOWED_FUNCS[node.func.id](*args))
    raise UnsafeExpressionError(f"Disallowed expression element: {type(node).__name__}")


def compile_expression(expression: str) -> Callable[[float], float]:
    try:
        tree = ast.parse(expression, mode="eval")
    except SyntaxError as e:
        raise UnsafeExpressionError(f"Invalid syntax: {e}") from e

    # Fail fast on disallowed nodes before doing a full range sweep. A domain
    # error at x=0 (e.g. log(x)) doesn't mean the expression is unsafe, only
    # that x=0 isn't in its domain, so only UnsafeExpressionError propagates here.
    try:
        _eval_node(tree, 0.0)
    except UnsafeExpressionError:
        raise
    except (ValueError, ZeroDivisionError, OverflowError):
        pass
    return lambda x_value: _eval_node(tree, x_value)


def evaluate_over_range(
    expression: str, x_min: float, x_max: float, num_points: int = 200
) -> list[tuple[float, float | None]]:
    if num_points < 2:
        raise ValueError("num_points must be at least 2")
    fn = compile_expression(expression)
    step = (x_max - x_min) / (num_points - 1)
    points: list[tuple[float, float | None]] = []
    for i in range(num_points):
        x_value = x_min + step * i
        try:
            y_value = fn(x_value)
            if not math.isfinite(y_value):
                y_value = None
        except (ValueError, ZeroDivisionError, OverflowError):
            y_value = None
        points.append((x_value, y_value))
    return points
