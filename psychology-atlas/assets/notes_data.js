/* Psychology Atlas — Comprehensive Chapter-wise Notes & Formulas */
window.ATLAS_NOTES = [
  {
    "id": "learning",
    "num": 1,
    "title": "Learning Theories: Conditioning & Modeling",
    "mental_model": "Behaviors are formed through association (classical), consequences (operant), and observation (social learning).",
    "formulas": [
      {
        "name": "Rescorla-Wagner Associative Learning Model",
        "tex": "\\Delta V_i = \\alpha_i \\beta (\\lambda - V_{\\text{total}})",
        "characters": [
          {
            "sym": "\\Delta V_i",
            "name": "Change in Associative Strength",
            "type": "\\mathbb{R}",
            "desc": "Increment of learned association between conditioned stimulus CS_i and unconditioned stimulus US."
          },
          {
            "sym": "\\alpha_i",
            "name": "CS Salience Parameter",
            "type": "[0, 1]",
            "desc": "Perceptual intensity and conspicuousness of the conditioned cue."
          },
          {
            "sym": "\\beta",
            "name": "US Learning Rate Parameter",
            "type": "[0, 1]",
            "desc": "Intrinsic speed of conditioning supported by the unconditioned stimulus."
          },
          {
            "sym": "\\lambda",
            "name": "Asymptote of Conditioning",
            "type": "\\mathbb{R}^+",
            "desc": "Maximum associative strength that the biological reward/punishment can support."
          },
          {
            "sym": "V_{\\text{total}}",
            "name": "Total Current Associative Strength",
            "type": "\\mathbb{R}",
            "desc": "Sum of associative strengths of all cues present: V_{\\text{total}} = \\sum V_j."
          },
          {
            "sym": "\\lambda - V_{\\text{total}}",
            "name": "Prediction Error / Surprise Factor",
            "type": "\\mathbb{R}",
            "desc": "Difference between actual and expected outcome; drives all associative learning."
          }
        ],
        "explanation": "Foundational mathematical model of Pavlovian classical conditioning. Demonstrates that learning occurs only when an event is surprising (\\lambda - V > 0); when an outcome is fully expected, no further learning occurs (blocking effect). This directly inspired modern temporal-difference (TD) reinforcement learning.",
        "code": "delta_V = alpha * beta * (lambda_asymptote - V_total)\nV_i += delta_V"
      }
    ],
    "key_takeaways": [
      "Variable Ratio (VR) reinforcement schedules (e.g. gambling, social media notifications) produce the highest response rates and the strongest resistance to extinction.",
      "Bandura's Social Learning Theory proves that humans learn behaviors by observing modeled outcomes without direct personal reinforcement."
    ]
  },
  {
    "id": "cognitive",
    "num": 2,
    "title": "Cognitive Theories: Memory & Heuristics",
    "mental_model": "Human cognition operates under working memory constraints; dual-process systems balance fast heuristics with deliberative analysis.",
    "formulas": [
      {
        "name": "Ebbinghaus Forgetting Curve Equation",
        "tex": "R(t) = e^{-\\frac{t}{S}}",
        "characters": [
          {
            "sym": "R(t)",
            "name": "Memory Retention Proportion",
            "type": "[0, 1]",
            "desc": "Fraction of information retained in memory after elapsed time t."
          },
          {
            "sym": "t",
            "name": "Elapsed Time",
            "type": "\\text{Days}",
            "desc": "Time elapsed since initial learning or last review."
          },
          {
            "sym": "S",
            "name": "Relative Strength of Memory",
            "type": "\\mathbb{R}^+",
            "desc": "Stability of memory trace, expanded exponentially by spaced repetition intervals."
          }
        ],
        "explanation": "Memory decay is exponential without active review. Reviewing content right before the retrieval boundary flattens the curve, increasing memory stability S.",
        "code": "retention = math.exp(-t / stability)"
      },
      {
        "name": "Kahneman-Tversky Prospect Theory Value Function",
        "tex": "v(x) = \\begin{cases} x^\\alpha & \\text{if } x \\ge 0 \\quad (\\text{Gains}) \\\\ -\\lambda (-x)^\\beta & \\text{if } x < 0 \\quad (\\text{Losses}) \\end{cases}",
        "characters": [
          {
            "sym": "x",
            "name": "Objective Outcome Relative to Reference Point",
            "type": "\\mathbb{R}",
            "desc": "Dollar gain or loss relative to psychological status quo."
          },
          {
            "sym": "\\lambda",
            "name": "Loss Aversion Coefficient",
            "type": "\\mathbb{R}^+",
            "desc": "Steepness ratio: \\lambda \\approx 2.0 - 2.5 (losses hurt twice as much as equivalent gains feel good)."
          },
          {
            "sym": "\\alpha, \\beta",
            "name": "Diminishing Sensitivity Exponents",
            "type": "[0, 1]",
            "desc": "Concavity for gains, convexity for losses (typically \\approx 0.88)."
          }
        ],
        "explanation": "Core behavioral economics formulation. Proves that humans are risk-averse in the domain of gains and risk-seeking in the domain of losses.",
        "code": "value = (x ** 0.88) if x >= 0 else (-2.25 * ((-x) ** 0.88))"
      },
      {
        "name": "Weber-Fechner Law of Psychophysical Sensation",
        "tex": "S = k \\cdot \\ln\\left(\\frac{I}{I_0}\\right), \\quad \\frac{\\Delta I}{I} = k_W",
        "characters": [
          {
            "sym": "S",
            "name": "Subjective Sensation Magnitude",
            "type": "\\mathbb{R}",
            "desc": "Perceived psychological intensity experienced by the human observer."
          },
          {
            "sym": "I",
            "name": "Physical Stimulus Intensity",
            "type": "\\mathbb{R}^+",
            "desc": "Objective physical measure (e.g. sound pressure, light luminance, weight)."
          },
          {
            "sym": "I_0",
            "name": "Sensory Threshold (Absolute Limen)",
            "type": "\\mathbb{R}^+",
            "desc": "Minimum physical intensity detectable at chance level (50% detection)."
          },
          {
            "sym": "k_W",
            "name": "Weber Fraction Constant",
            "type": "\\mathbb{R}^+",
            "desc": "Constant ratio of just-noticeable difference (JND) to baseline intensity."
          }
        ],
        "intuition": "Human sensory perception scales logarithmically rather than linearly. Doubling the perceived loudness or brightness requires an exponential multiplication of physical power. Also governs perceived price changes and UX friction."
      },
      {
        "name": "Signal Detection Theory (SDT Sensitivity Index d')",
        "tex": "d' = Z(\\text{Hit Rate}) - Z(\\text{False Alarm Rate}) = \\frac{\\mu_S - \\mu_N}{\\sigma}",
        "characters": [
          {
            "sym": "d'",
            "name": "Discriminability Index (Sensitivity)",
            "type": "\\mathbb{R}",
            "desc": "Observer's intrinsic perceptual ability to distinguish true signals from background noise."
          },
          {
            "sym": "Z",
            "name": "Standard Normal Inverse CDF",
            "type": "\\Phi^{-1}",
            "desc": "Quantile conversion transforming response rates to normal distribution z-scores."
          },
          {
            "sym": "\\text{Hit Rate}",
            "name": "Probability of True Positive Detection",
            "type": "[0, 1]",
            "desc": "P(\"Signal\" \\mid Signal Present)."
          },
          {
            "sym": "\\text{False Alarm Rate}",
            "name": "Probability of False Positive Alarm",
            "type": "[0, 1]",
            "desc": "P(\"Signal\" \\mid Noise Alone)."
          }
        ],
        "intuition": "SDT separates an observer's true sensory competence (d') from their internal response bias (criterion c or \\beta). Used extensively in medical diagnosis, anomaly detection, radar operation, and UX cognitive load analysis."
      }
    ],
    "key_takeaways": [
      "Working memory capacity is strictly bounded (Miller's Law 7\u00b12, Cowan's 4\u00b11 chunks); chunking organizes information into compact cognitive units.",
      "System 1 operates automatically and unconsciously using heuristics; System 2 requires deliberate metabolic cognitive effort and fatigues easily."
    ]
  },
  {
    "id": "behavioral",
    "num": 3,
    "title": "Behavioral Theories: Habits & Reinforcement",
    "mental_model": "Behaviors match relative reinforcement densities; habit loops automate actions through neurological cue-routine-reward loops.",
    "formulas": [
      {
        "name": "Herrnstein's Matching Law",
        "tex": "\\frac{B_1}{B_1 + B_2} = \\frac{R_1}{R_1 + R_2}",
        "characters": [
          {
            "sym": "B_1, B_2",
            "name": "Behavioral Response Rates",
            "type": "\\mathbb{R}^+",
            "desc": "Rate of choosing action 1 versus action 2."
          },
          {
            "sym": "R_1, R_2",
            "name": "Reinforcement Return Rates",
            "type": "\\mathbb{R}^+",
            "desc": "Frequency or magnitude of reinforcement provided by option 1 versus option 2."
          }
        ],
        "explanation": "Proves that in concurrent schedules of reinforcement, organisms allocate their time and behavior in direct proportion to the relative rewards obtained.",
        "code": "b1_fraction = r1 / (r1 + r2)"
      }
    ],
    "key_takeaways": [
      "The Habit Loop consists of three components: Cue (trigger) \\to Routine (behavior) \\to Reward (neurological satisfaction).",
      "Premack's Principle: A high-probability behavior (enjoyed task) can serve as an effective reinforcer for a low-probability behavior (undesired task)."
    ]
  },
  {
    "id": "motivation",
    "num": 4,
    "title": "Motivation & Influence",
    "mental_model": "Intrinsic motivation requires autonomy, competence, and relatedness; persuasion leverages systematic cognitive shortcuts.",
    "formulas": [
      {
        "name": "Vroom's Expectancy Theory of Motivation",
        "tex": "\\text{Motivation} = \\text{Expectancy} \\times \\text{Instrumentality} \\times \\text{Valence}",
        "characters": [
          {
            "sym": "\\text{Expectancy}",
            "name": "Effort-to-Performance Belief",
            "type": "[0, 1]",
            "desc": "Belief that one's effort will result in achieving the target performance level: P(\\text{Performance} | \\text{Effort})."
          },
          {
            "sym": "\\text{Instrumentality}",
            "name": "Performance-to-Reward Belief",
            "type": "[0, 1]",
            "desc": "Belief that target performance will actually be rewarded: P(\\text{Reward} | \\text{Performance})."
          },
          {
            "sym": "\\text{Valence}",
            "name": "Value of Outcome",
            "type": "[-1, 1]",
            "desc": "Subjective personal importance placed on the expected reward."
          }
        ],
        "explanation": "Multiplicative model of motivation. If any of the three factors is zero (e.g. employee believes performance won't lead to reward), total motivation collapses to zero.",
        "code": "motivation = expectancy * instrumentality * valence"
      }
    ],
    "key_takeaways": [
      "Self-Determination Theory (Deci & Ryan): Extrinsic cash incentives can undermine intrinsic motivation (the Overjustification Effect).",
      "Cialdini's 6 Principles of Persuasion: Reciprocity, Scarcity, Authority, Consistency, Liking, and Social Proof."
    ]
  },
  {
    "id": "communication",
    "num": 5,
    "title": "Communication & Social Influence",
    "mental_model": "Communication is an active feedback loop between encoding, transmission channels, perceptual noise, and decoding.",
    "formulas": [
      {
        "name": "Shannon-Weaver Channel Communication Capacity",
        "tex": "C = B \\log_2 \\left( 1 + \\frac{S}{N} \\right) \\quad [\\text{Bits / Second}]",
        "characters": [
          {
            "sym": "C",
            "name": "Maximum Channel Capacity",
            "type": "\\mathbb{R}^+",
            "desc": "Maximum rate at which information can be transmitted error-free."
          },
          {
            "sym": "B",
            "name": "Channel Bandwidth",
            "type": "\\text{Hz}",
            "desc": "Frequency breadth of the communication medium (e.g. text vs video vs in-person)."
          },
          {
            "sym": "S/N",
            "name": "Signal-to-Noise Ratio",
            "type": "\\mathbb{R}^+",
            "desc": "Ratio of message signal strength to environmental and cognitive noise."
          }
        ],
        "explanation": "Applied to human communication: high-fidelity mediums (face-to-face) offer higher bandwidth B; cognitive distractions and emotional stress introduce noise N that corrupts message fidelity.",
        "code": "capacity = bandwidth * math.log2(1 + (signal / noise))"
      }
    ],
    "key_takeaways": [
      "Active listening requires periodic reflective paraphrasing to verify alignment before responding.",
      "Non-Violent Communication (NVC) framework: Observation \\to Feeling \\to Need \\to Concrete Request."
    ]
  },
  {
    "id": "teams",
    "num": 6,
    "title": "Teams & Group Dynamics",
    "mental_model": "Teams evolve through developmental stages; psychological safety determines collective intelligence and innovation.",
    "formulas": [
      {
        "name": "Ringelmann Effect / Social Loafing Equation",
        "tex": "F_n = F_1 \\cdot n^{1 - \\gamma} \\quad (\\gamma > 0)",
        "characters": [
          {
            "sym": "F_n",
            "name": "Total Group Effort / Output",
            "type": "\\mathbb{R}^+",
            "desc": "Aggregate force or productivity of n individuals."
          },
          {
            "sym": "F_1",
            "name": "Individual Isolated Capability",
            "type": "\\mathbb{R}^+",
            "desc": "Productivity of a single person working alone."
          },
          {
            "sym": "n",
            "name": "Team Size",
            "type": "\\mathbb{N}",
            "desc": "Number of members in working group."
          },
          {
            "sym": "\\gamma",
            "name": "Coordination Loss & Social Loafing Parameter",
            "type": "\\mathbb{R}^+",
            "desc": "Efficiency decay caused by diffusion of responsibility and communication overhead."
          }
        ],
        "explanation": "As team size increases, average individual contribution decreases due to motivation loss (social loafing) and coordination friction.",
        "code": "group_output = individual_output * (n ** (1 - gamma))"
      }
    ],
    "key_takeaways": [
      "Tuckman's Stages of Group Development: Forming \\to Storming \\to Norming \\to Performing \\to Adjourning.",
      "Psychological Safety (Amy Edmondson) is the single highest predictor of high-performing engineering and executive teams (Google Project Aristotle)."
    ]
  },
  {
    "id": "performance",
    "num": 7,
    "title": "Performance & Flow",
    "mental_model": "Optimal performance occurs under moderate arousal; flow state is achieved when challenge dynamically balances skill level.",
    "formulas": [
      {
        "name": "Yerkes-Dodson Law of Arousal and Performance",
        "tex": "P(A) = P_{\\max} \\cdot \\exp\\left( -\\frac{(A - A_{\\text{opt}})^2}{2 \\sigma^2} \\right)",
        "characters": [
          {
            "sym": "P(A)",
            "name": "Observed Task Performance",
            "type": "[0, 1]",
            "desc": "Efficiency and accuracy on cognitive task."
          },
          {
            "sym": "A",
            "name": "Physiological / Mental Arousal",
            "type": "\\mathbb{R}^+",
            "desc": "Stress, alertness, or neurochemical arousal (norepinephrine/dopamine)."
          },
          {
            "sym": "A_{\\text{opt}}",
            "name": "Optimal Arousal Level",
            "type": "\\mathbb{R}^+",
            "desc": "Peak performance sweet spot (lower for complex tasks, higher for simple motor tasks)."
          }
        ],
        "explanation": "Inverted-U relationship between stress and performance. Under-arousal causes boredom and inattention; over-arousal causes anxiety, tunnel vision, and cognitive choking.",
        "code": "perf = max_perf * math.exp(-((arousal - opt_arousal)**2) / (2 * sigma**2))"
      },
      {
        "name": "Cs\u00edkszentmih\u00e1lyi Flow Channel Boundary",
        "tex": "\\text{Flow State Condition: } |\\text{Challenge Level} - \\text{Skill Level}| < \\delta",
        "characters": [
          {
            "sym": "\\text{Challenge}",
            "name": "Difficulty of Task",
            "type": "\\mathbb{R}^+",
            "desc": "Demands placed on subject by environment."
          },
          {
            "sym": "\\text{Skill}",
            "name": "Mastery of Subject",
            "type": "\\mathbb{R}^+",
            "desc": "Technical competence of practitioner."
          },
          {
            "sym": "\\delta",
            "name": "Flow Channel Tolerance",
            "type": "\\mathbb{R}^+",
            "desc": "Narrow band where anxiety (Challenge > Skill) and boredom (Skill > Challenge) are avoided."
          }
        ],
        "explanation": "When task difficulty matches practitioner ability at the edge of competence, self-consciousness vanishes and deep immersion (flow) emerges.",
        "code": "in_flow = abs(challenge - skill) <= tolerance"
      }
    ],
    "key_takeaways": [
      "Deliberate practice requires immediate feedback and working specifically on weaknesses within the stretch zone.",
      "Cognitive load theory bifurcates demands into Intrinsic (complexity of task), Germane (schema construction), and Extraneous (inefficient presentation)."
    ]
  },
  {
    "id": "change",
    "num": 8,
    "title": "Change Management & Adaptation",
    "mental_model": "Organizational and personal change requires unfreezing existing equilibrium, driving transitions, and refreezing new cultural norms.",
    "formulas": [
      {
        "name": "Lewin's Force Field Analysis Net Equilibrium",
        "tex": "\\Delta \\text{Change} \\propto \\sum_{i} F_{\\text{driving}, i} - \\sum_{j} F_{\\text{restraining}, j}",
        "characters": [
          {
            "sym": "F_{\\text{driving}}",
            "name": "Driving Forces for Change",
            "type": "\\mathbb{R}^+",
            "desc": "Pressures pushing towards new state (e.g. market competition, new technology)."
          },
          {
            "sym": "F_{\\text{restraining}}",
            "name": "Restraining Forces against Change",
            "type": "\\mathbb{R}^+",
            "desc": "Barriers opposing change (e.g. employee fear, habit inertia, switching costs)."
          }
        ],
        "explanation": "Successful change management focuses on reducing restraining friction forces rather than simply pushing driving forces, which often provokes equal and opposite psychological resistance.",
        "code": "net_force = sum(driving_forces) - sum(restraining_forces)"
      }
    ],
    "key_takeaways": [
      "Kotter's 8-Step Change Model begins by establishing a genuine sense of urgency and building a guiding coalition.",
      "Prochaska's Transtheoretical Stages: Pre-contemplation \\to Contemplation \\to Preparation \\to Action \\to Maintenance."
    ]
  },
  {
    "id": "wellbeing",
    "num": 9,
    "title": "Well-Being, Resilience & Mental Health",
    "mental_model": "Resilience is built on psychological flexibility; cognitive reframing decouples activating stressors from emotional reactions.",
    "formulas": [
      {
        "name": "Ellis CBT Rational Emotive ABC Model",
        "tex": "A (\\text{Activating Event}) \\longrightarrow B (\\text{Beliefs / Self-Talk}) \\longrightarrow C (\\text{Consequential Emotion})",
        "characters": [
          {
            "sym": "A",
            "name": "External Activating Event",
            "type": "\\text{Event}",
            "desc": "Objective reality or stressor (e.g., code deployment failed)."
          },
          {
            "sym": "B",
            "name": "Cognitive Belief / Interpretation",
            "type": "\\text{Schema}",
            "desc": "Internal narrative and cognitive distortions (e.g., 'I am an incompetent engineer')."
          },
          {
            "sym": "C",
            "name": "Emotional and Behavioral Consequence",
            "type": "\\text{Affect}",
            "desc": "Resulting state: despair vs constructive problem-solving."
          }
        ],
        "explanation": "Events do not cause emotional distress directly; the interpretive belief system B produces the consequence C. Disputing (D) irrational beliefs transforms emotional outcomes.",
        "code": "# Cognitive reframing: change B from catastrophizing to objective appraisal"
      }
    ],
    "key_takeaways": [
      "Seligman's PERMA Model: Positive Emotion, Engagement, Relationships, Meaning, and Accomplishment.",
      "Allostatic load models the cumulative wear and tear on the body and brain from chronic, unmanaged stress."
    ]
  }
];
