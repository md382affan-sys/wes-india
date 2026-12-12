export function jsonError(message, status = 400) {
  return Response.json({ success: false, error: message }, { status });
}

export function jsonSuccess(data, status = 200) {
  return Response.json({ success: true, data }, { status });
}
