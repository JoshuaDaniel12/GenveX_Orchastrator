# Industry-to-Industry Resource Matching

Connects waste-generating industries (`Producer`) with industries that can reuse those streams as process inputs (`Receiver`).

---

## 1. Matching Workflow

1. **Producer** registers a `waste_stream_profile` (category, composition, quantity, location, hazard class).
2. **Matching Service** screens registered receiver profiles against transparent criteria:
   - Material & composition compatibility
   - Contamination & hazard limits
   - Supply quantity vs. receiver demand
   - Geographic proximity & transport feasibility
   - Preprocessing requirements
3. **Admin Review:** Candidate matches are presented with a plain-language **match explanation** and a list of unverified parameters.
4. **Controlled Sharing:** Private contact/commercial details are only shared after both organizations explicitly accept the match.

*Note: Hackathon MVP uses clearly labelled sample industry profiles for demonstration.*
