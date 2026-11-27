# Risk and Wallet Analytics Methodology

## General rule
Indicators describe observed evidence and uncertainty; they do not guarantee safety, predict returns, or constitute investment advice.

## Candidate risk dimensions
- Contract permissions and upgradeability, where verified.
- Liquidity amount, concentration, and changes.
- Holder concentration and distribution.
- Trading activity anomalies.
- Metadata and source consistency.
- Known exploit or malicious behavior signals from attributable sources.

## Finding structure
Each finding should include subject, chain, observation time, source, raw evidence reference, calculation/method version, severity, confidence, and limitations.

## Wallet analytics
Separate transfers, swaps, liquidity events, and contract interactions. Labels must cite the evidence and confidence. A shared funding source or timing correlation does not prove common ownership.

## Quality safeguards
Disclose missing coverage and stale inputs. Avoid a single opaque safety score. Publish methodology changes and backtest only where ground truth exists. Require minimum sample sizes for cohort summaries.

## User-facing language
Use “observed”, “estimated”, “heuristic”, and “not available” precisely. Never use “safe”, “guaranteed”, or “certain” as a conclusion.