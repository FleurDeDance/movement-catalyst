/* ==========================================================================
   Movement Catalyst — Curated 91-Prompt Laban/Bartenieff & Somatic Library
   Fleur de Dance Studio • Single Source of Truth (prompts-data.js)
   ========================================================================== */

(() => {
  "use strict";

const REEL_META = [
      { id: "body", label: "Body", subtitle: "Bartenieff & Somatics" },
      { id: "effort", label: "Effort", subtitle: "Dynamics & Phrasing" },
      { id: "shape", label: "Shape", subtitle: "Form & Modes" },
      { id: "space", label: "Space", subtitle: "Kinesphere & Trace Forms" },
      { id: "catalyst", label: "Catalyst", subtitle: "Time, Relation & Disruptors" }
    ];

    const LIBRARY = {
      body: [
        {
          id: "b-breath", level: "core", tag: "Bartenieff · Pattern 1",
          title: "Breath Support",
          cue: "Let cellular and lung respiration organize your phrasing—expand internal volume on inhale, release or launch on exhale.",
          solo: "Let breath duration dictate phrase length; strip out metronomic counting and ride the respiratory tide.",
          partner: "Sync respiratory phrasing in hold—use a shared exhale to initiate a slow roll, stretch, or musical break.",
          oppositeId: "b-held-active", traits: { flow: "free" }
        },
        {
          id: "b-core-distal", level: "core", tag: "Bartenieff · Pattern 2",
          title: "Core–Distal Radiation",
          cue: "Six-limbed kinetic chain pouring outward from navel through head, tail, hands, and feet—then condensing back to center.",
          solo: "Move continuously between full distal reach and deep core gathering without breaking kinetic continuity.",
          partner: "Extend partner connection straight from center through your distal edges—eliminate isolated arm pulling.",
          oppositeId: "b-distal", traits: { kinesphere: "far" }
        },
        {
          id: "b-head-tail", level: "core", tag: "Bartenieff · Pattern 3",
          title: "Head–Tail Articulation",
          cue: "Live, mobile dialogue between coccyx and crown—vertical throughness, spinal undulations, and subtle counter-curves.",
          solo: "Steer every directional redirect from either tailbone or crown; keep the spine never static.",
          partner: "Layer fluid head-tail articulation through anchors, sugar pushes, and slow lyrical breaks without losing pitch.",
          oppositeId: "b-body-half", traits: {}
        },
        {
          id: "b-upper-lower", level: "core", tag: "Bartenieff · Pattern 4",
          title: "Upper–Lower Homologous",
          cue: "Ground weight into the floor through lower-body propulsion so upper body stays buoyant, expressive, and free.",
          solo: "Split your intention cleanly: earthy, driving lower locomotion under a contrasting, sculpted upper conversation.",
          partner: "Drive clean rolling weight transfers from femoral-pelvic power while keeping upper frame quiet and transparent.",
          oppositeId: "b-cross-lateral", traits: { weight: "strong" }
        },
        {
          id: "b-body-half", level: "core", tag: "Bartenieff · Pattern 5",
          title: "Body-Half (Homolateral)",
          cue: "Stabilize one vertical hemisphere so the opposite side opens, hinges, or leads cleanly.",
          solo: "Commit to unmistakable either/or lateral clarity—stabilize left completely so right can carve or lunge.",
          partner: "Use homolateral stability to sharpen side-pass pivots, stacked turns, and crisp check-and-rebound lines.",
          oppositeId: "b-cross-lateral", traits: { spaceAtt: "direct" }
        },
        {
          id: "b-cross-lateral", level: "core", tag: "Bartenieff · Pattern 6",
          title: "Cross-Lateral Spiral",
          cue: "Diagonal opposition connecting opposite hand and foot across the torso—unlocking full 3D rotary power.",
          solo: "Wind every transition through diagonal torso torque so spirals generate momentum effortlessly.",
          partner: "Channel true contra-body wind-up into whips, inside/outside rolls, and coiled anchor releases.",
          oppositeId: "b-body-half", traits: { spaceAtt: "indirect" }
        },
        {
          id: "b-simultaneous", level: "core", tag: "Body Sequencing",
          title: "Simultaneous Unit",
          cue: "All moving parts initiate, travel, and arrive in one indivisible instant—sculptural, decisive, zero ripple.",
          solo: "Eliminate lag between core and limbs; move whole-body shapes as clean architectural blocks.",
          partner: "Hit syncopated accents as one unified whole-body shape—zero follow-through delay.",
          oppositeId: "b-successive", traits: { time: "sudden", flow: "bound" }
        },
        {
          id: "b-successive", level: "core", tag: "Body Sequencing",
          title: "Successive Wave",
          cue: "Propagate impulse sequentially through adjacent joints—wrist → elbow → shoulder → ribs → pelvis → ankle.",
          solo: "Forbid simultaneous arrival; let every impulse ripple visibly link-by-link through the body.",
          partner: "Absorb your partner’s lead as a rolling chain reaction through frame, ribs, hip, and foot.",
          oppositeId: "b-simultaneous", traits: { time: "sustained", flow: "free" }
        },
        {
          id: "b-sequential", level: "deep", tag: "Body Sequencing",
          title: "Sequential Jumps",
          cue: "Fire non-adjacent body parts in unexpected order (e.g., right heel → left scapula → chin → right hip).",
          solo: "Compose an asymmetric phrase by jumping initiation across three unrelated joints.",
          partner: "Answer a frame or slot cue with unexpected non-adjacent punctuation (shoulder, heel, rib) on the anchor.",
          oppositeId: "b-simultaneous", traits: { spaceAtt: "indirect" }
        },
        {
          id: "b-distal", level: "core", tag: "Initiation",
          title: "Distal Edge Lead",
          cue: "Initiate strictly from outer edges (fingertips, heel, crown, nose) pulling the torso along in its wake.",
          solo: "Let an extreme edge steer your center off-axis into unfamiliar pathways.",
          partner: "Highlight crisp distal styling lines (heel sweeps, fingertip trails, focus) without disconnecting from center.",
          oppositeId: "b-proximal", traits: { kinesphere: "far" }
        },
        {
          id: "b-proximal", level: "core", tag: "Initiation",
          title: "Proximal / Core Initiation",
          cue: "Every travel, turn, and gesture launches visibly inside pelvis, sternum, or ribs first; limbs echo.",
          solo: "Keep arms completely reactive—generate 100% of directional and rhythmic change from torso center.",
          partner: "Lead and follow strictly from center mass shifts; hands act solely as quiet microphones.",
          oppositeId: "b-distal", traits: { kinesphere: "near" }
        },
        {
          id: "b-yield-reach", level: "deep", tag: "Bartenieff Cycle",
          title: "Yield & Push → Reach & Pull",
          cue: "First surrender weight into gravity (Yield/Push), then convert that rebound into an expansive Reach & Pull.",
          solo: "Exaggerate the grounded yield before every launch so power rises from the floor rather than tension.",
          partner: "Deepen floor yield in compression and anchor leverage—let the next slot pass erupt effortlessly from that rebound.",
          oppositeId: "b-skeletal", traits: { weight: "strong" }
        },
        {
          id: "b-skeletal", level: "deep", tag: "BMC Somatic (Cohen)",
          title: "Skeletal Clarity (Bones)",
          cue: "Sense bones stacking and swinging cleanly as levers; drop excess muscular holding.",
          solo: "Move strictly by aligning and swinging skeletal structure—discover effortless suspension and crisp angles.",
          partner: "Offer crystal-clear structural tone in your frame with zero muscular gripping—pure stacked geometry.",
          oppositeId: "b-fluid", traits: { spaceAtt: "direct", weight: "light" }
        },
        {
          id: "b-fluid", level: "deep", tag: "BMC Somatic (Cohen)",
          title: "Fluid Body (Blood & Lymph)",
          cue: "Inhabit the body as a warm tidal vessel—buoyant, pouring, continuously redistributing internal volume.",
          solo: "Pour weight internally from pelvis to ribs to skull as if half-filled with slow, heavy water.",
          partner: "Dissolve brittle corners in connection; let leverage and redirects feel like merging currents.",
          oppositeId: "b-skeletal", traits: { flow: "free", time: "sustained" }
        },
        {
          id: "b-organ", level: "deep", tag: "BMC Somatic (Cohen)",
          title: "Organ Volume & Weight",
          cue: "Move from the rich 3D fullness of heart, lungs, or visceral belly rather than superficial muscles.",
          solo: "Lead a weighted, emotionally resonant phrase from organ fullness; let limbs trail softly.",
          partner: "Anchor partnership presence in chest/belly volume—listen through your torso rather than your hands.",
          oppositeId: "b-skeletal", traits: { weight: "strong", kinesphere: "near" }
        },
        {
          id: "b-instability", level: "deep", tag: "Cochoreo Catalyst",
          title: "Asymmetrical Instability",
          cue: "Deliberately exit stable vertical alignment so balance must be won continuously in motion.",
          solo: "Tilt, fall, and counterbalance off-axis—use the catch to discover pathways your trained technique never picks.",
          partner: "Play with controlled off-axis leans, counterbalanced anchors, and dynamic recovery back into the slot.",
          oppositeId: "b-upper-lower", traits: { flow: "free", spaceAtt: "indirect" }
        },
        {
          id: "b-held-active", level: "deep", tag: "Body Contrast",
          title: "Fixed Point / Orbit",
          cue: "Pin one body part motionless in space while the rest of your body orbits, spirals, and folds around it.",
          solo: "Freeze one wrist, elbow, or knee to an exact coordinate in air and build an 8-count phrase around it.",
          partner: "Fix the connected hand at a stationary point in the slot while both bodies travel, duck, or spiral around it.",
          oppositeId: "b-breath", traits: { flow: "bound" }
        },
        {
          id: "b-micro", level: "deep", tag: "Somatic Refinement",
          title: "Micro-Initiation → Amplify",
          cue: "Begin an impulse so microscopically only you feel it, then gradually magnify it to full-body scale.",
          solo: "Spend 8 counts growing a tiny internal rib or pelvic shift until it consumes the entire room.",
          partner: "Test how minimal a weight or rib shift can be and still communicate unmistakably through connection.",
          oppositeId: "b-simultaneous", traits: { kinesphere: "near", weight: "light" }
        }
      ],

      effort: [
        // 8 Basic Efforts
        {
          id: "e-punch", level: "core", tag: "Action Drive · Basic Effort",
          title: "Punch (Thrust)",
          cue: "Strong · Direct · Sudden · Bound — razor-focused impact, zero ambiguity.",
          solo: "Drive straight to pinpoint targets with condensed force and crisp, immediate stops.",
          partner: "Land bold musical breaks with grounded percussive hits in your own center/footwork while keeping hand tone clean.",
          oppositeId: "e-float", traits: { weight: "strong", spaceAtt: "direct", time: "sudden", flow: "bound" }
        },
        {
          id: "e-float", level: "core", tag: "Action Drive · Basic Effort",
          title: "Float",
          cue: "Light · Indirect · Sustained · Free — buoyant, suspended, multi-focused drift.",
          solo: "Overcome gravity effortlessly; let gaze and limbs wander in unhurried suspension.",
          partner: "Bring feather-light, spacious elasticity into slow lyrical passes and stretched anchors.",
          oppositeId: "e-punch", traits: { weight: "light", spaceAtt: "indirect", time: "sustained", flow: "free" }
        },
        {
          id: "e-slash", level: "core", tag: "Action Drive · Basic Effort",
          title: "Slash",
          cue: "Strong · Indirect · Sudden · Free — sweeping, fierce, high-momentum arcs.",
          solo: "Carve bold, unstoppable weighted arcs across multiple planes from your center.",
          partner: "Inject dynamic, sweeping momentum into whips, rondes, and expansive pass exits while staying balanced.",
          oppositeId: "e-glide", traits: { weight: "strong", spaceAtt: "indirect", time: "sudden", flow: "free" }
        },
        {
          id: "e-glide", level: "core", tag: "Action Drive · Basic Effort",
          title: "Glide",
          cue: "Light · Direct · Sustained · Free — silky, frictionless linear flow.",
          solo: "Skim cleanly along laser-straight tracks with zero stomp and luminous ease.",
          partner: "Highlight velvety rolling footwork and effortless, continuous glide straight down the slot.",
          oppositeId: "e-slash", traits: { weight: "light", spaceAtt: "direct", time: "sustained", flow: "free" }
        },
        {
          id: "e-dab", level: "core", tag: "Action Drive · Basic Effort",
          title: "Dab",
          cue: "Light · Direct · Sudden · Bound — pinpoint, witty, staccato punctuation.",
          solo: "Place crisp, delicate, exact dots in space and rhythm—high precision, low weight.",
          partner: "Play with crisp syncopated foot taps, micro-redirects, and razor-clean rhythmic punctuation.",
          oppositeId: "e-wring", traits: { weight: "light", spaceAtt: "direct", time: "sudden", flow: "bound" }
        },
        {
          id: "e-wring", level: "core", tag: "Action Drive · Basic Effort",
          title: "Wring",
          cue: "Strong · Indirect · Sustained · Bound — deep rotational torque against thick resistance.",
          solo: "Twist slowly through torso and limbs as if wringing heavy fabric—rich, coiled tension.",
          partner: "Savor slow elastic wind-ups, deep rib-to-hip opposition, and juicy delayed rotational releases.",
          oppositeId: "e-dab", traits: { weight: "strong", spaceAtt: "indirect", time: "sustained", flow: "bound" }
        },
        {
          id: "e-flick", level: "core", tag: "Action Drive · Basic Effort",
          title: "Flick",
          cue: "Light · Indirect · Sudden · Free — sparkling, off-the-cuff, nimble accents.",
          solo: "Scatter quick, breezy, multi-angled sparks from extremities without committing heavy weight.",
          partner: "Sprinkle spontaneous light syncopations, kick-ball-changes, and airy hand releases into the groove.",
          oppositeId: "e-press", traits: { weight: "light", spaceAtt: "indirect", time: "sudden", flow: "free" }
        },
        {
          id: "e-press", level: "core", tag: "Action Drive · Basic Effort",
          title: "Press",
          cue: "Strong · Direct · Sustained · Bound — unhurried, unstoppable force through thick air.",
          solo: "Push steadily against imaginary walls and floor; embody grounded conviction without hurry.",
          partner: "Build dense, unhurried compression in sugar pushes and walks—heavy intent, smooth control.",
          oppositeId: "e-flick", traits: { weight: "strong", spaceAtt: "direct", time: "sustained", flow: "bound" }
        },
        // 6 Inner States (2 Factors)
        {
          id: "e-awake", level: "deep", tag: "Inner State · Space + Time",
          title: "Awake State",
          cue: "Thinking & Intuiting (Where + When) — razor-alert, strategic, crisp timing without heavy emotion.",
          solo: "Keep weight neutral and flow quiet; let sudden spatial focus and timing shifts drive the entire dance.",
          partner: "Play chess in the slot—razor-sharp beat timing and spatial clarity with cool, agile poise.",
          oppositeId: "e-dream", traits: { spaceAtt: "direct", time: "sudden" }
        },
        {
          id: "e-dream", level: "deep", tag: "Inner State · Weight + Flow",
          title: "Dream State",
          cue: "Sensing & Feeling (What + How) — lush, inward, timeless immersion with zero spatial hurry.",
          solo: "Let direction and clock dissolve; move strictly from internal weight sensation and unbroken flow.",
          partner: "Melt into continuous weighted connection where pattern boundaries blur into one seamless current.",
          oppositeId: "e-awake", traits: { flow: "free", time: "sustained" }
        },
        {
          id: "e-stable", level: "deep", tag: "Inner State · Space + Weight",
          title: "Stable State",
          cue: "Thinking & Sensing (Where + What) — grounded authority, clear intention, unruffled presence.",
          solo: "Claim space with unmistakable weight and clean lines—refuse to rush or scatter.",
          partner: "Command calm, grounded presence—rich anchors, unmistakable directional intent, zero frantic energy.",
          oppositeId: "e-mobile", traits: { weight: "strong", spaceAtt: "direct" }
        },
        {
          id: "e-mobile", level: "deep", tag: "Inner State · Time + Flow",
          title: "Mobile State",
          cue: "Intuiting & Feeling (When + How) — mercurial, adaptable, surfing constant tempo & flow shifts.",
          solo: "Stay continuously in motion—accelerate, pour, catch, and redirect without settling into heavy poses.",
          partner: "Ride unexpected musical shifts, tempo play, and spontaneous hijacks with liquid agility.",
          oppositeId: "e-stable", traits: { flow: "free", time: "sudden" }
        },
        {
          id: "e-rhythm", level: "deep", tag: "Inner State · Weight + Time",
          title: "Near / Rhythm State",
          cue: "Sensing & Intuiting (What + When) — earthy, percussive, deeply in the pocket of the groove.",
          solo: "Let pure weight-drop and rhythmic urgency own the body—groove over geometry.",
          partner: "Lock deeply into the pocket together; let grounded pulse and syncopation drive every phrase.",
          oppositeId: "e-remote", traits: { weight: "strong", time: "sudden" }
        },
        {
          id: "e-remote", level: "deep", tag: "Inner State · Space + Flow",
          title: "Remote State",
          cue: "Thinking & Feeling (Where + How) — poised, cool, observant, sleek elegance.",
          solo: "Trace intricate spatial lines with continuous, buoyant flow—magnetic yet unburdened by gravity.",
          partner: "Dance with sleek intrigue, crisp eye-line play, and airy continuity rather than heavy push.",
          oppositeId: "e-rhythm", traits: { spaceAtt: "indirect", flow: "bound" }
        },
        // Transformation Drives & Full Effort
        {
          id: "e-passion", level: "deep", tag: "Transformation Drive (-Space)",
          title: "Passion Drive",
          cue: "Weight + Time + Flow (Space drops out) — visceral, unguarded emotional surge.",
          solo: "Abandon spatial precision; pour completely into weight intensity, timing urgency, and flow.",
          partner: "Let raw musical intensity and dynamic contrast surge through your phrasing while keeping floorcraft clean.",
          oppositeId: "e-vision", traits: { weight: "strong", flow: "free" }
        },
        {
          id: "e-spell", level: "deep", tag: "Transformation Drive (-Time)",
          title: "Spell Drive",
          cue: "Space + Weight + Flow (Time drops out) — hypnotic, persuasive, timeless charisma.",
          solo: "Command the room with captivating spatial focus and weighted flow where time ceases to exist.",
          partner: "Create hypnotic, stretched musical phrasing—magnetic eye contact, rich tone, zero rush.",
          oppositeId: "e-awake", traits: { weight: "strong", flow: "bound", time: "sustained" }
        },
        {
          id: "e-vision", level: "deep", tag: "Transformation Drive (-Weight)",
          title: "Vision Drive",
          cue: "Space + Time + Flow (Weight drops out) — lucid, airy, quick-witted, weightless geometry.",
          solo: "Move as if gravity were turned off—swift, luminous spatial trajectories and effortless flow.",
          partner: "Feather-light, rapid-response partnering—crisp spatial geometry and airy spins with zero heaviness.",
          oppositeId: "e-passion", traits: { weight: "light", spaceAtt: "direct" }
        },
        {
          id: "e-full-effort", level: "deep", tag: "Peak Expression (4 Factors)",
          title: "Full Effort Crystallization",
          cue: "All 4 Factors active at once (Weight + Time + Space + Flow) — rare, maximum dramatic charge.",
          solo: "Save Full Effort for ONE explosive 4-count peak, then immediately drop back to 1–2 factors for contrast.",
          partner: "Build toward a single unmistakable Full-Effort climax hit in the music, then decompress cleanly.",
          oppositeId: "e-weight-sense", traits: { weight: "strong", flow: "bound", time: "sudden" }
        },
        {
          id: "e-flow-switch", level: "deep", tag: "Flow Polarity Lab",
          title: "Bound ↔ Free Snap",
          cue: "Instantaneous toggle between razor-contained Bound control and unstoppable Free outpouring.",
          solo: "Pour 4 counts in abandoned Free flow, then catch on a dime into 4 counts of sculpted Bound precision.",
          partner: "Contrast elastic, abandoned momentum passes with sudden razor-bound check-and-hold accents.",
          oppositeId: "e-dream", traits: { flow: "bound" }
        },
        {
          id: "e-weight-sense", level: "deep", tag: "Passive vs. Active Weight",
          title: "Weight Sensing & Swing",
          cue: "Release muscular effort into passive gravity (Heavy/Limp), then ride the natural pendulum rebound.",
          solo: "Drop an arm, ribcage, or knee into true gravity fall and let momentum carry you into the next phrase.",
          partner: "Strip away unnecessary tone in your anchor; let true relaxed gravity generate natural leverage.",
          oppositeId: "e-full-effort", traits: { weight: "light", flow: "free" }
        },
        {
          id: "e-phrasing-curve", level: "deep", tag: "Effort Phrasing",
          title: "Impulsive vs. Impactive Curve",
          cue: "Contrast Impulsive phrasing (peak at start, trails off) with Impactive phrasing (builds steadily to a final peak).",
          solo: "Dance one 8-count Impulsively (bang → fade), then re-dance the exact phrase Impactively (whisper → bang).",
          partner: "Play with accent placement: launch explosively on beat 1 and melt into the anchor, then invert it.",
          oppositeId: "e-glide", traits: { time: "sudden" }
        },
        {
          id: "e-vibratory", level: "deep", tag: "Effort Phrasing",
          title: "Vibratory / Swing Phrasing",
          cue: "Rapid micro-oscillations (Vibratory) contrasted against lush pendulum surges (Swing: low → peak → release).",
          solo: "Weave crisp staccato shimmers or footwork flutters into deep, sweeping pendulum swings.",
          partner: "Layer rapid rhythmic footwork/body ticks on syncopated bars, then release into a sweeping swinging pass.",
          oppositeId: "e-press", traits: { time: "sudden", flow: "free" }
        }
      ],

      shape: [
        {
          id: "sh-pin", level: "core", tag: "Basic Shape Form",
          title: "Pin (Linear Axis)",
          cue: "Narrow, tall, piercing verticality—condense width to amplify line and height.",
          solo: "Commit to razor-sleek vertical silhouettes; slice upward and downward without spreading wide.",
          partner: "Highlight tall, narrow passing lines, sleek tight turns, and clean vertical presentation.",
          oppositeId: "sh-ball", traits: { spaceAtt: "direct" }
        },
        {
          id: "sh-ball", level: "core", tag: "Basic Shape Form",
          title: "Ball (Spherical Volume)",
          cue: "Gathered, curved, concave—soften every sharp angle into rounded, rolling volume.",
          solo: "Fold, cradle, and roll through spherical curves; banish straight edges.",
          partner: "Soften corners in frame, arm sweeps, and intimate closed-embrace contractions.",
          oppositeId: "sh-pin", traits: { kinesphere: "near" }
        },
        {
          id: "sh-wall", level: "core", tag: "Basic Shape Form",
          title: "Wall (Planar Breadth)",
          cue: "Broad, flat, architectural—claim maximum width and planar clarity.",
          solo: "Present wide, striking flat planes cleanly toward shifting room facings.",
          partner: "Open wide, regal presentations and side-by-side planar lines across the slot.",
          oppositeId: "sh-screw", traits: { kinesphere: "far" }
        },
        {
          id: "sh-screw", level: "core", tag: "Basic Shape Form",
          title: "Screw (3D Spiral)",
          cue: "Twisted, coiled, helical—counter-rotate hips, ribs, shoulders, and gaze across levels.",
          solo: "Keep a live spiral active through every transition—never arrive squarely in one piece.",
          partner: "Coil deep spiral torque into prep beats, rolling turns, and rotational anchor styling.",
          oppositeId: "sh-wall", traits: { spaceAtt: "indirect" }
        },
        {
          id: "sh-pyramid", level: "core", tag: "Basic Shape Form",
          title: "Pyramid (Rooted Apex)",
          cue: "Wide, unshakable triangular base tapering to a crisp, lifted peak.",
          solo: "Root wide and heavy below while narrowing to a sharp, poised apex above.",
          partner: "Claim a grounded, wide-base anchor or lunge so your upper line radiates effortless poise.",
          oppositeId: "sh-pin", traits: { weight: "strong" }
        },
        {
          id: "sh-grow-shrink", level: "core", tag: "Shape Flow Support",
          title: "Internal Shape Flow",
          cue: "Lengthen/Shorten, Widen/Narrow, Bulge/Hollow from inside the torso—self-motivated inner shaping.",
          solo: "Let inner breath volume swell and condense continuously beneath outer choreography.",
          partner: "Breathe subtle internal expansion and condensation into anchors and musical phrasing swells.",
          oppositeId: "sh-still-melt", traits: {}
        },
        {
          id: "sh-rise-sink", level: "core", tag: "Vertical Shape Quality",
          title: "Rising & Sinking",
          cue: "Process of growing upward into buoyancy vs. yielding downward into resonance (not mere elevator height).",
          solo: "Make every rise feel lifted from underneath and every sink feel deeply weighted, never collapsed.",
          partner: "Infuse slow breaks and musical builds with unmistakable rising buoyancy and grounded sinking.",
          oppositeId: "sh-advance-retreat", traits: {}
        },
        {
          id: "sh-spread-enclose", level: "core", tag: "Horizontal Shape Quality",
          title: "Spreading & Enclosing",
          cue: "Horizontal generosity opening toward the environment vs. intimate, protective wrapping.",
          solo: "Contrast sweeping horizontal openness with deeply gathered enclosing gestures.",
          partner: "Amplify the emotional arc between wide open-position invitations and warm enclosing wraps.",
          oppositeId: "sh-rise-sink", traits: {}
        },
        {
          id: "sh-advance-retreat", level: "core", tag: "Sagittal Shape Quality",
          title: "Advancing & Retreating",
          cue: "Bold sagittal commitment forward into encounter vs. teasing or cautious drawing back.",
          solo: "Turn simple sagittal travel into vivid dramaturgy—eager advance vs. suspended retreat.",
          partner: "Supercharge the push-and-pull dialogue of WCS: fearless compression advance vs. elastic leverage retreat.",
          oppositeId: "sh-rise-sink", traits: {}
        },
        {
          id: "sh-arc", level: "deep", tag: "Directional Shape Mode",
          title: "Arc-Like Bridging",
          cue: "Bridge cleanly to spatial targets along curved sweeps (single-joint arcs like pendulums or fans).",
          solo: "Connect every spatial point via sweeping, sculptural arcs—zero straight pokes.",
          partner: "Paint clean rainbow arcs with free-arm lines, head loops, and sweeping redirects.",
          oppositeId: "sh-spoke", traits: { spaceAtt: "indirect" }
        },
        {
          id: "sh-spoke", level: "deep", tag: "Directional Shape Mode",
          title: "Spoke-Like Piercing",
          cue: "Unfold straight out from center along crisp multi-joint rays—piercing, clear, unmistakable.",
          solo: "Send limbs, focus, and elbows straight out like laser spokes from your axis.",
          partner: "Sharpen linear extensions, crisp pointing lines, and arrow-straight slot trajectories.",
          oppositeId: "sh-arc", traits: { spaceAtt: "direct" }
        },
        {
          id: "sh-carving", level: "deep", tag: "3D Shape Mode",
          title: "Carving (Co-Creating 3D)",
          cue: "Adaptive, rotary 3D molding with space or partner—both mover and environment transform together.",
          solo: "Sculpt thick, responsive air in 3 dimensions; let your torso contour around invisible architecture.",
          partner: "Mold three-dimensionally around each other’s volumes—co-create rotary wraps, ducks, and close passes.",
          oppositeId: "sh-spoke", traits: { spaceAtt: "indirect", time: "sustained" }
        },
        {
          id: "sh-counter", level: "deep", tag: "Spatial Counter-Tension",
          title: "Two-Way Counter-Tension",
          cue: "Commit strongly toward one spatial pull while actively anchoring the exact opposite pole.",
          solo: "Lengthen fingertips high-forward while driving opposite heel/hip deep-back to create taut, alive lines.",
          partner: "Elevate leverage and picture lines with genuine opposing stretch through your own body first.",
          oppositeId: "sh-ball", traits: { weight: "strong", flow: "bound" }
        },
        {
          id: "sh-still-melt", level: "deep", tag: "Form vs. Flow",
          title: "Still Form → Dissolve",
          cue: "Crystallize into a razor-clear sculptural shape, hold 2 full beats of alive stillness, then melt from an unexpected joint.",
          solo: "Arrive into a striking freeze without bobbling, let the room read it, then dissolve from a knee or rib.",
          partner: "Lock a crisp picture-line hit on a musical break, let it breathe, then melt seamlessly back into the slot.",
          oppositeId: "sh-grow-shrink", traits: { flow: "bound" }
        },
        {
          id: "sh-asymmetry", level: "deep", tag: "Shape Complexity",
          title: "Radical Asymmetry",
          cue: "Forbid bilateral symmetry—ensure left and right sides never echo the same shape or level.",
          solo: "Keep every frame unmistakably asymmetrical across arms, torso tilt, and leg levels.",
          partner: "Break predictable mirror symmetry—offset your framing, arm height, and anchor silhouette.",
          oppositeId: "sh-wall", traits: { spaceAtt: "indirect" }
        }
      ],

      space: [
        {
          id: "sp-near", level: "core", tag: "Kinesphere Size",
          title: "Near Kinesphere",
          cue: "Condense movement tightly around core—whispered, magnetic, high internal density.",
          solo: "Dance inside a tight vertical cylinder; generate huge artistic richness in micro-space.",
          partner: "Compress slot distance and footwork—intimate, whispered phrasing with zero wasted motion.",
          oppositeId: "sp-far", traits: { kinesphere: "near" }
        },
        {
          id: "sp-far", level: "core", tag: "Kinesphere Size",
          title: "Far Kinesphere",
          cue: "Claim the absolute outer skin of your reach—grand, fearless, architectural extension.",
          solo: "Push every limb, rib, and eye-line all the way to the outermost perimeter of your bubble.",
          partner: "Stretch slot length, maximize full-arm extensions, and take generous, sweeping travel strides.",
          oppositeId: "sp-near", traits: { kinesphere: "far" }
        },
        {
          id: "sp-levels", level: "core", tag: "Vertical Space",
          title: "Level Extremes (High ↔ Low)",
          cue: "Abandon comfortable eye-level middle space—travel decisively between floor-low and sky-high.",
          solo: "Hit floor-low, mid, and full-elevation high inside a single 8-count phrase.",
          partner: "Drop deeply into low grounded bass hits, then unfurl to tall suspended height on lyrical lifts.",
          oppositeId: "sp-table", traits: {}
        },
        {
          id: "sp-door", level: "core", tag: "Cardinal Plane",
          title: "Vertical (Door) Plane",
          cue: "Up/Down + Side/Side — stately, framed, presenting like moving inside a narrow glass corridor.",
          solo: "Keep movement strictly planar sideways and vertical—explore dramatic side-tilts and rising arcs.",
          partner: "Play with side-by-side shadow frames, wide side lunges, and theatrical lateral presentation.",
          oppositeId: "sp-wheel", traits: {}
        },
        {
          id: "sp-table", level: "core", tag: "Cardinal Plane",
          title: "Horizontal (Table) Plane",
          cue: "Side/Side + Forward/Back — expansive, communicative, sweeping across waist-high space.",
          solo: "Survey and sweep across the horizontal plane—rotary, welcoming, outward-attending.",
          partner: "Accentuate wide horizontal sweeps, circular passes, and broad room-scanning awareness.",
          oppositeId: "sp-door", traits: { spaceAtt: "indirect" }
        },
        {
          id: "sp-wheel", level: "core", tag: "Cardinal Plane",
          title: "Sagittal (Wheel) Plane",
          cue: "Forward/Back + Up/Down — cycling, driving, rolling forward and back like a wheel.",
          solo: "Roll continuously through forward/back dives, arches, and unstoppable sagittal drive.",
          partner: "Emphasize pure forward-back slot velocity and velvety ball-to-heel rolling footwork.",
          oppositeId: "sp-door", traits: { spaceAtt: "direct" }
        },
        {
          id: "sp-central", level: "core", tag: "Kinesphere Approach",
          title: "Central Approach",
          cue: "Radiate out from center and draw back through center—hub-and-spoke spatial clarity.",
          solo: "Let every reach launch unmistakably from core and return home through center before leaving again.",
          partner: "Pass cleanly through center collection between every styling flourish or pass.",
          oppositeId: "sp-peripheral", traits: { kinesphere: "near" }
        },
        {
          id: "sp-peripheral", level: "deep", tag: "Kinesphere Approach",
          title: "Peripheral Approach",
          cue: "Skate along the outer glass rim of your kinesphere—never cut across the middle.",
          solo: "Maintain continuous spacious distance between center and edge; trace grand outer arcs.",
          partner: "Keep lush outer framing and circling arm pathways orbiting the edge of your shared space.",
          oppositeId: "sp-central", traits: { kinesphere: "far" }
        },
        {
          id: "sp-transverse", level: "deep", tag: "Kinesphere Approach",
          title: "Transverse Slicing",
          cue: "Cut diagonally *between* center and outer edge—dynamic, sculptural, constantly shifting planes.",
          solo: "Slice diagonally across your bubble without collapsing into center or hugging the rim.",
          partner: "Use sweeping transverse carves, angled passes, and slicing underarm turns across the slot.",
          oppositeId: "sp-central", traits: { spaceAtt: "indirect" }
        },
        {
          id: "sp-diagonals", level: "deep", tag: "Laban Cube Diagonals",
          title: "3-Pull Cube Diagonals",
          cue: "Commit simultaneously to all 3 dimensions (e.g., High-Right-Forward ↔ Low-Left-Back) for maximal mobility.",
          solo: "Launch between opposite cube corners—embrace the exhilarating off-balance spatial pull.",
          partner: "Open anchors and breaks into dramatic 3D diagonal picture lines and cross-slot corner pulls.",
          oppositeId: "sp-anchor", traits: { kinesphere: "far" }
        },
        {
          id: "sp-dim-scale", level: "deep", tag: "Space Harmony",
          title: "Cross of Axes (Dimensional Scale)",
          cue: "Sequence cleanly through the 6 cardinal pulls: Up → Down → Across → Open → Back → Forward.",
          solo: "Build a crystal-clear motif visiting all 6 cardinal directions—then deform it with Effort.",
          partner: "Map a 16-count sequence that touches vertical rise/drop, lateral stretch, and sagittal travel deliberately.",
          oppositeId: "sp-volute", traits: { spaceAtt: "direct" }
        },
        {
          id: "sp-volute", level: "deep", tag: "Spatial Trace Form",
          title: "Volute & Figure-8 Traces",
          cue: "Paint continuous inward/outward spirals (Volutes) and infinite Figure-8 ribbons through air and floor.",
          solo: "Never stop a line dead—turn every ending into a looping volute or figure-8 ribbon.",
          partner: "Thread seamless figure-8 momentum through consecutive passes, rolls, and continuous floor patterns.",
          oppositeId: "sp-steeple", traits: { spaceAtt: "indirect", flow: "free" }
        },
        {
          id: "sp-steeple", level: "deep", tag: "Spatial Trace Form",
          title: "Steeple & Angular Cuts",
          cue: "Sharp converging peaks (Steeples) and crisp 90° architectural floor/air cuts.",
          solo: "Carve razor-sharp geometric angles and sudden pointed peaks through the room.",
          partner: "Sharpen slot geometry with sudden 90° slot-rotations, crisp angled checks, and clean linear cuts.",
          oppositeId: "sp-volute", traits: { spaceAtt: "direct", time: "sudden" }
        },
        {
          id: "sp-fill", level: "deep", tag: "Anatomy of Art · Fig 2.1",
          title: "Filling Space → Leave It Empty",
          cue: "Constant full-bodied motion that claims the room—then abruptly drop into stillness and leave half the space empty.",
          solo: "Saturate the room with relentless reach for 8 counts, then cut to stark emptiness so absence speaks.",
          partner: "Saturate the slot with rich motion, then suddenly halt and hand wide, empty space to your partner.",
          oppositeId: "sp-anchor", traits: { kinesphere: "far" }
        },
        {
          id: "sp-anchor", level: "deep", tag: "Anatomy of Art · Fig 2.1",
          title: "Anchoring Space",
          cue: "Condensed shapes, fixed zone, gravity and clarity—refuse to travel and make height/stillness carry the drama.",
          solo: "Stay rooted inside one 2-foot square for 32 counts; exhaust every vertical and sculptural possibility there.",
          partner: "Stretch a stationary anchor across multiple bars—let stillness, weight, and height build tension before moving.",
          oppositeId: "sp-fracture", traits: { kinesphere: "near", weight: "strong" }
        },
        {
          id: "sp-fracture", level: "deep", tag: "Anatomy of Art · Fig 2.1",
          title: "Fracturing Space",
          cue: "Asymmetry, unexpected distance, sudden directional breaks—create disruption and emotional charge.",
          solo: "Shatter predictable floor patterns with abrupt facing changes and off-kilter spatial jumps.",
          partner: "Fracture expected slot rhythm with surprise angle shifts, dramatic distance expansion, or unexpected pauses.",
          oppositeId: "sp-anchor", traits: { time: "sudden", spaceAtt: "indirect" }
        },
        {
          id: "sp-behind", level: "deep", tag: "Blind-Spot Space",
          title: "Behind-the-Body Space",
          cue: "Activate neglected rear space—initiate backward reaches, back-space awareness, and dorsal focus.",
          solo: "Let your back, shoulder blades, and heels lead at least half the phrase into the space behind you.",
          partner: "Explore shadow positions, back-to-back contact, and luscious backward extension in leverage.",
          oppositeId: "sp-door", traits: { spaceAtt: "indirect" }
        }
      ],

      catalyst: [
        // Time Map (5 Modes)
        {
          id: "c-urgency", level: "extra", tag: "Time Map · Mode 1",
          title: "Urgency (2× No Edits)",
          cue: "Double speed, zero apologizing, zero fixing—strip away decoration so only the true skeleton survives.",
          solo: "Run your phrase at double time right now; keep what survived and cut what was fluff.",
          partner: "Lead/follow decisive rapid-fire transitions with minimal prep—expose where frame clarity shines.",
          oppositeId: "c-suspension", traits: { time: "sudden" }
        },
        {
          id: "c-suspension", level: "extra", tag: "Time Map · Mode 2",
          title: "Suspension (Past Comfort)",
          cue: "Hover in the in-between and delay arrival 2–4 counts past what feels polite—alive tension, not dead pause.",
          solo: "Stretch one single weight transfer across 8 counts; find the exact edge where suspense electrifies.",
          partner: "Delay arrival on a redirect or anchor while maintaining magnetic connection—wait without pulling.",
          oppositeId: "c-urgency", traits: { time: "sustained" }
        },
        {
          id: "c-loop", level: "extra", tag: "Time Map · Mode 3",
          title: "Loop (Evolving Motif)",
          cue: "Repeat one short motif 4 times, mutating exactly ONE variable each cycle (level, facing, effort, or scale).",
          solo: "Transform a 4-count seed across 4 loops until it becomes unrecognizable yet unmistakably related.",
          partner: "Repeat the exact same basic figure 3× while transforming its subtext: strangers → rivals → conspirators.",
          oppositeId: "c-drift", traits: {}
        },
        {
          id: "c-drift", level: "extra", tag: "Time Map · Mode 4",
          title: "Drift (Dissolve the Clock)",
          cue: "Drop counts and inner choreographer; follow one somatic impulse until time disappears.",
          solo: "Ignore the beat for 45 seconds—let sternum or hip steer without pre-planning a single move.",
          partner: "Keep one light point of contact and drift for 16 counts with NO designated leader—pure somatic listening.",
          oppositeId: "c-sync", traits: { flow: "free", time: "sustained" }
        },
        {
          id: "c-sync", level: "extra", tag: "Time Map · Mode 5",
          title: "Sync (Steal a Hidden Layer)",
          cue: "Abandon the main beat—lock strictly to a hidden musical layer (bassline, vocal breath, hi-hat, or partner’s internal clock).",
          solo: "Perform the same phrase 3 ways: to the beat, to the vocal contour, then purely to your breath.",
          partner: "Pick one subtle instrument in the track and sync your footwork/styling exclusively to that layer.",
          oppositeId: "c-drift", traits: {}
        },
        // LMA Polarities & Transformations
        {
          id: "c-polarity", level: "core", tag: "LMA Transformation",
          title: "Mid-Phrase Polarity Flip",
          cue: "Keep the exact movement vocabulary, but halfway through invert Effort or Shape to its polar opposite.",
          solo: "Launch counts 1–4 Strong/Direct/Sudden, then invert counts 5–8 to Light/Indirect/Sustained.",
          partner: "Start a pattern earthy and bound, then flip mid-slot into buoyant, free, suspended lightness.",
          oppositeId: "c-loop", traits: {}
        },
        {
          id: "c-mob-stab", level: "core", tag: "LMA Bridging Polarity",
          title: "Stability Enables Mobility",
          cue: "Root one foundation completely solid so another region can launch with fearless risk.",
          solo: "Lock one supporting leg like iron so torso and free limbs can carve radical off-axis arcs.",
          partner: "Offer an ultra-clear grounded base so your partner can explore daring extensions, delays, or spins.",
          oppositeId: "c-exert-recup", traits: { weight: "strong" }
        },
        {
          id: "c-exert-recup", level: "core", tag: "LMA Bridging Polarity",
          title: "Exertion ↔ Recuperation",
          cue: "Pair every 10/10 peak surge immediately with a genuine, breathable somatic recovery—unlock stamina and nuance.",
          solo: "Commit to 4 counts of total full-body exertion followed by 4 counts of lush, active recuperation.",
          partner: "Follow a high-torque whip or dramatic musical hit with an unhurried, deeply breathable recovery anchor.",
          oppositeId: "c-mob-stab", traits: {}
        },
        {
          id: "c-inner-outer", level: "core", tag: "LMA Bridging Polarity",
          title: "Inner ↔ Outer Projection",
          cue: "Oscillate deliberately between inward felt-sense intimacy and bold outward projection to the far wall.",
          solo: "Spend 8 counts entirely inside private sensation, then flip gaze and energy boldly outward.",
          partner: "Drop inward into pure tactile dialogue for one pattern, then open outward into shared room presence.",
          oppositeId: "c-beller-env", traits: {}
        },
        // Design Principles
        {
          id: "c-contrast", level: "core", tag: "Principle of Design",
          title: "Radical Contrast",
          cue: "Collide two stark opposites with zero transition cushion—stillness vs. detonation, whisper vs. roar.",
          solo: "Pair 4 counts of micro-scale stillness immediately against 4 counts of maximum full-room speed.",
          partner: "Cut abruptly from a high-velocity spin into an ultra-still, hushed check right on the musical drop.",
          oppositeId: "c-transition", traits: {}
        },
        {
          id: "c-transition", level: "core", tag: "Principle of Design",
          title: "Transition as Main Event",
          cue: "Demote the big poses/moves—make the *connective tissue between* them the star of the choreography.",
          solo: "Refuse throwaway reset steps; make every exit organically birth the next initiation.",
          partner: "Pour 100% of your artistry into the anchor and beat 1—turn every pattern bridge into gold.",
          oppositeId: "c-contrast", traits: { flow: "free" }
        },
        {
          id: "c-climax", level: "core", tag: "Principle of Design",
          title: "Earned Climax Arc",
          cue: "Shape 16–32 counts around ONE undeniable peak—hold back early so the arrival hits with force.",
          solo: "Restrain scale and speed for 12 counts so your single climax moment transforms the room.",
          partner: "Build musical suspense across two full patterns so you both detonate on the song’s peak together.",
          oppositeId: "c-drift", traits: {}
        },
        // Relationships
        {
          id: "c-call-resp", level: "core", tag: "Relationship",
          title: "Call & Response Mutation",
          cue: "Offer a 4-count movement question; answer it back with one sharp twist—escalate the dialogue.",
          solo: "Let your upper body ask a 4-count question and your lower body answer back differently.",
          partner: "Trade 4-count rhythmic or styling provocations—echo your partner’s motif and mutate one element.",
          oppositeId: "c-mirror", traits: {}
        },
        {
          id: "c-mirror", level: "core", tag: "Relationship",
          title: "Unison → Rupture",
          cue: "Build eerie unison or mirroring so you move as one organism—then intentionally rupture sync.",
          solo: "Move symmetrically for 4 counts, then abruptly snap into radical asymmetry.",
          partner: "Mirror footwork or upper styling in open space, then one partner deliberately freezes or doubles tempo.",
          oppositeId: "c-call-resp", traits: {}
        },
        // Anatomy of Art (Beller Disruptors)
        {
          id: "c-beller-reverse", level: "deep", tag: "Anatomy of Art · Fig 3.1",
          title: "Reverse the Dynamic",
          cue: "Flip the power hierarchy: let the follower lead/hijack, let silence interrupt, let softness dominate.",
          solo: "Give your non-dominant side or quietest joint total command over the entire next phrase.",
          partner: "Invite a musical hijack or full role-swap—let the follower dictate timing and space while leader adapts.",
          oppositeId: "c-sync", traits: {}
        },
        {
          id: "c-beller-story", level: "deep", tag: "Anatomy of Art · Fig 7.1",
          title: "Alternate Story Reframe",
          cue: "Keep the exact observable movement facts, but swap your inner belief/subtext completely.",
          solo: "Perform the same 8-count twice: first as 'defending a boundary,' then as 'inviting a secret.'",
          partner: "Dance one basic figure as 'trying to escape,' then immediately re-dance it as 'daring them to chase.'",
          oppositeId: "c-beller-env", traits: {}
        },
        {
          id: "c-beller-env", level: "deep", tag: "Anatomy of Art · Fig 5.1",
          title: "Environment Interrupt",
          cue: "Let the physical room—a shaft of light, corner, mirror edge, or architecture—dictate your next choice.",
          solo: "Choose one fixed architectural feature in the studio and treat it as an active duet partner.",
          partner: "Re-orient your slot or frame deliberately in response to a room corner, wall, or lighting shift.",
          oppositeId: "c-beller-story", traits: {}
        },
        {
          id: "c-beller-genre", level: "deep", tag: "Anatomy of Art · Fig 11.1",
          title: "Subvert Your Genre Rule",
          cue: "Name one sacred unwritten rule of your style (WCS slot, ballet turnout, upright frame)—now deliberately bend or break it.",
          solo: "Take a signature technique habit from your training and invert it on purpose for 16 counts.",
          partner: "Bend one WCS convention on purpose (curve the slot, drop frame to shadow, stretch an anchor to 8 beats) cleanly.",
          oppositeId: "c-beller-static", traits: {}
        },
        {
          id: "c-beller-static", level: "deep", tag: "Anatomy of Art · Priorities",
          title: "Quiet the Static (Cut 50%)",
          cue: "Strip away half the movement, styling, and filler until only what is truly essential remains.",
          solo: "Take your current phrase and delete 50% of the steps—replace them with charged stillness and weight.",
          partner: "Strip away every decorative styling flourish; make pure weight, timing, and listening carry the song.",
          oppositeId: "c-beller-genre", traits: { kinesphere: "near" }
        }
      ]
    };

    const EXPLAIN = {
      // BODY
      "b-breath": "The foundational Bartenieff pattern: cellular and lung respiration that supports inner core volume (Shape Flow) and organic timing.",
      "b-core-distal": "Bartenieff connectivity linking the center (navel/core) out through all six distal ends (head, tail, hands, feet) and gathering back.",
      "b-head-tail": "Spinal connectivity between skull and coccyx—enables dynamic alignment, level shifts, undulation, and playful axial mobility.",
      "b-upper-lower": "Homologous organization separating lower-body grounding/propulsion from upper-body reach, gesture, and spatial expression.",
      "b-body-half": "Homolateral connectivity where one vertical side stabilizes while the opposite side moves—vital for turns, hinges, and clarity.",
      "b-cross-lateral": "Contralateral diagonal linkage between opposite limbs across the torso—the most complex Bartenieff pattern, enabling 3D spirals.",
      "b-simultaneous": "Body-part sequencing where all active joints initiate, move, and arrive together at the exact same moment.",
      "b-successive": "Wave-like sequencing where movement travels sequentially through adjacent joints (e.g., hand → wrist → elbow → shoulder → ribs).",
      "b-sequential": "Non-adjacent body-part sequencing where impulses leap across unrelated joints (e.g., heel → scapula → chin) for surprising rhythm.",
      "b-distal": "Movement initiated from outer extremities (fingertips, heels, nose, crown) that draws the rest of the body into space behind it.",
      "b-proximal": "Movement initiated from deep center (pelvis, ribs, sternum) first, with limbs acting as clear follow-through extensions.",
      "b-yield-reach": "Bartenieff developmental cycle: first yielding into gravity and pushing off the earth so reaching and pulling into space stay grounded.",
      "b-skeletal": "Body-Mind Centering (Bonnie Cohen) focus on bones and joint levers—cultivating effortless structural clarity without muscular gripping.",
      "b-fluid": "Body-Mind Centering focus on bodily fluids (blood, lymph, cellular water)—producing continuous, buoyant, adaptable flow.",
      "b-organ": "Body-Mind Centering focus on the 3D weight and volume of internal organs (heart, lungs, gut)—deepening emotional presence and fullness.",
      "b-instability": "Cochoreo defamiliarization strategy: intentionally moving off your habitual upright vertical axis so balance must be won in motion.",
      "b-held-active": "Contrast between one anchored/immobilized body part ('held') and the rest of the body moving freely ('active') around it.",
      "b-micro": "Starting with a tiny, barely visible internal somatic initiation and systematically scaling it up without losing its original clarity.",

      // EFFORT
      "e-punch": "Basic Effort Action combining Strong Weight + Direct Space + Sudden Time (usually Bound)—condensed, piercing, high-impact force.",
      "e-float": "Basic Effort Action combining Light Weight + Indirect Space + Sustained Time (usually Free)—buoyant, wandering, unhurried ease.",
      "e-slash": "Basic Effort Action combining Strong Weight + Indirect Space + Sudden Time (usually Free)—whipping, sweeping, multi-focused power.",
      "e-glide": "Basic Effort Action combining Light Weight + Direct Space + Sustained Time (usually Free)—smooth, linear, frictionless calm.",
      "e-dab": "Basic Effort Action combining Light Weight + Direct Space + Sudden Time (usually Bound)—delicate, pinpoint, crisp staccato taps.",
      "e-wring": "Basic Effort Action combining Strong Weight + Indirect Space + Sustained Time (usually Bound)—slow, dense, twisting torque.",
      "e-flick": "Basic Effort Action combining Light Weight + Indirect Space + Sudden Time (usually Free)—sparkling, breezy, multi-angled accents.",
      "e-press": "Basic Effort Action combining Strong Weight + Direct Space + Sustained Time (usually Bound)—steady, immovable, concentrated pressure.",
      "e-awake": "2-Factor Inner State combining Space + Time (Thinking + Intuiting)—alert, strategic, crisp timing with minimal weight/flow drama.",
      "e-dream": "2-Factor Inner State combining Weight + Flow (Sensing + Feeling)—inward, lush, timeless immersion without spatial urgency.",
      "e-stable": "2-Factor Inner State combining Space + Weight (Thinking + Sensing)—grounded, decisive, self-assured presence without rushing.",
      "e-mobile": "2-Factor Inner State combining Time + Flow (Intuiting + Feeling)—adaptable, agile, continuously shifting momentum.",
      "e-rhythm": "2-Factor Inner State combining Weight + Time (Sensing + Intuiting)—earthy, groovy, deeply rhythmic physical presence.",
      "e-remote": "2-Factor Inner State combining Space + Flow (Thinking + Feeling)—poised, cool, observant elegance detached from heavy weight.",
      "e-passion": "3-Factor Transformation Drive (Weight + Time + Flow, Space absent)—intense emotional immediacy where spatial focus dissolves.",
      "e-spell": "3-Factor Transformation Drive (Space + Weight + Flow, Time absent)—hypnotic, persuasive, timeless charisma that captivates attention.",
      "e-vision": "3-Factor Transformation Drive (Space + Time + Flow, Weight absent)—airy, lucid, quick-witted clarity free from heaviness.",
      "e-full-effort": "Rare peak state where all 4 Effort Factors (Weight, Time, Space, Flow) fire simultaneously—maximum expressive intensity.",
      "e-flow-switch": "Direct exploration of the Flow continuum: Bound (contained, stoppable any instant) vs. Free (outpouring, fluid, unstoppable).",
      "e-weight-sense": "Dropping out of active Strong/Light effort into passive gravity (Heavy/Limp) to sense true mass and natural pendulum rebound.",
      "e-phrasing-curve": "Effort Phrasing shape: Impulsive bursts strongest at the start and trails off; Impactive builds steadily to a peak at the end.",
      "e-vibratory": "Effort Phrasing contrast between rapid micro-oscillations (Vibratory) and sweeping pendulum rises/falls (Swing phrasing).",

      // SHAPE
      "sh-pin": "One of Laban's 5 Basic Still Shape Forms: narrow, elongated, linear verticality piercing cleanly along one axis.",
      "sh-ball": "One of Laban's 5 Basic Still Shape Forms: rounded, concave, gathered spherical volume folding softly around center.",
      "sh-wall": "One of Laban's 5 Basic Still Shape Forms: broad, flat, two-dimensional breadth presenting openly across a plane.",
      "sh-screw": "One of Laban's 5 Basic Still Shape Forms: twisted, helical 3D rotation winding opposing body segments around the spine.",
      "sh-pyramid": "One of Laban's 5 Basic Still Shape Forms: wide, grounded triangular base tapering up to a stable, pointed apex.",
      "sh-grow-shrink": "Self-motivated internal Shape Flow (Lengthen/Shorten, Widen/Narrow, Bulge/Hollow) fueled directly by breath and inner comfort.",
      "sh-rise-sink": "Vertical Shape Quality—not just changing height, but the qualitative process of growing upward (buoyancy) vs. yielding downward.",
      "sh-spread-enclose": "Horizontal Shape Quality—process of expanding wide outward to welcome space vs. wrapping inward to hug or shield.",
      "sh-advance-retreat": "Sagittal Shape Quality—process of leaning/growing forward into engagement vs. drawing back into distance or suspense.",
      "sh-arc": "Directional Mode of Shape Change bridging to a target along a curved, single-joint path (like a fan, rainbow, or windshield wiper).",
      "sh-spoke": "Directional Mode of Shape Change unfolding straight from center to target along a linear, multi-joint ray.",
      "sh-carving": "3D Mode of Shape Change using rotary torso/limb adaptation to mold with air or a partner—mutually transforming mover and space.",
      "sh-counter": "Actively pulling toward two opposing spatial directions at once—creates taut sculptural clarity and controls high mobility.",
      "sh-still-melt": "Alternating between crystal-clear arrested Shape Forms (stillness) and fluid Shape Flow dissolution back into motion.",
      "sh-asymmetry": "Deliberately avoiding bilateral mirror symmetry so left and right hemispheres carry distinct shapes, angles, and levels.",

      // SPACE
      "sp-near": "Smallest Kinesphere zone—movement kept close to the body's core, creating intimacy, density, and subtle detail.",
      "sp-far": "Outermost Kinesphere reach—full extension to the edge of your personal bubble, creating grandeur and architectural sweep.",
      "sp-levels": "Vertical spatial strata (Low/floor, Mid/standing, High/elevated)—deliberately breaking out of habitual eye-level comfort.",
      "sp-door": "Vertical Cardinal Plane (Up/Down + Side/Side)—creates framed, frontal, stately presentation like moving inside a doorway.",
      "sp-table": "Horizontal Cardinal Plane (Side/Side + Forward/Back)—creates wide, scanning, communicative sweeps across waist-high space.",
      "sp-wheel": "Sagittal Cardinal Plane (Forward/Back + Up/Down)—creates cycling, rolling, traveling momentum like a turning wheel.",
      "sp-central": "Approach to Kinesphere organizing energy radially—every move launches out from center and returns back through center.",
      "sp-peripheral": "Approach to Kinesphere tracing the outer edge of your bubble while preserving clear distance between center and perimeter.",
      "sp-transverse": "Approach to Kinesphere slicing diagonally *between* center and outer edge—dynamic, sculptural, and constantly shifting planes.",
      "sp-diagonals": "Cube Diagonals combining 3 equal spatial pulls at once (e.g., High-Right-Forward)—Laban's ultimate engine for mobility and off-balance power.",
      "sp-dim-scale": "Laban's Cross of Axes: the 6 cardinal pulls along Vertical (Up/Down), Horizontal (Across/Open), and Sagittal (Back/Forward) dimensions.",
      "sp-volute": "Continuous curving spatial trace forms—inward/outward spirals (Volutes) and infinite Figure-8 pathways in air and on the floor.",
      "sp-steeple": "Angular spatial trace forms—sharp converging peaks (Steeples) and crisp geometric directional cuts.",
      "sp-fill": "Alexandra Beller's spatial dynamic (Anatomy of Art): saturating space with constant full motion, then suddenly leaving space empty so stillness speaks.",
      "sp-anchor": "Alexandra Beller's spatial dynamic: staying centered in a fixed zone with condensed shapes so gravity, height, and stillness carry tension.",
      "sp-fracture": "Alexandra Beller's spatial dynamic: introducing asymmetry, unexpected distance, and abrupt directional breaks to generate surprise.",
      "sp-behind": "Consciously activating the neglected space behind your back—expanding your 360° Kinesphere beyond habitual front-facing focus.",

      // CATALYST
      "c-urgency": "Time Map Mode 1: moving at double speed with zero edits or self-correction so decorative habits fall away and the true skeleton remains.",
      "c-suspension": "Time Map Mode 2: extending duration and hovering past comfortable timing—building live energetic suspense before arrival.",
      "c-loop": "Time Map Mode 3: repeating a short movement motif while mutating exactly one variable each cycle to turn repetition into development.",
      "c-drift": "Time Map Mode 4: dropping counts and conscious planning to follow somatic impulse until the internal clock disappears.",
      "c-sync": "Time Map Mode 5: locking movement strictly to a chosen external or internal clock—a specific instrument layer, breath, or partner's tempo.",
      "c-polarity": "LMA transformation where you keep the same movement pathway while inverting its Effort or Shape qualities to their polar opposites.",
      "c-mob-stab": "Core LMA Bridging Polarity: intentional stability in one body region directly unlocks greater risk, range, and mobility in another.",
      "c-exert-recup": "Core LMA Bridging Polarity: balancing peak energetic exertion with active somatic recuperation to sustain phrasing and expressivity.",
      "c-inner-outer": "Core LMA Bridging Polarity: shifting intentionally between inward somatic sensing (Inner) and bold projection into the room (Outer).",
      "c-contrast": "Principle of Design in Dance: juxtaposing opposing elements (fast/slow, near/far, bound/free) to heighten dramatic tension and clarity.",
      "c-transition": "Principle of Design in Dance: crafting connective bridges so every exit organically births the next entry, creating true continuity.",
      "c-climax": "Principle of Design in Dance: structuring progression so tension builds purposefully toward one unmistakable turning point before resolving.",
      "c-call-resp": "Relationship dynamic where one phrase poses a rhythmic or spatial 'question' and the next echoes it back with a deliberate mutation.",
      "c-mirror": "Relationship dynamic building tight visual/rhythmic unison or mirroring, then purposefully breaking sync to create dramatic charge.",
      "c-beller-reverse": "Anatomy of Art Relationship Check (Fig. 3.1): inverting who/what holds power, volume, or leadership to shatter flat dynamics.",
      "c-beller-story": "Anatomy of Art Facts vs. Beliefs (Fig. 7.1): keeping the exact physical movement facts while changing the inner interpretation behind them.",
      "c-beller-env": "Anatomy of Art Environment Lens (Fig. 5.1): letting physical architecture, light, or room atmosphere actively interrupt and shape choices.",
      "c-beller-genre": "Anatomy of Art Context & Culture (Fig. 11.1): identifying an unwritten rule of your dance style and deliberately subverting it.",
      "c-beller-static": "Anatomy of Art Priorities Lens: ruthlessly stripping away excess ornamentation until only the most vital movement truth remains."
    };

    // =========================================================================
    // MODE DESCRIPTIONS & OBJECTIVES (Collapsible Student Guide)
    // =========================================================================

const NON_BESS_IDS = new Set([
      "b-skeletal", "b-fluid", "b-organ", "b-instability", "b-held-active", "b-micro",
      "sp-fill", "sp-anchor", "sp-fracture", "sp-behind",
      "c-urgency", "c-suspension", "c-loop", "c-drift", "c-sync",
      "c-beller-reverse", "c-beller-story", "c-beller-env", "c-beller-genre", "c-beller-static"
    ]);

    // Hard literal Laban/Bartenieff contradictions gently avoided during spins
    const CONFLICT_PAIRS = [
      ["e-vision", "sh-pyramid"],
      ["e-vision", "b-yield-reach"],
      ["e-vision", "b-upper-lower"],
      ["e-spell", "c-urgency"],
      ["e-passion", "sp-dim-scale"],
      ["e-passion", "sp-steeple"],
      ["e-passion", "sp-diagonals"],
      ["sh-ball", "sp-steeple"],
      ["sh-ball", "sp-dim-scale"],
      ["sh-arc", "e-glide"],
      ["sh-arc", "sp-steeple"],
      ["sp-anchor", "b-upper-lower"]
    ];

  const HARD_CONFLICTS = {};
  CONFLICT_PAIRS.forEach(([a, b]) => {
    if (!HARD_CONFLICTS[a]) HARD_CONFLICTS[a] = new Set();
    if (!HARD_CONFLICTS[b]) HARD_CONFLICTS[b] = new Set();
    HARD_CONFLICTS[a].add(b);
    HARD_CONFLICTS[b].add(a);
  });

  window.MC_DATA = {
    REEL_META,
    LIBRARY,
    EXPLAIN,
    NON_BESS_IDS,
    CONFLICT_PAIRS,
    HARD_CONFLICTS
  };
})();
