/**
 * Project copy (English). Every number below is taken from the canonical repository of the
 * project it describes (paper, README, or verification ledger) and must not be edited without
 * re-checking that source. Language-neutral numbers used in the "At a glance" strip live in
 * service.ts as `highlights`.
 */
export const projectsContent = {
  sgxMultifactor: {
    title: 'Multi-Factor Equities on SGX',
    description: 'Classic stock-picking factors work in Singapore. Trading costs take almost all of it.',
    headline: 'Before costs the composite earns 1.66% a month. After spreads and borrowing costs it earns 0.37%, which is not significant.',
    imageAltText: 'Cost waterfall for the SGX composite strategy',
    categoryText: 'Quantitative Research',
    dateText: 'October 2026',
    detailedDescription: 'Do value, momentum and quality predict Singapore stocks, and can you actually trade them?',
    whyItMatters: '',
    methodology: [
      'Singapore stocks from 1991 to 2026, including the 338 that delisted.',
      'Eight factors with weights fixed in advance.',
      'Real bid-ask spreads, borrow availability and borrow fees.',
      '65 variations tested, corrected for multiple testing, strategy frozen before writing up.',
    ],
    findings: [
      'Before costs, the composite long-short earns 1.66% a month (t = 5.1), 2003 to 2026.',
      'Costs remove most of it: 1.66% → 0.92% after spreads → 0.61% after borrow limits → 0.37% after fees (t = 1.1).',
      'Survivorship bias runs the other way in Singapore: dropping delisted stocks lowers returns rather than raising them.',
    ],
    caveats: [
      'Nothing survives multiple-testing correction.',
      'Eight overlays (regimes, jumps, volatility targeting and others) were tested and none added risk-adjusted return.',
      'The gross figure is for one preset weighting. The strategy was frozen on the 1995 to 2019 development window.',
    ],
    keyFeatures: {},
    galleryImages: {
      cost_waterfall: {
        alt: 'Cost waterfall for the SGX composite strategy',
        caption: 'Decile long-short on the composite, 2003 to 2026, with spreads charged on the names traded each month.',
      },
      exit_mix: {
        alt: 'SGX delisting exit mix',
        caption: 'How SGX delistings end. Takeovers pay shareholders on the way out, which is why the bias runs backwards.',
      },
      sti_core: {
        alt: 'STI-core book against the equal-weight STI',
        caption: 'The six-name STI book against the equal-weight STI, net of costs.',
      },
    },
    challenges: '',
    learnings: '',
  },

  fxOptionsVrp: {
    title: 'FX Options VRP',
    description: 'Sixteen years of CME currency options. They cost more than the volatility that follows, like insurance.',
    headline: 'Implied volatility exceeds realised in 6 of 7 currencies. Once the options are delta-hedged, the premium is close to zero after 2012.',
    imageAltText: 'Implied minus realised volatility by currency',
    categoryText: 'Derivatives Research',
    dateText: 'July 2026',
    detailedDescription: 'Do currency options cost more than the volatility that actually follows, and does picking the most expensive one help? CME data, 2010 to 2026.',
    whyItMatters: '',
    methodology: [
      'Seven currencies, 30 to 90-day options, from Databento.',
      'Each option\'s implied vol against the realised vol of its own futures contract.',
      'Twelve simple ways to sell volatility, using only past data.',
    ],
    findings: [
      'Overpriced in 6 of 7 currencies, most of all yen.',
      'Selling only the currency whose options look most expensive raises the mean payoff from 0.28 to 0.51 vol points (t = 2.41). It is the best of twelve rules tried, so it is not an out-of-sample result.',
      'Losses are rare but large: 2022 lost in every currency.',
      'A delta-hedged short straddle each month earns 0.02 vol points per trade over 2010 to 2026 (t = 0.14): 0.83 in 2010 to 2012, −0.14 from 2013, before option bid-ask. Most of the gap to the proxy comes from measuring volatility instead of variance.',
    ],
    caveats: [
      'Headline numbers are payoff proxies from settlement prices, not tradeable P&L.',
      'The hedged backtest uses settlement marks and assumed costs; option bid-ask is not observed.',
      'The static premium has t = 1.79, below the usual 1.96.',
    ],
    keyFeatures: {},
    galleryImages: {
      premium_by_currency: {
        alt: 'Implied minus realised volatility by currency',
        caption: 'Median at-the-money implied minus forward realised vol by currency, 2010 to 2026 (NZD from 2014).',
      },
      cumulative_payoff: {
        alt: 'Cumulative payoff proxy',
        caption: 'Cumulative payoff proxy: selling everything against picking the most expensive currency each day.',
      },
      premium_by_year: {
        alt: 'The premium by year and currency',
        caption: 'Positive most years, negative almost everywhere in 2022.',
      },
    },
    challenges: '',
    learnings: '',
  },

  treasuryCurve: {
    title: 'Treasury Futures',
    description: 'Same hedged Treasury curve trade, two signals: it makes money betting on reversal and loses betting on trend.',
    headline: 'Yields trend, but the curve snaps back.',
    imageAltText: 'Same DV01-neutral 2s10s book under momentum and mean-reversion signals',
    categoryText: 'Rates Research',
    dateText: 'July 2026',
    detailedDescription: 'Trend-following works on Treasury yields. Does it work on the shape of the curve? US Treasury futures, 2010 to 2026, hedged and net of costs.',
    whyItMatters: '',
    methodology: [
      'Six Treasury futures, stitched into continuous series.',
      'Curve trades DV01-neutral against parallel moves in yields, rebalanced monthly, scaled toward 10% volatility.',
      'One tick per side in costs.',
    ],
    findings: [
      'Same trade: +0.72 Sharpe on reversal, −0.79 on trend.',
      'Plain duration momentum earns 0.68.',
      'The curve trades are not significantly better than it (Diebold-Mariano p = 0.40 and 0.49).',
      'A walk-forward that fits the direction in one policy regime and trades the next keeps 2s10s positive in all three test regimes (pooled Sharpe 0.87, 2015 to 2026). It was not pre-registered.',
    ],
    caveats: [
      'The mean-reversion direction was first seen on the full sample.',
      'One tick per side; the 2-year note\'s cost is understated before 2019.',
      'US only.',
    ],
    keyFeatures: {},
    galleryImages: {
      signal_contrast: {
        alt: 'Same DV01-neutral 2s10s book under opposite signals',
        caption: 'One DV01-neutral 2s10s book, two signals.',
      },
      equity_curves: {
        alt: 'Net cumulative performance of the four strategies',
        caption: 'Net cumulative performance of the four strategies, 2010 to 2026.',
      },
    },
    challenges: '',
    learnings: '',
  },

  macroVarResearchLab: {
    title: 'Macro VAR',
    description: 'Over 1,000 models to forecast US growth and inflation. None reliably beats the simplest one.',
    headline: 'After 1,000+ models, nothing reliably beats a simple autoregression.',
    imageAltText: 'Forecast error of each model class against a univariate AR',
    categoryText: 'Econometrics',
    dateText: 'July 2026',
    detailedDescription: 'What actually forecasts US growth, inflation and rates once the models can\'t peek at the future? One study in three stages.',
    whyItMatters: '',
    methodology: [
      'Stage 1: which variables and which estimator.',
      'Stage 2: whether adding economic shocks helps.',
      'Stage 3: the same idea across 1,014 models, using data as it was first published.',
    ],
    findings: [
      'No model family beats a simple autoregression.',
      'A standard filter quietly uses future data, by two-thirds of the cycle\'s own size.',
      'The best shock models look 12% better, but that\'s no more than luck would give.',
    ],
    caveats: [
      'About 30 years of quarterly data, so every test has limited power.',
    ],
    keyFeatures: {},
    galleryImages: {
      models_vs_ar: {
        alt: 'Forecast error of each model class against a univariate AR',
        caption: 'Mean one-quarter-ahead RMSE across four variables, relative to a univariate AR.',
      },
      hp_lookahead: {
        alt: 'HP-filter look-ahead',
        caption: 'The two-sided HP filter knows the future near the endpoint; a real-time filter does not.',
      },
    },
    challenges: '',
    learnings: '',
  },

  lstmEquityForecasting: {
    title: 'LSTM',
    description: 'An LSTM against eleven simpler models on 501 S&P 500 stocks and 17 ETFs. None beats guessing zero by more than 0.16%.',
    headline: 'Nothing beats guessing a zero return. The one possible signal shows up on stressful days, when trading costs the most.',
    imageAltText: 'Long-short Sharpe before and after costs on calm and stress days',
    categoryText: 'Machine Learning',
    dateText: 'July 2026',
    detailedDescription: 'Does an LSTM predict daily stock returns better than simple models? 501 S&P 500 stocks and 17 ETFs, 2005 to 2026.',
    whyItMatters: '',
    methodology: [
      'Strict time order: train to 2021, test from 2023.',
      'A model trained on shuffled data runs every time as a leak check.',
      'Then a stock-ranking test split into calm and stressful days, with costs.',
    ],
    findings: [
      'The best model improves on guessing zero by 0.16% in RMSE. The LSTM is 3.6% worse.',
      'On stressful days, LightGBM\'s stock ranking has an IC of 0.044 (t = 3.2), against 0.005 on calm days.',
      'That edge earns a 2.1 Sharpe before costs and loses money after them.',
    ],
    caveats: [
      'Today\'s S&P 500 members only, so survivorship bias is present.',
      'The stress-day result is one of six regime-by-model cells, with plain t-statistics and no multiple-testing adjustment.',
      'Only the compact LSTM (1 layer, 32 units) was scored; a larger one with lower validation loss was not.',
    ],
    keyFeatures: {},
    galleryImages: {
      stress_vs_calm: {
        alt: 'Long-short Sharpe before and after costs on calm and stress days',
        caption: 'LightGBM decile long-short, before and after costs, on calm and stress days.',
      },
      rmse_vs_zero: {
        alt: 'Test error of each model against predicting zero',
        caption: 'Test error of each model against predicting a zero return.',
      },
      xs_ls_equity_curve: {
        alt: 'Ridge long-short, gross and net',
        caption: 'Ridge long-short over the test period, gross and net of 10 bp a side, stress days shaded.',
      },
    },
    challenges: '',
    learnings: '',
  },

  lowlatMm: {
    title: 'Market Making',
    description: 'A C++ market maker tested on 21 days of S&P 500 futures. It loses money under every fill assumption.',
    headline: 'It loses money under every fill assumption. An earlier link between PnL and market direction turned out to be a rounding bug.',
    imageAltText: 'Daily PnL against the ES move, before and after the mid fix',
    categoryText: 'Systems / C++',
    dateText: 'October 2026',
    detailedDescription: 'How much of a market-making backtest is the strategy, and how much is the fill assumption? Built in C++ and replayed on real CME order-book data.',
    whyItMatters: '',
    methodology: [
      'C++20 engine: order book, order management, risk limits, an exchange simulator with latency, and an inventory-aware quoter.',
      'Four fill rules, from "filled on touch" to "wait your turn in the queue", with a second implementation that checks the engine fill for fill.',
      '21 trading days of E-mini futures, Sep to Oct 2026.',
    ],
    findings: [
      'With the mid carried in half-ticks, it loses on average under every rule: -US$7,708 a day under touch (t = -2.60) and -US$8,848 under the queue-proportional rule (t = -1.79).',
      'The first version rounded the mid down onto the bid, which kept the quoter short and made PnL track the market (58% of variance). Fixing the mid removed that link (R² 0.00) and left the losses.',
      'A more aggressive quoting rule, tuned on 10 days and tested once on 11, lost -US$70,928 a day against -US$5,003 for the baseline.',
      'On CME euro and yen futures, with the order book rebuilt order by order: four quoting families chosen on January and tested once on July and August 2024, with member fees. None is significantly profitable; the only significant result is a loss.',
    ],
    caveats: [
      'Queue position is estimated, not exact.',
      'One contract, no fees, 21 days.',
      'Preliminary: an order-level (L3) replay is in progress. Its book reconstruction is checked against every exchange fill; its strategy P&L is counterfactual (no market impact, no implied liquidity).',
    ],
    keyFeatures: {},
    galleryImages: {
      pnl_vs_move: {
        alt: 'Daily PnL against the ES move, before and after the mid fix',
        caption: 'Touch rule, 21 sessions. Left: the first version, where a rounded-down mid made PnL track the market. Right: with the mid fixed, the slope is gone and the losses remain.',
      },
      pnl_by_rule: {
        alt: 'Mean daily PnL by fill rule',
        caption: 'Mean daily PnL by fill rule in the first version of the engine, with 16 Oct marked.',
      },
      pnl_sample: {
        alt: 'ESZ6 on 16 Oct 2026: price, position and PnL',
        caption: 'ESZ6 on 16 Oct 2026, filling on touch, first version of the engine: price, net position and PnL. With the mid fixed, this day goes from +US$30,125 to -US$24,125.',
      },
    },
    challenges: '',
    learnings: '',
  },
} as const;
