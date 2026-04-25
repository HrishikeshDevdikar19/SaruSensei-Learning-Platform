const { db } = require('../config/firebase');

exports.getDashboard = async (req, res, next) => {
  try {
    const uid = req.user.uid;
    const progressDoc = await db.collection('progress').doc(uid).get();
    let progress = null;

    if (progressDoc.exists) {
      progress = progressDoc.data();
    } else {
      progress = { userId: uid, topic: null, level: 1, xp: 0, currentStage: 'learn' };
      await db.collection('progress').doc(uid).set(progress);
    }

    // Real system would fetch from 'badges' collection, mocking here for visual
    const badges = [
      { id: 1, name: "First Steps 🐒", earnedAt: new Date().toISOString() }
    ];

    res.json({ user: req.user, progress, badges });
  } catch (error) {
    console.error("Dashboard error:", error);
    next(error);
  }
};

exports.updateProgress = async (req, res, next) => {
  try {
    const uid = req.user.uid;
    const updates = req.body;
    await db.collection('progress').doc(uid).set(updates, { merge: true });
    res.json({ success: true });
  } catch (error) {
    console.error("Update progress error:", error);
    next(error);
  }
};

exports.logout = async (req, res, next) => {
  try {
    // Firebase JWT is stateless client-side.
    // This endpoint exists to fulfill the user's explicit request for a backend logout API.
    // In an enterprise system, you might revoke refresh tokens here:
    // await admin.auth().revokeRefreshTokens(req.user.uid);
    
    console.log(`User ${req.user.uid} logged out from API.`);
    res.json({ success: true, message: "Logged out successfully." });
  } catch (error) {
    console.error("Logout error:", error);
    next(error);
  }
};
