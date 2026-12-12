export function authorizeModification(req, res, next) {
  const { role, id } = req.user;

  const isParent = role === "parent";
  const isChildOnOwnList =
    role === "child" && String(req.params.userId) === String(id);

  if (!isParent && !isChildOnOwnList) {
    return res.status(403).json({ error: "Access denied" });
  }

  next();
}
