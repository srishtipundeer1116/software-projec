import { Router, Request, Response } from 'express';
import Notification from '../models/Notification';

const router = Router();

// GET /api/notifications
router.get('/', async (_req: Request, res: Response): Promise<void> => {
  try {
    const notifications = await Notification.find().sort({ createdAt: -1 });
    res.json({ success: true, data: notifications });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

// PATCH /api/notifications/read-all
router.patch('/read-all', async (_req: Request, res: Response): Promise<void> => {
  try {
    await Notification.updateMany({}, { read: true });
    res.json({ success: true, message: 'All notifications marked as read' });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

// PATCH /api/notifications/:id/read
router.patch('/:id/read', async (req: Request, res: Response): Promise<void> => {
  try {
    const n = await Notification.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true }
    );
    if (!n) {
      res.status(404).json({ success: false, error: 'Notification not found' });
      return;
    }
    res.json({ success: true, data: n });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

export default router;