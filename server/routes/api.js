const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Habit = require('../models/Habit');

// Calculate CO2 helper function
const calculateCO2 = (commute, meal, printing, electricity) => {
  let co2 = 0;
  
  const commuteRates = { 'walk': 0, 'cycle': 0, 'bike': 1.2, 'car': 2.4, 'bus': 0.8, 'auto': 1.5, 'none': 0 };
  co2 += (commuteRates[commute] || 0);

  const mealRates = { 'veg': 0.5, 'chicken': 1.5, 'beef': 3, 'mixed': 2 };
  co2 += (mealRates[meal] || 0);

  co2 += (printing * 0.01);
  co2 += (electricity * 0.8);

  return parseFloat(co2.toFixed(2));
};

// 1. Auth/Login OR Create user
router.post('/login', async (req, res) => {
  try {
    const { name, college } = req.body;
    let user = await User.findOne({ name, college });
    if (!user) {
      user = new User({ name, college });
      await user.save();
    }
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// 2. Add habit
router.post('/habits', async (req, res) => {
  try {
    const { userId, date, commute, meal, printing, electricity } = req.body;
    const totalCO2 = calculateCO2(commute, meal, printing, electricity);

    const newHabit = new Habit({
      userId,
      date: date || new Date(),
      commute,
      meal,
      printing,
      electricity,
      totalCO2
    });

    await newHabit.save();
    res.json({ success: true, habit: newHabit });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// 3. Get user data
router.get('/habits/:userId', async (req, res) => {
  try {
    const habits = await Habit.find({ userId: req.params.userId }).sort({ date: -1 });
    res.json(habits);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// 4. Leaderboard
router.get('/leaderboard', async (req, res) => {
  try {
    const leaderboard = await Habit.aggregate([
      {
        $group: {
          _id: '$userId',
          totalCO2: { $sum: '$totalCO2' },
          count: { $sum: 1 },
          avgCO2: { $avg: '$totalCO2' }
        }
      },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'userDetails'
        }
      },
      {
        $unwind: '$userDetails'
      },
      {
        $project: {
          name: '$userDetails.name',
          college: '$userDetails.college',
          avgCO2: 1,
          totalCO2: 1
        }
      },
      { $sort: { avgCO2: 1 } },
      { $limit: 10 }
    ]);

    res.json(leaderboard);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// 5. Insights
router.get('/insights/:userId', async (req, res) => {
  try {
    const habits = await Habit.find({ userId: req.params.userId }).sort({ date: -1 }).limit(7);
    if (!habits.length) return res.json({ suggestions: ["Start tracking your habits to get insights!"] });

    const suggestions = [];
    const latest = habits[0];

    if (latest.commute === 'car' || latest.commute === 'auto') {
      suggestions.push("Switching from car/auto to a bus or cycling can significantly reduce your commute footprint.");
    }
    if (latest.meal === 'beef' || latest.meal === 'mixed') {
      suggestions.push("Try having at least one vegetarian meal a week instead of meat to lower your diet footprint.");
    }
    if (latest.electricity > 10) {
      suggestions.push("Your electricity usage is noticeably high today. Remember to turn off appliances when not in use.");
    }
    if (latest.printing > 20) {
      suggestions.push("High printing volume detected. Consider digital notes or double-sided printing.");
    }

    if (suggestions.length === 0) {
      suggestions.push("Great job! Your recent habits show an excellent low carbon footprint.");
    }

    res.json({ suggestions });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
