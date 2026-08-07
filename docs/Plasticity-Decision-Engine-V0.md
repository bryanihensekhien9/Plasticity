Prototype Notice

This document is part of the Plasticity Version Zero engineering prototype.

The guidance below is intended for educational and design purposes while the project is under development. Recommendations will be reviewed and refined against current scientific evidence before public release.

The *V0 Content Table for Screen 3* — 42 guidance messages. 
First-Version-Copy-Paste. No AI. Just logic.

*Formula*: `Container + Temperature + Use + Reuse` → Guidance

### *PLASTICITY V0 GUIDANCE TABLE*

#### *1. BOTTLE*
Temp | Use | Reuse | Color | Message
Cold | Drink | Single | 🟢 | **Lower risk.** PET bottles are made for cold drinks. Drink and recycle.
Cold | Drink | Reuse | 🟡 | **Use with caution.** Rinse well. Replace if it smells or gets cloudy.
Warm | Drink | Single | 🟡 | **Use with caution.** Warm is okay short term. Avoid leaving in the sun.
Warm | Drink | Reuse | 🟡 | **Use with caution.** Warm water speeds wear. Check for scratches often.
Hot | Drink | Single | 🔴 | **Better alternative.** Hot drinks can warp plastic. Use glass, ceramic, or stainless.
Hot | Drink | Reuse | 🔴 | **Better alternative.** Reusing with hot drinks is not recommended. Transfer to safer cup.
#### *2. TAKEAWAY CONTAINER*
Temp | Use | Reuse | Color | Message
Cold | Food | Single | 🟢 | **Lower risk.** Good for cold food like salad or fruit.
Cold | Food | Reuse | 🟡 | **Use with caution.** Wash gently. Don’t use for hot food later.
Warm | Food | Single | 🟡 | **Use with caution.** Let food cool 5 minutes before putting it in.
Warm | Food | Reuse | 🟡 | **Use with caution.** Only reuse for similar warm foods. Check for stains.
Hot | Food | Single | 🔴 | **Better alternative.** Hot soup or jollof can soften plastic. Transfer to plate/bowl first.
Hot | Food | Reuse | 🔴 | **Better alternative.** Please don’t reheat in this. Use glass or stainless pot instead.
#### *3. CUP*
Temp | Use | Reuse | Color | Message
Cold | Drink | Single | 🟢 | **Lower risk.** Fine for cold drinks and water.
Cold | Drink | Reuse | 🟡 | **Use with caution.** Rinse after each use. Replace weekly.
Warm | Drink | Single | 🟡 | **Use with caution.** Tea should cool a bit first.
Warm | Drink | Reuse | 🟡 | **Use with caution.** Frequent warm use wears cups faster.
Hot | Drink | Single | 🔴 | **Better alternative.** Hot tea/coffee is safer in ceramic or glass.
Hot | Drink | Reuse | 🔴 | **Better alternative.** Don’t use for hot drinks daily. Choose metal or glass cup.
#### *4. PLATE*
Temp | Use | Reuse | Color | Message
Cold | Food | Single | 🟢 | **Lower risk.** Good for fruits, snacks, cold meals.
Cold | Food | Reuse | 🟢 | **Lower risk.** Easy to wash. Keep using.
Warm | Food | Single | 🟡 | **Use with caution.** Warm food is okay. Avoid very hot oily food.
Warm | Food | Reuse | 🟡 | **Use with caution.** Wash with mild soap. Don’t scrub hard.
Hot | Food | Single | 🔴 | **Better alternative.** Hot oily food can affect plastic. Use ceramic plate.
Hot | Food | Reuse | 🔴 | **Better alternative.** For hot meals daily, switch to stainless or ceramic plates.
#### *5. BABY BOTTLE*
Temp | Use | Reuse | Color | Message
Cold | Drink | Single | 🟢 | **Lower risk.** If labeled BPA-free, okay for formula water.
Cold | Drink | Reuse | 🟢 | **Lower risk.** Sterilize properly. Replace every 3 months.
Warm | Drink | Single | 🟡 | **Use with caution.** Warm to body temp only. Test on wrist.
Warm | Drink | Reuse | 🟡 | **Use with caution.** Sterilize daily. Watch for cloudiness.
Hot | Drink | Single | 🔴 | **Better alternative.** Don’t make formula with boiling water in plastic. Cool water first.
Hot | Drink | Reuse | 🔴 | **Better alternative.** For hot milk, use glass baby bottle if possible.
#### *6. BUCKET*
Temp | Use | Reuse | Color | Message
Cold | Storage | Single | 🟢 | **Lower risk.** Good for storing cold water.
Cold | Storage | Reuse | 🟢 | **Lower risk.** Wash well. Great for household use.
Warm | Storage | Single | 🟡 | **Use with caution.** Warm water is okay short term.
Warm | Storage | Reuse | 🟡 | **Use with caution.** Don’t leave warm water for days.
Hot | Storage | Single | 🔴 | **Better alternative.** Hot water can warp bucket. Use metal pot.
Hot | Storage | Reuse | 🔴 | **Better alternative.** Don’t store hot food or water in plastic buckets.
#### *7. SACHET / NYLON*
Temp | Use | Reuse | Color | Message
Cold | Drink | Single | 🟢 | **Lower risk.** Sachet water is made for cold drinking. Drink once.
Cold | Food | Single | 🟢 | **Lower risk.** Good for cold items like zobo.
Warm | Drink | Single | 🟡 | **Use with caution.** Don’t leave in hot sun or car.
Warm | Food | Single | 🟡 | **Use with caution.** Let food cool before wrapping.
Hot | Drink | Single | 🔴 | **Better alternative.** Never pour boiling water in sachet. Use cup.
Hot | Food | Single | 🔴 | **Better alternative.** Don’t wrap hot akara or rice directly. Use paper first, then nylon.
---

### *HOW YOU BUILDS IT*
1.  *Data structure*: Array of 42 objects with those 5 fields
2.  *Logic*: `if container=Bottle AND temp=Hot AND use=Drink → show row 5`
3.  *UI*: Show Color emoji + Message + 2 buttons: `Learn why` and `Share with other families`

*"Learn why" page*: 1 sentence: _"Heat can make some plastics less stable. Transferring helps keep food safer."_
