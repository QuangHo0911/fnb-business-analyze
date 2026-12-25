"""Zero-dependency JSON Schema Draft 2020-12 subset validator (Python stdlib only).

Supports: type, const, enum, required, properties, additionalProperties,
items, minItems, maxItems, minLength, maxLength, pattern, minimum, maximum.
"""
import math
import re


def _matches_type(data, expected: str) -> bool:
    if expected == "null":
        return data is None
    if expected == "boolean":
        return isinstance(data, bool)
    if expected == "integer":
        return isinstance(data, int) and not isinstance(data, bool)
    if expected == "number":
        return isinstance(data, (int, float)) and not isinstance(data, bool) and not math.isnan(data)
    if expected == "string":
        return isinstance(data, str)
    if expected == "array":
        return isinstance(data, list)
    if expected == "object":
        return isinstance(data, dict)
    return True


def validate_schema(data, schema, path_label: str = "$") -> list[str]:
    errors: list[str] = []
    if not isinstance(schema, dict):
        return errors

    if "const" in schema:
        expected = schema["const"]
        same_type = type(data) is type(expected)
        if not (same_type and data == expected):
            errors.append(f"{path_label}: expected constant {expected!r}, got {data!r}")
            return errors

    if "enum" in schema and isinstance(schema["enum"], list):
        matched = any(type(data) is type(e) and data == e for e in schema["enum"])
        if not matched:
            errors.append(f"{path_label}: value {data!r} not in enum {schema['enum']!r}")
            return errors

    if "type" in schema:
        allowed = schema["type"] if isinstance(schema["type"], list) else [schema["type"]]
        if not any(_matches_type(data, t) for t in allowed):
            errors.append(f"{path_label}: expected type {'|'.join(allowed)}, got {type(data).__name__}")
            return errors

    if isinstance(data, str):
        if "minLength" in schema and len(data.strip()) < schema["minLength"]:
            errors.append(f"{path_label}: trimmed string length {len(data.strip())} < minLength {schema['minLength']}")
        if "maxLength" in schema and len(data) > schema["maxLength"]:
            errors.append(f"{path_label}: string length {len(data)} > maxLength {schema['maxLength']}")
        if "pattern" in schema and isinstance(schema["pattern"], str):
            if re.search(schema["pattern"], data) is None:
                errors.append(f"{path_label}: string {data!r} does not match pattern {schema['pattern']!r}")

    if isinstance(data, (int, float)) and not isinstance(data, bool) and not math.isnan(data):
        if "minimum" in schema and data < schema["minimum"]:
            errors.append(f"{path_label}: value {data} < minimum {schema['minimum']}")
        if "maximum" in schema and data > schema["maximum"]:
            errors.append(f"{path_label}: value {data} > maximum {schema['maximum']}")

    if isinstance(data, list):
        if "minItems" in schema and len(data) < schema["minItems"]:
            errors.append(f"{path_label}: array length {len(data)} < minItems {schema['minItems']}")
        if "maxItems" in schema and len(data) > schema["maxItems"]:
            errors.append(f"{path_label}: array length {len(data)} > maxItems {schema['maxItems']}")
        if isinstance(schema.get("items"), dict):
            for idx, item in enumerate(data):
                errors.extend(validate_schema(item, schema["items"], f"{path_label}[{idx}]"))

    if isinstance(data, dict):
        for req_key in schema.get("required", []):
            if req_key not in data or data[req_key] is None:
                errors.append(f'{path_label}: missing required property "{req_key}"')
        props = schema.get("properties", {}) if isinstance(schema.get("properties"), dict) else {}
        for k, prop_schema in props.items():
            if k in data and data[k] is not None:
                errors.extend(validate_schema(data[k], prop_schema, f"{path_label}.{k}"))
        add_props = schema.get("additionalProperties", True)
        if add_props is False:
            for k in data:
                if k not in props:
                    errors.append(f'{path_label}: unexpected property "{k}"')
        elif isinstance(add_props, dict):
            for k, v in data.items():
                if k not in props:
                    errors.extend(validate_schema(v, add_props, f"{path_label}.{k}"))

    return errors
