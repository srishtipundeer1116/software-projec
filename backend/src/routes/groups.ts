import { Router, Request, Response } from 'express';
import mongoose from 'mongoose';
import Group from '../models/Group';

const router = Router();

// GET /api/groups
router.get('/', async (_req: Request, res: Response): Promise<void> => {
  try {
    const myGroups = await Group.find({ role: { $in: ['owner', 'member'] } }).sort({ createdAt: -1 });
    const suggestedGroups = await Group.find({ role: null }).sort({ createdAt: -1 });
    res.json({ success: true, data: { myGroups, suggestedGroups } });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

// GET /api/groups/search?q=
router.get('/search', async (req: Request, res: Response): Promise<void> => {
  const q = (req.query.q as string) || '';
  try {
    const results = await Group.find({
      $or: [
        { name:        { $regex: q, $options: 'i' } },
        { subject:     { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
      ],
    }).sort({ createdAt: -1 });
    res.json({ success: true, data: results });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

// POST /api/groups
router.post('/', async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, description, subject, maxMembers, meetLink } = req.body;
    if (!name || !description || !subject || !maxMembers) {
      res.status(400).json({ success: false, error: 'Missing required fields' });
      return;
    }
    const group = await Group.create({
      name,
      description,
      subject,
      maxMembers,
      meetLink,
      role: 'owner',
      memberCount: 1,
    });
    res.status(201).json({ success: true, data: group, message: 'Group created!' });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to create group' });
  }
});

// POST /api/groups/:id/join
router.post('/:id/join', async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ success: false, error: 'Invalid group ID' });
      return;
    }

    const group = await Group.findById(id);
    if (!group) {
      res.status(404).json({ success: false, error: 'Group not found' });
      return;
    }
    if (group.memberCount >= group.maxMembers) {
      res.status(400).json({ success: false, error: 'Group is full' });
      return;
    }
    group.memberCount += 1;
    group.role = 'member';
    await group.save();
    res.json({ success: true, data: group, message: `Joined ${group.name}!` });
  } catch (err) {
    console.error('Join error:', err);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

// DELETE /api/groups/:id
router.delete('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    console.log('DELETE request for id:', id);

    if (!mongoose.Types.ObjectId.isValid(id)) {
      console.log('Invalid ObjectId:', id);
      res.status(400).json({ success: false, error: 'Invalid group ID' });
      return;
    }

    const group = await Group.findById(id);
    console.log('Found group:', group);

    if (!group) {
      res.status(404).json({ success: false, error: 'Group not found' });
      return;
    }

    if (group.role === 'owner') {
      await Group.findByIdAndDelete(id);
      res.json({ success: true, message: 'Group deleted' });
    } else {
      group.role = null;
      group.memberCount = Math.max(0, group.memberCount - 1);
      await group.save();
      res.json({ success: true, message: 'Left group' });
    }
  } catch (err) {
    console.error('Delete error:', err);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

export default router;