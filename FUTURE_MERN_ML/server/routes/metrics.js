const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
  const metrics = {
    model_name: "Random Forest Regressor",
    mae: 418.7675,
    rmse: 621.8105,
    r2: 0.4292,
    comparison: {
      linear_regression: { mae: 553.7139, rmse: 721.1980, r2: 0.2321 },
      random_forest: { mae: 418.7675, rmse: 621.8105, r2: 0.4292 }
    },
    features: [
      { name: "DayOfWeek", importance: 0.4808 },
      { name: "DayOfYear", importance: 0.2001 },
      { name: "Day", importance: 0.1046 },
      { name: "Month", importance: 0.0306 },
      { name: "Year", importance: 0.0268 },
      { name: "OnPromotion", importance: 0.1570 }
    ]
  };
  
  res.json({ success: true, metrics });
});

module.exports = router;
