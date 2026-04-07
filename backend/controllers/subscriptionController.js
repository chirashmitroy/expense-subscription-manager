const Subscription = require('../models/Subscription');

exports.addSubscription = async (req, res) => {
  try {
    const { name, amount, billingCycle, nextBillingDate } = req.body;
    
    const subscription = new Subscription({
      user: req.user.id,
      name,
      amount,
      billingCycle,
      nextBillingDate
    });

    await subscription.save();
    res.json(subscription);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.getSubscriptions = async (req, res) => {
  try {
    const subscriptions = await Subscription.find({ user: req.user.id }).sort({ nextBillingDate: 1 });
    res.json(subscriptions);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.updateSubscription = async (req, res) => {
  try {
    let subscription = await Subscription.findById(req.params.id);
    
    if (!subscription) return res.status(404).json({ msg: 'Subscription not found' });
    if (subscription.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    subscription = await Subscription.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );

    res.json(subscription);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.deleteSubscription = async (req, res) => {
  try {
    let subscription = await Subscription.findById(req.params.id);
    
    if (!subscription) return res.status(404).json({ msg: 'Subscription not found' });
    if (subscription.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    await Subscription.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Subscription deleted' });
  } catch (err) {
    res.status(500).send('Server error');
  }
};