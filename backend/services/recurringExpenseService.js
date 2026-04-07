const Expense = require('../models/Expense');

const generateRecurringExpenses = async () => {
  try {
    console.log('Checking for recurring expenses to generate...');
    const today = new Date();
    const recurringExpenses = await Expense.find({ 
      isRecurring: true,
      $or: [
        { recurringEndDate: { $exists: false } },
        { recurringEndDate: { $gte: today } }
      ]
    });

    let generated = 0;
    for (const template of recurringExpenses) {
      const lastGen = template.lastGenerated || template.date;
      const shouldGenerate = checkIfShouldGenerate(lastGen, template.recurringFrequency, template.recurringDay, today);

      if (shouldGenerate) {
        await Expense.create({
          user: template.user,
          amount: template.amount,
          category: template.category,
          description: template.description + ' (Auto-generated)',
          date: today,
          isRecurring: false
        });

        template.lastGenerated = today;
        await template.save();
        generated++;
      }
    }
    
    if (generated > 0) {
      console.log(`Generated ${generated} recurring expenses`);
    }
  } catch (err) {
    console.error('Error generating recurring expenses:', err);
  }
};

const checkIfShouldGenerate = (lastGenerated, frequency, day, today) => {
  const lastGen = new Date(lastGenerated);
  
  if (frequency === 'monthly') {
    // Generate on specific day of month, if not already generated this month
    return today.getDate() === day && 
           (today.getMonth() !== lastGen.getMonth() || today.getFullYear() !== lastGen.getFullYear());
  } else if (frequency === 'weekly') {
    // Generate on specific day of week, if at least 7 days passed
    const daysPassed = Math.floor((today - lastGen) / (1000 * 60 * 60 * 24));
    return today.getDay() === day && daysPassed >= 7;
  } else if (frequency === 'yearly') {
    // Generate on same date every year
    return today.getDate() === lastGen.getDate() && 
           today.getMonth() === lastGen.getMonth() &&
           today.getFullYear() !== lastGen.getFullYear();
  }
  return false;
};

module.exports = { generateRecurringExpenses };