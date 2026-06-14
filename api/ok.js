export default function handler(req, res) {
  const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress;
  res.setHeader("Content-Type", "text/plain");
  res.send(ip);
}
