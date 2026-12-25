/**
 * Zero-dependency JSON Schema Draft 2020-12 subset validator (Node stdlib only).
 * Supports: type, const, enum, required, properties, additionalProperties,
 * items, minItems, maxItems, minLength, maxLength, pattern, minimum, maximum.
 */
export function validateSchema(data, schema, pathLabel = '$') {
  const errors = [];
  if (!schema || typeof schema !== 'object') return errors;

  if ('const' in schema) {
    if (data !== schema.const) {
      errors.push(`${pathLabel}: expected constant ${JSON.stringify(schema.const)}, got ${JSON.stringify(data)}`);
      return errors;
    }
  }

  if (Array.isArray(schema.enum)) {
    if (!schema.enum.includes(data)) {
      errors.push(`${pathLabel}: value ${JSON.stringify(data)} not in enum ${JSON.stringify(schema.enum)}`);
      return errors;
    }
  }

  if (schema.type) {
    const allowed = Array.isArray(schema.type) ? schema.type : [schema.type];
    const actualType =
      data === null ? 'null'
        : Array.isArray(data) ? 'array'
        : typeof data === 'number' ? (Number.isInteger(data) ? 'integer' : 'number')
        : typeof data;

    const matches = allowed.some(t =>
      t === actualType || (t === 'number' && actualType === 'integer')
    );
    if (!matches) {
      errors.push(`${pathLabel}: expected type ${allowed.join('|')}, got ${actualType}`);
      return errors;
    }
  }

  if (typeof data === 'string') {
    if (typeof schema.minLength === 'number' && data.trim().length < schema.minLength) {
      errors.push(`${pathLabel}: trimmed string length ${data.trim().length} < minLength ${schema.minLength}`);
    }
    if (typeof schema.maxLength === 'number' && data.length > schema.maxLength) {
      errors.push(`${pathLabel}: string length ${data.length} > maxLength ${schema.maxLength}`);
    }
    if (typeof schema.pattern === 'string') {
      const re = new RegExp(schema.pattern);
      if (!re.test(data)) {
        errors.push(`${pathLabel}: string ${JSON.stringify(data)} does not match pattern ${schema.pattern}`);
      }
    }
  }

  if (typeof data === 'number' && !Number.isNaN(data)) {
    if (typeof schema.minimum === 'number' && data < schema.minimum) {
      errors.push(`${pathLabel}: value ${data} < minimum ${schema.minimum}`);
    }
    if (typeof schema.maximum === 'number' && data > schema.maximum) {
      errors.push(`${pathLabel}: value ${data} > maximum ${schema.maximum}`);
    }
  }

  if (Array.isArray(data)) {
    if (typeof schema.minItems === 'number' && data.length < schema.minItems) {
      errors.push(`${pathLabel}: array length ${data.length} < minItems ${schema.minItems}`);
    }
    if (typeof schema.maxItems === 'number' && data.length > schema.maxItems) {
      errors.push(`${pathLabel}: array length ${data.length} > maxItems ${schema.maxItems}`);
    }
    if (schema.items && typeof schema.items === 'object') {
      data.forEach((item, idx) => {
        errors.push(...validateSchema(item, schema.items, `${pathLabel}[${idx}]`));
      });
    }
  }

  if (data !== null && typeof data === 'object' && !Array.isArray(data)) {
    if (Array.isArray(schema.required)) {
      for (const reqKey of schema.required) {
        if (!(reqKey in data) || data[reqKey] === undefined) {
          errors.push(`${pathLabel}: missing required property "${reqKey}"`);
        }
      }
    }
    const props = schema.properties && typeof schema.properties === 'object' ? schema.properties : {};
    for (const [k, propSchema] of Object.entries(props)) {
      if (k in data && data[k] !== undefined) {
        errors.push(...validateSchema(data[k], propSchema, `${pathLabel}.${k}`));
      }
    }
    if (schema.additionalProperties === false) {
      for (const k of Object.keys(data)) {
        if (!(k in props)) {
          errors.push(`${pathLabel}: unexpected property "${k}"`);
        }
      }
    } else if (schema.additionalProperties && typeof schema.additionalProperties === 'object') {
      for (const [k, v] of Object.entries(data)) {
        if (!(k in props)) {
          errors.push(...validateSchema(v, schema.additionalProperties, `${pathLabel}.${k}`));
        }
      }
    }
  }

  return errors;
}
