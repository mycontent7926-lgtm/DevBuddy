export type JsonResult<T = unknown> =
  | { success: true; value: T }
  | { success: false; error: string };

export function parseJson(source: string): JsonResult {
  if (!source.trim()) {
    return { success: false, error: "Enter JSON to continue." };
  }

  try {
    return { success: true, value: JSON.parse(source) as unknown };
  } catch (error) {
    if (error instanceof SyntaxError) {
      return { success: false, error: `Invalid JSON: ${error.message}` };
    }

    throw error;
  }
}

export function formatJson(source: string): JsonResult<string> {
  const parsed = parseJson(source);
  if (!parsed.success) return parsed;

  return { success: true, value: JSON.stringify(parsed.value, null, 2)! };
}

export function minifyJson(source: string): JsonResult<string> {
  const parsed = parseJson(source);
  if (!parsed.success) return parsed;

  return { success: true, value: JSON.stringify(parsed.value)! };
}
