# AI Module & Decision-Support Guardrails

The AI service acts as an **analytical assistant** for users—never as a substitute for deterministic engineering calculations.

---

## 1. Appropriate AI Responsibilities

- Structure plain-language waste descriptions into draft `waste_stream_profiles`.
- Identify missing composition or operating parameters and prompt the user.
- Suggest candidate conversion pathways from the Pathway Library.
- Summarize live IoT sensor trends and explain Digital Twin simulation outputs.
- Draft readable experiment reports and explain industry resource matches.

---

## 2. Strict Guardrails (What AI Must NOT Do)

- **Never fabricate numbers:** Mass balances, stoichiometry, product yields, equipment sizing, costs, and safety limits must come from documented `PathwayModel` code or verified reference datasets.
- **No fake confidence percentages:** Never display an invented `94% confidence` score; state qualitative evidence level and missing data instead.
- **Mandatory Output Structure:** Every AI recommendation returns:
  1. Recommendation summary
  2. Input data / evidence used
  3. Missing information
  4. Stated assumptions
  5. Verification reminder (domain expert review required)
