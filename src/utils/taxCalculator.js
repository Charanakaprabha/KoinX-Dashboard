/**
 * Reusable utility functions for Crypto Tax Harvesting calculations and currency formatting.
 */

/**
 * Format numeric value as standard financial currency format ($ X,XXX.XX)
 * Handles positive/negative indicators.
 * @param {number} value - Numeric amount
 * @param {boolean} includeSign - Whether to add + or - sign explicitly
 * @returns {string} Formatted string
 */
export const formatCurrency = (value, includeSign = false) => {
  if (value === undefined || value === null) return '-';
  const isNeg = value < 0;
  const absVal = Math.abs(value).toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });
  
  if (includeSign) {
    return `${isNeg ? '-' : '+'}$ ${absVal}`;
  }
  return `${isNeg ? '-' : ''}$ ${absVal}`;
};

/**
 * Performs true tax harvesting offsets dynamically based on checked row ids.
 * @param {Array} holdings - Full list of asset holdings
 * @param {Set} selectedSet - Set of checked row ids
 * @param {Object} baseline - Pre-harvest profits and losses
 * @returns {Object} Full pre/after math sheets
 */
export const calculateTaxHarvesting = (holdings, selectedSet, baseline) => {
  if (!baseline) return null;

  // Initialize After Harvesting values with Pre-Harvesting baseline values
  let afterSTProfits = baseline.shortTerm.profits;
  let afterSTLosses = baseline.shortTerm.losses;
  let afterLTProfits = baseline.longTerm.profits;
  let afterLTLosses = baseline.longTerm.losses;

  // Loop through selected assets and apply the specific tax gains offsets:
  holdings.forEach((asset) => {
    if (selectedSet.has(asset.id)) {
      // Short-Term Gain / Loss processing
      const stVal = asset.shortTerm.value;
      if (stVal > 0) {
        afterSTProfits += stVal;
      } else if (stVal < 0) {
        afterSTLosses += Math.abs(stVal);
      }

      // Long-Term Gain / Loss processing
      const ltVal = asset.longTerm.value;
      if (ltVal > 0) {
        afterLTProfits += ltVal;
      } else if (ltVal < 0) {
        afterLTLosses += Math.abs(ltVal);
      }
    }
  });

  // Calculate Pre-Harvesting Subtotals & Totals
  const preSTProfits = baseline.shortTerm.profits;
  const preSTLosses = baseline.shortTerm.losses;
  const preSTNet = preSTProfits - preSTLosses;

  const preLTProfits = baseline.longTerm.profits;
  const preLTLosses = baseline.longTerm.losses;
  const preLTNet = preLTProfits - preLTLosses;

  const preRealisedGains = preSTNet + preLTNet;

  // Calculate After-Harvesting Subtotals & Totals
  const afterSTNet = afterSTProfits - afterSTLosses;
  const afterLTNet = afterLTProfits - afterLTLosses;
  const afterEffectiveGains = afterSTNet + afterLTNet;

  // Savings Message Logic
  // ONLY IF Pre-harvesting realised gains > Post-harvesting realised gains
  const showSavings = preRealisedGains > afterEffectiveGains;
  const savingsAmount = showSavings ? (preRealisedGains - afterEffectiveGains) : 0;

  return {
    pre: {
      shortTerm: { profits: preSTProfits, losses: preSTLosses, net: preSTNet },
      longTerm: { profits: preLTProfits, losses: preLTLosses, net: preLTNet },
      realisedGains: preRealisedGains
    },
    after: {
      shortTerm: { profits: afterSTProfits, losses: afterSTLosses, net: afterSTNet },
      longTerm: { profits: afterLTProfits, losses: afterLTLosses, net: afterLTNet },
      effectiveGains: afterEffectiveGains
    },
    savings: {
      show: showSavings,
      amount: savingsAmount
    }
  };
};
