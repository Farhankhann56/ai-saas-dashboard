/**
 * Every controller imports these instead of calling res.json() directly,
 * so the response envelope never drifts between routes.
 */
export const apiResponse = {
  ok(res, data = null, message = 'OK') {
    return res.status(200).json({ success: true, data, message });
  },
  created(res, data = null, message = 'Created') {
    return res.status(201).json({ success: true, data, message });
  },
  noContent(res, message = 'Deleted') {
    return res.status(200).json({ success: true, data: null, message });
  },
};
