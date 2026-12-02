export interface DisorderQuestion {
  text: string;
  type: 'normal' | 'reverse';
}

export interface DisorderQuizConfig {
  questions: DisorderQuestion[];
  lowMax: number;
  midMax: number;
  lowMessage: string;
  midMessage: string;
  highMessage: string;
}

export interface MythVsReality {
  myth: string;
  reality: string;
}

export interface ConditionItem {
  slug: string;
  name: string;
  summary: string;
  overview: string;
  commonSigns: string[];
  mythsVsReality: MythVsReality[];
  strengths: string;
  coping: string;
  whenToSeekHelp: string;
  relatedSlugs: string[];
  quizTitle: string;
  quizIntro: string;
  quiz: DisorderQuizConfig;
}

const STANDARD_20_BANDS = {
  lowMax: 40,
  midMax: 70,
};

export const CONDITIONS: ConditionItem[] = [
  {
    slug: 'adhd',
    name: 'ADHD',
    summary: 'Attention, impulse control, activity levels, hyperfocus, and everyday coping tools.',
    overview:
      'Attention-Deficit/Hyperactivity Disorder (ADHD) is a neurodevelopmental pattern affecting executive function—the brain’s ability to regulate attention, initiate tasks, track time, and manage impulses. Rather than a simple lack of attention, ADHD often involves inconsistent attention: struggling to focus on routine tasks while becoming deeply absorbed in high-interest activities.',
    commonSigns: [
      'Starting multiple projects or chores and losing momentum before finishing them.',
      'Time blindness—underestimating how long tasks take or losing track of hours during engaging work.',
      'Mental restlessness, fidgeting, or feeling internally driven even while sitting still.',
      'Misplacing everyday essentials like keys, phones, or paperwork.',
      'Difficulty initiating low-stimulation tasks until a last-minute deadline creates urgency.',
    ],
    mythsVsReality: [
      {
        myth: 'ADHD just means someone is lazy or not trying hard enough.',
        reality: 'ADHD stems from differences in brain dopamine and executive-function regulation, not a lack of effort or willpower.',
      },
      {
        myth: 'People with ADHD can never focus on anything.',
        reality: 'Many people experience intense "hyperfocus" on compelling tasks while struggling to direct attention toward mundane ones.',
      },
    ],
    strengths:
      'Creativity, rapid idea generation, lateral problem-solving, curiosity, adaptability under pressure, and deep immersion in meaningful projects.',
    coping:
      'Use external visual reminders, break large tasks into 10-minute starter steps, keep dedicated drop zones for daily items, build regular physical exercise into your day, and explore behavioral coaching or clinical options.',
    whenToSeekHelp:
      'Consider talking with a healthcare provider or psychologist if distractibility, forgetfulness, or restlessness consistently disrupts work, relationships, finances, or self-esteem.',
    relatedSlugs: ['generalized-anxiety-disorder', 'autism', 'depression'],
    quizTitle: 'ADHD Self-Reflection Quiz',
    quizIntro: 'Reflect on how attention, task switching, and restlessness have shown up for you lately.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with ADHD-related patterns. You fall into the lower range of people who experience these attention or focus-related challenges.',
      midMessage:
        'Your responses show a moderate alignment with ADHD-related patterns. You fall into the middle range of people who experience occasional distractibility, restlessness, or difficulty focusing.',
      highMessage:
        'Your responses reflect a strong alignment with ADHD-related patterns. You fall into the upper range of people who frequently experience distractibility, restlessness, or impulsivity.',
      questions: [
        { text: 'I often find it hard to stay focused on tasks unless they are very interesting to me.', type: 'normal' },
        { text: 'I sometimes start tasks but struggle to finish them.', type: 'normal' },
        { text: 'I often feel mentally scattered or pulled in many directions at once.', type: 'normal' },
        { text: 'I sometimes lose track of what I was doing, even in the middle of a task.', type: 'normal' },
        { text: 'I often get distracted by noises, people, or my own thoughts.', type: 'normal' },
        { text: 'I sometimes avoid tasks that require long periods of concentration.', type: 'normal' },
        { text: 'I often misplace items like keys, phones, or important papers.', type: 'normal' },
        { text: 'I sometimes act quickly without fully thinking things through.', type: 'normal' },
        { text: 'I often feel restless or find it hard to sit still for long.', type: 'normal' },
        { text: 'I sometimes interrupt others without meaning to.', type: 'normal' },
        { text: 'I often jump between ideas or activities rapidly.', type: 'normal' },
        { text: 'I sometimes struggle to organize tasks or manage time effectively.', type: 'normal' },
        { text: 'I often feel overwhelmed when I have multiple things to do.', type: 'normal' },
        { text: 'I sometimes rely on last-minute pressure to get things done.', type: 'normal' },
        { text: 'I usually find it easy to stay focused on tasks I need to complete.', type: 'reverse' },
        { text: 'I generally feel organized and able to manage my responsibilities well.', type: 'reverse' },
        { text: 'I typically remember appointments, plans, and important tasks.', type: 'reverse' },
        { text: 'I usually think things through before acting.', type: 'reverse' },
        { text: 'I generally feel calm and able to sit still when needed.', type: 'reverse' },
        { text: 'I usually stay engaged during conversations or meetings.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'agoraphobia',
    name: 'Agoraphobia',
    summary: 'Fear or avoidance of places or situations where escape or help feels hard.',
    overview:
      'Agoraphobia is an anxiety condition marked by intense fear or avoidance of environments where leaving quickly or finding help feels difficult if panic or physical distress strikes. It commonly involves crowds, checkout lines, public transit, bridges, enclosed venues, or being outside home alone.',
    commonSigns: [
      'Feeling rising tension or dread before leaving home or entering busy public venues.',
      'Scanning rooms, stores, or transit for exits and quick ways out.',
      'Relying on a trusted companion to run errands or attend appointments.',
      'Gradually shrinking daily travel to a small "safe zone" of familiar routes.',
      'Physical anxiety symptoms—racing heart, dizziness, or shortness of breath—in open or crowded spaces.',
    ],
    mythsVsReality: [
      {
        myth: 'Agoraphobia simply means being afraid of open outdoor spaces.',
        reality: 'The core fear is feeling trapped, helpless, or unable to escape if panic or embarrassing symptoms occur—whether in crowds, lines, transit, or wide-open areas.',
      },
      {
        myth: 'People with agoraphobia never leave their house.',
        reality: 'Many people go to work or run errands while enduring high distress, relying on strict routines, exit planning, or safe companions.',
      },
    ],
    strengths:
      'Strong awareness of personal comfort thresholds, careful preparation skills, and capacity to build lasting confidence through steady, incremental practice.',
    coping:
      'Practice gradual step-by-step exposure to mildly uncomfortable outings, use slow paced breathing and sensory grounding, reduce safety-checking rituals gradually, and work with a cognitive-behavioral therapist.',
    whenToSeekHelp:
      'Seek support from a mental health clinician if fear of leaving home or entering public places restricts your work, medical care, errands, or social life.',
    relatedSlugs: ['generalized-anxiety-disorder', 'social-anxiety-disorder', 'ptsd'],
    quizTitle: 'Agoraphobia Self-Reflection Quiz',
    quizIntro: 'Notice how often avoidance or worry around leaving familiar spaces has shaped your week.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with agoraphobia-related avoidance or anxiety patterns right now.',
      midMessage:
        'Your responses show moderate alignment with agoraphobia-related patterns, suggesting occasional hesitation or discomfort in unfamiliar or crowded settings.',
      highMessage:
        'Your responses reflect strong alignment with agoraphobia-related patterns, indicating frequent worry or avoidance around leaving home or certain environments.',
      questions: [
        { text: 'I often feel anxious or uneasy when I am away from home or familiar places.', type: 'normal' },
        { text: 'I sometimes avoid crowded places like stores, lines, or busy venues.', type: 'normal' },
        { text: 'I often plan exits or ways to leave quickly when I go somewhere new.', type: 'normal' },
        { text: 'I sometimes feel nervous using public transit, buses, or rideshare alone.', type: 'normal' },
        { text: 'I often worry that I might feel panicky or unwell in public with no easy help.', type: 'normal' },
        { text: 'I sometimes delay errands or outings because going out feels too stressful.', type: 'normal' },
        { text: 'I often prefer having a trusted person with me when going into busy or open spaces.', type: 'normal' },
        { text: 'I sometimes feel tense in wide-open areas or enclosed spaces with limited exits.', type: 'normal' },
        { text: 'I often check ahead to see how crowded a place might be before visiting.', type: 'normal' },
        { text: 'I sometimes experience physical tension, dizziness, or racing thoughts when leaving home.', type: 'normal' },
        { text: 'I often shrink my daily routines to places that feel safe and predictable.', type: 'normal' },
        { text: 'I sometimes feel relief only after returning home from an outing.', type: 'normal' },
        { text: 'I often anticipate trouble or discomfort well before an outing begins.', type: 'normal' },
        { text: 'I sometimes turn down plans because getting there or staying feels overwhelming.', type: 'normal' },
        { text: 'I usually feel comfortable going out on errands or appointments by myself.', type: 'reverse' },
        { text: 'I generally feel calm in crowded or busy public spaces.', type: 'reverse' },
        { text: 'I rarely feel the need to avoid places just because leaving might feel hard.', type: 'reverse' },
        { text: 'I typically handle unexpected crowds or delays without panic.', type: 'reverse' },
        { text: 'I feel confident traveling outside my immediate neighborhood alone.', type: 'reverse' },
        { text: 'My daily outings are rarely shaped by fear of being stuck or overwhelmed.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'alcoholism',
    name: 'Alcoholism',
    summary: 'Patterns of alcohol use, cravings, daily impact, and supportive recovery options.',
    overview:
      'Alcohol Use Disorder (commonly referred to as alcoholism) is a medical condition characterized by difficulty moderating or stopping alcohol consumption despite negative effects on health, sleep, work, or relationships. It exists on a spectrum from mild to severe and often builds gradually as tolerance increases.',
    commonSigns: [
      'Frequently drinking more or staying out longer than intended.',
      'Strong urges or mental preoccupation with having a drink to unwind or cope with stress.',
      'Needing larger amounts of alcohol over time to feel the same relaxation or buzz.',
      'Morning fatigue, disrupted sleep, irritability, or regret following drinking.',
      'Repeatedly trying to cut back or set rules around drinking without lasting success.',
    ],
    mythsVsReality: [
      {
        myth: 'Someone only has an alcohol problem if they drink every morning or lose their job.',
        reality: 'Many people maintain jobs and routines while experiencing significant health, sleep, mood, and relationship strain from alcohol use.',
      },
      {
        myth: 'Quitting or cutting back is purely a matter of willpower.',
        reality: 'Chronic alcohol use alters brain reward and stress pathways; medical support, counseling, and peer groups dramatically improve long-term success.',
      },
    ],
    strengths:
      'Self-honesty when taking inventory of habits, resilience when rebuilding routines, and strong capacity for change with structured support.',
    coping:
      'Track high-risk times and emotional triggers, keep alcohol out of the house during reset periods, substitute alcohol-free evening rituals, and connect with support groups or a physician.',
    whenToSeekHelp:
      'Consult a healthcare professional if cutting back feels difficult, drinking causes relationship or health issues, or stopping causes shakiness, sweating, or severe anxiety (alcohol withdrawal can require medical supervision).',
    relatedSlugs: ['depression', 'generalized-anxiety-disorder', 'ptsd'],
    quizTitle: 'Alcohol Use Self-Reflection Quiz',
    quizIntro: 'Check in on how drinking habits, urges, or recovery after drinking have felt recently.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with alcohol-dependence or loss-of-control patterns right now.',
      midMessage:
        'Your responses show moderate alignment with alcohol-use patterns that may occasionally affect sleep, energy, or plans.',
      highMessage:
        'Your responses reflect strong alignment with problematic alcohol-use patterns. Consider speaking with a doctor or support resource for guidance.',
      questions: [
        { text: 'I sometimes end up drinking more or for longer than I originally planned.', type: 'normal' },
        { text: 'I often think about or look forward to having a drink to unwind.', type: 'normal' },
        { text: 'I sometimes find it hard to cut back or take a break from drinking.', type: 'normal' },
        { text: 'I often feel sluggish, irritable, or foggy the day after drinking.', type: 'normal' },
        { text: 'I sometimes use alcohol to cope with stress, boredom, or difficult moods.', type: 'normal' },
        { text: 'I often need more alcohol than I used to in order to feel the same effect.', type: 'normal' },
        { text: 'I sometimes feel restless, edgy, or uneasy when I do not drink.', type: 'normal' },
        { text: 'I often spend noticeable time drinking or recovering from its effects.', type: 'normal' },
        { text: 'I sometimes hide or downplay how much I drink around others.', type: 'normal' },
        { text: 'I often let drinking interfere with sleep quality or morning energy.', type: 'normal' },
        { text: 'I sometimes put off chores, work, or commitments because of drinking.', type: 'normal' },
        { text: 'I often feel regret or frustration about my drinking habits.', type: 'normal' },
        { text: 'I sometimes drink even when I know it may cause tension at home or work.', type: 'normal' },
        { text: 'I often find strong urges or cravings hard to brush off.', type: 'normal' },
        { text: 'I can easily set a limit before drinking and stick to it.', type: 'reverse' },
        { text: 'I frequently go weeks at a time without drinking without missing it.', type: 'reverse' },
        { text: 'Alcohol rarely affects my sleep, schedule, or responsibilities.', type: 'reverse' },
        { text: 'I do not rely on alcohol to handle stress or uncomfortable feelings.', type: 'reverse' },
        { text: 'Others close to me rarely express concern about my drinking.', type: 'reverse' },
        { text: 'I feel completely in control of when and why I choose to drink.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'anorexia',
    name: 'Anorexia',
    summary: 'Restrictive eating patterns, body image distress, and supportive care pathways.',
    overview:
      'Anorexia nervosa is an eating disorder characterized by persistent restriction of energy intake relative to bodily needs, intense fear of weight gain, and distorted perception of body weight or shape. It affects both physical health and mental focus, often trapping a person in rigid food rules.',
    commonSigns: [
      'Skipping meals, shrinking portions, or following strict lists of "safe" versus "forbidden" foods.',
      'Persistent preoccupation with calories, body weight, mirror checking, or nutrition labels.',
      'Intense guilt, panic, or distress after eating normal amounts of food.',
      'Physical signs of under-fueling such as feeling cold easily, dizziness, fatigue, or poor concentration.',
      'Avoiding restaurants, family meals, or social events centered around food.',
    ],
    mythsVsReality: [
      {
        myth: 'You can tell whether someone has anorexia just by looking at their body size.',
        reality: 'Severe nutritional restriction and medical risk occur across many body weights; physical appearance alone never rules out an eating disorder.',
      },
      {
        myth: 'Anorexia is just about vanity or wanting to look thin.',
        reality: 'Food restriction often functions as a way to cope with anxiety, perfectionism, or a need for emotional control.',
      },
    ],
    strengths:
      'High discipline, persistence, and attention to detail that can be channeled toward sustainable nourishment and whole-body recovery.',
    coping:
      'Follow structured, regular meal times rather than relying on hunger cues alone while recovering, limit scale and mirror checking, stay connected with supportive people, and work with an eating-disorder specialist and physician.',
    whenToSeekHelp:
      'Reach out promptly to a physician or eating-disorder specialist if food restriction, fear of weight gain, dizziness, fainting, or missed periods are occurring—early medical and nutritional care protects long-term health.',
    relatedSlugs: ['bulimia', 'ocd', 'generalized-anxiety-disorder'],
    quizTitle: 'Anorexia & Eating Patterns Reflection',
    quizIntro: 'Reflect gently on food restriction, preoccupation with weight, and physical energy.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with restrictive eating or intense weight-preoccupation patterns right now.',
      midMessage:
        'Your responses show moderate alignment with food restriction or body-image pressure. Gentle check-ins and balanced nourishment matter.',
      highMessage:
        'Your responses reflect strong alignment with restrictive eating and body-image distress. Reaching out to a doctor or specialist can help you get safe support.',
      questions: [
        { text: 'I often restrict how much I eat even when my body feels hungry.', type: 'normal' },
        { text: 'I sometimes feel intense fear about gaining weight or body size changes.', type: 'normal' },
        { text: 'I often think about calories, food rules, or body weight throughout the day.', type: 'normal' },
        { text: 'I sometimes skip meals or shrink portions to feel a sense of control.', type: 'normal' },
        { text: 'I often feel guilty or anxious after eating normal meals or snacks.', type: 'normal' },
        { text: 'I sometimes see myself as heavier than other people say I look.', type: 'normal' },
        { text: 'I often judge my self-worth heavily by my weight or shape.', type: 'normal' },
        { text: 'I sometimes feel cold, dizzy, or drained from eating too little.', type: 'normal' },
        { text: 'I often avoid eating with others or turn down shared meals.', type: 'normal' },
        { text: 'I sometimes keep rigid rules about which foods are allowed or off-limits.', type: 'normal' },
        { text: 'I often check my body, mirror, or scale repeatedly for reassurance.', type: 'normal' },
        { text: 'I sometimes push through fatigue or exercise despite low food intake.', type: 'normal' },
        { text: 'I often feel uncomfortable letting others see me eat a full meal.', type: 'normal' },
        { text: 'I sometimes brush off physical signs that I am under-fueled.', type: 'normal' },
        { text: 'I usually eat regular, satisfying meals without guilt.', type: 'reverse' },
        { text: 'My mood and self-worth rarely depend on my weight or appearance.', type: 'reverse' },
        { text: 'I generally feel comfortable eating a wide variety of foods.', type: 'reverse' },
        { text: 'I listen to hunger and fullness cues without strict food rules.', type: 'reverse' },
        { text: 'I feel steady physical energy from eating consistently each day.', type: 'reverse' },
        { text: 'My body image feels realistic and fair most of the time.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'autism',
    name: 'Autism',
    summary: 'Neurodevelopmental differences in communication, sensory processing, and routines.',
    overview:
      'Autism Spectrum Condition is a lifelong neurodevelopmental difference in how the brain processes sensory information, social communication, patterns, and change. Autistic people experience a wide range of support needs, strengths, and sensory profiles.',
    commonSigns: [
      'Heightened or reduced sensitivity to noise, bright lights, crowds, clothing textures, or food sensations.',
      'Strong preference for predictable routines, clear expectations, and advance notice before plans change.',
      'Deep, sustained focus on specialized interests or hobbies.',
      'Preference for direct, literal communication and feeling drained by small talk or unspoken social rules.',
      'Needing quiet recovery time after socializing or "masking" natural behaviors to fit in.',
    ],
    mythsVsReality: [
      {
        myth: 'Autistic people lack empathy or do not want social connection.',
        reality: 'Many autistic people feel deep empathy and value meaningful relationships, though they may express care differently or prefer smaller, lower-sensory interactions.',
      },
      {
        myth: 'Autism is only identified in early childhood.',
        reality: 'Many adults—especially those who learned to mask social differences—recognize autistic traits later in life.',
      },
    ],
    strengths:
      'Strong pattern recognition, deep expertise in areas of interest, honesty and directness, loyalty, and noticing fine details others overlook.',
    coping:
      'Use noise-canceling headphones or sensory breaks in busy settings, keep predictable daily anchors, ask for clear written expectations when helpful, and schedule decompression time after social demands.',
    whenToSeekHelp:
      'Consider consulting a neurodiversity-affirming psychologist or specialist if sensory overload, social exhaustion ("autistic burnout"), or communication friction makes daily life or work difficult.',
    relatedSlugs: ['adhd', 'social-anxiety-disorder', 'ocd'],
    quizTitle: 'Autism Self-Reflection Quiz',
    quizIntro: 'Explore how sensory sensitivity, social energy, and routine preferences show up in daily life.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with autistic sensory, routine, or social-processing patterns.',
      midMessage:
        'Your responses show moderate alignment with autistic traits such as sensory sensitivity, preference for structure, or focused interests.',
      highMessage:
        'Your responses reflect strong alignment with autistic traits across sensory input, routines, and communication style.',
      questions: [
        { text: 'I often feel physically overwhelmed or pained by everyday sounds, bright lights, or busy crowds.', type: 'normal' },
        { text: 'I become noticeably distressed or disoriented when familiar routines or plans change unexpectedly.', type: 'normal' },
        { text: 'I often prefer clear, literal, and direct communication over hints or social subtext.', type: 'normal' },
        { text: 'I can spend hours deeply absorbed in a specific topic or interest while tuning out other things.', type: 'normal' },
        { text: 'I often need quiet solitude to recover after social time, even when I enjoyed it.', type: 'normal' },
        { text: 'I naturally spot fine patterns, inconsistencies, or small details that others overlook.', type: 'normal' },
        { text: 'I often find casual small talk or reading unspoken social cues exhausting or unclear.', type: 'normal' },
        { text: 'I feel much calmer following a set sequence or sameness in how I do daily tasks.', type: 'normal' },
        { text: 'Certain fabrics, seams, tags, temperatures, or food textures strongly bother my senses.', type: 'normal' },
        { text: 'I often mentally script or rehearse phrases ahead of time for routine interactions.', type: 'normal' },
        { text: 'I intentionally mask natural mannerisms, posture, or eye contact to appear typical.', type: 'normal' },
        { text: 'I often experience sensory or mental shutdowns/burnout after prolonged demands.', type: 'normal' },
        { text: 'I strongly prefer knowing exact rules, schedules, and expectations in advance.', type: 'normal' },
        { text: 'I use repetitive movements, rocking, pacing, or fidgeting to regulate sensory input or stress.', type: 'normal' },
        { text: 'I usually adapt effortlessly to sudden schedule changes.', type: 'reverse' },
        { text: 'I generally find noisy, bright, or crowded spaces easy to filter out.', type: 'reverse' },
        { text: 'Casual socializing and small talk usually feel natural and energizing to me.', type: 'reverse' },
        { text: 'I rarely feel bothered by clothing fabrics, tags, or everyday sensory textures.', type: 'reverse' },
        { text: 'I typically pick up on subtle social cues without extra effort.', type: 'reverse' },
        { text: 'I seldom need recovery time after spending hours around groups of people.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'bipolar-disorder',
    name: 'Bipolar Disorder',
    summary: 'Distinct episodes of elevated or irritable energy and mood alongside depressive lows.',
    overview:
      'Bipolar disorder involves distinct mood episodes—periods of elevated, expansive, or irritable mood with increased energy and activity (mania or hypomania) alongside episodes of depression. Unlike moment-to-moment emotional shifts, bipolar episodes last days to weeks and alter sleep need, drive, and behavior.',
    commonSigns: [
      'Multi-day stretches of unusually high energy or drive with markedly decreased need for sleep while feeling rested.',
      'Racing thoughts, rapid or pressured speech, or jumping quickly between grand plans.',
      'Impulsive spending, risky choices, or sudden over-committing during elevated or irritable episodes.',
      'Marked agitation, impatience, or feeling internally driven at a high pace over several days.',
      'Depressive episodes lasting weeks with low mood, heavy fatigue, and loss of interest.',
    ],
    mythsVsReality: [
      {
        myth: 'Bipolar disorder means changing your mind or mood every few minutes.',
        reality: 'Bipolar mood episodes typically span days, weeks, or longer and involve sustained shifts in sleep need, energy, and activity—not brief daily mood swings.',
      },
      {
        myth: 'Elevated moods are always joyful or productive.',
        reality: 'Hypomania and mania can bring intense irritability, poor judgment, sleep loss, and exhausting crashes afterward.',
      },
    ],
    strengths:
      'High creative drive and insight during balanced periods, strong pattern awareness when tracking early mood shifts, and resilience.',
    coping:
      'Protect a strict, consistent sleep-wake schedule, track daily sleep hours and mood episodes in a log, avoid irregular all-nighters or substance triggers, and partner closely with a psychiatrist or clinician.',
    whenToSeekHelp:
      'Consult a physician or psychiatrist if you experience multi-day periods of decreased need for sleep with high energy or racing thoughts, risky impulses, or distinct episodes of mania/hypomania and depression.',
    relatedSlugs: ['depression', 'schizoaffective-disorder', 'adhd'],
    quizTitle: 'Bipolar Mood & Episode Reflection',
    quizIntro: 'Reflect on distinct episodes of elevated energy, reduced sleep need, and mood shifts over time.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with manic, hypomanic, or bipolar mood-episode patterns right now.',
      midMessage:
        'Your responses show moderate alignment with fluctuating mood, energy, or sleep patterns. Tracking sleep duration and mood over several weeks can clarify what is happening.',
      highMessage:
        'Your responses reflect strong alignment with distinct shifts between elevated/energized states and low mood. Sharing a sleep and mood log with a healthcare provider is recommended.',
      questions: [
        { text: 'I have had multi-day stretches where my mood and energy were distinctly elevated or wired.', type: 'normal' },
        { text: 'During high-energy stretches, I have slept only a few hours yet felt rested rather than tired.', type: 'normal' },
        { text: 'I experience clear episodes of high drive/energy that contrast sharply with low mood periods.', type: 'normal' },
        { text: 'During elevated periods, my thoughts race or I speak noticeably faster than usual.', type: 'normal' },
        { text: 'When my energy surges for days at a time, I take on far more plans or big ideas than usual.', type: 'normal' },
        { text: 'I have had multi-day periods of heightened irritability or agitation paired with high energy.', type: 'normal' },
        { text: 'During energized or irritable stretches, I have made impulsive purchases or risky decisions.', type: 'normal' },
        { text: 'After a stretch of unusually high energy or activity, I have crashed into deep low mood or exhaustion.', type: 'normal' },
        { text: 'During high-energy episodes, my self-confidence or sense of capability has felt inflated far above normal.', type: 'normal' },
        { text: 'Even late at night during energized stretches, my mind stays wide awake and active.', type: 'normal' },
        { text: 'My mood and energy shifts tend to build and last for days or weeks rather than minutes.', type: 'normal' },
        { text: 'During high-energy periods, my attention is pulled rapidly from one thing to another.', type: 'normal' },
        { text: 'I have gone through distinct phases of being hyper-social and driven followed by depressive withdrawal.', type: 'normal' },
        { text: 'During up phases, others have noticed I seem unusually keyed up, fast-paced, or hard to slow down.', type: 'normal' },
        { text: 'My mood and energy levels stay fairly steady from week to week.', type: 'reverse' },
        { text: 'I usually need my normal amount of sleep to feel rested and alert.', type: 'reverse' },
        { text: 'My thoughts typically move at a steady, manageable pace.', type: 'reverse' },
        { text: 'I rarely experience multi-day stretches of unusually high energy followed by a steep drop.', type: 'reverse' },
        { text: 'My spending and commitments stay consistent regardless of mood shifts.', type: 'reverse' },
        { text: 'I generally feel emotionally even-keeled most of the time.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'borderline-personality-disorder',
    name: 'Borderline Personality Disorder',
    summary: 'Emotional intensity, relationship patterns, and grounding and regulation skills.',
    overview:
      'Borderline Personality Disorder (BPD) involves heightened emotional sensitivity, rapid shifts in mood, intense fear of abandonment or rejection, and unstable self-image or relationships. Emotions rise faster, peak higher, and take longer to return to baseline.',
    commonSigns: [
      'Intense emotional reactions to perceived slights, distance, or changes in tone.',
      'Swinging quickly between feeling deeply connected to someone and feeling hurt or guarded.',
      'Chronic feelings of inner emptiness or uncertainty about personal identity and direction.',
      'Acting impulsively during moments of acute emotional pain or anger.',
      'Feeling mentally disconnected or spaced out under heavy interpersonal stress.',
    ],
    mythsVsReality: [
      {
        myth: 'BPD cannot improve over time.',
        reality: 'Research shows BPD has one of the strongest remission rates among personality conditions when treated with skills-based therapies like DBT.',
      },
      {
        myth: 'Intense reactions are intentional manipulation.',
        reality: 'Reactions are typically driven by acute emotional pain and panic around abandonment rather than calculated intent.',
      },
    ],
    strengths:
      'Deep emotional empathy, warmth, loyalty, and strong capacity to master practical distress-tolerance and communication skills.',
    coping:
      'Use cold water or sensory grounding (5-4-3-2-1) when emotions spike, pause before sending texts or making decisions during conflict, practice clear "I" statements, and explore Dialectical Behavior Therapy (DBT).',
    whenToSeekHelp:
      'Seek support from a therapist trained in DBT or emotion regulation if intense mood waves, relationship conflict, or urges to self-harm disrupt your safety or stability.',
    relatedSlugs: ['ptsd', 'bipolar-disorder', 'general-personality-patterns'],
    quizTitle: 'Emotional Intensity Reflection Quiz',
    quizIntro: 'Notice how strongly emotions surge and how quickly stress impacts your relationships or focus.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with intense emotional reactivity or relationship-instability patterns right now.',
      midMessage:
        'Your responses show moderate alignment with strong emotional waves or sensitivity to interpersonal stress.',
      highMessage:
        'Your responses reflect strong alignment with intense emotional swings and relationship distress. Grounding skills and structured support can help steady things.',
      questions: [
        { text: 'I often feel emotions very deeply and intensely, almost like turning up the volume.', type: 'normal' },
        { text: 'I sometimes feel strong worry about being rejected, ignored, or left behind.', type: 'normal' },
        { text: 'My view of myself, my goals, or my direction sometimes shifts sharply.', type: 'normal' },
        { text: 'My feelings toward someone close can shift quickly between closeness and frustration.', type: 'normal' },
        { text: 'I sometimes react strongly or impulsively when overwhelmed or hurt.', type: 'normal' },
        { text: 'I often feel a lingering sense of emptiness or disconnection inside.', type: 'normal' },
        { text: 'I sometimes struggle to calm down once an upset or anger wave starts.', type: 'normal' },
        { text: 'Small signs of distance or tone shifts in others sometimes trigger big distress.', type: 'normal' },
        { text: 'I sometimes do things in the heat of the moment that I regret later.', type: 'normal' },
        { text: 'I often feel emotionally exhausted after conflict or relationship tension.', type: 'normal' },
        { text: 'I sometimes feel unsure who I really am outside of other people’s reactions.', type: 'normal' },
        { text: 'I sometimes feel pulled between wanting closeness and feeling overwhelmed by it.', type: 'normal' },
        { text: 'I often find everyday setbacks harder to bounce back from emotionally.', type: 'normal' },
        { text: 'I sometimes feel mentally untethered or spaced out under heavy stress.', type: 'normal' },
        { text: 'I usually bounce back from emotional upsets fairly quickly.', type: 'reverse' },
        { text: 'My sense of self and personal values stay steady even during stress.', type: 'reverse' },
        { text: 'I generally handle distance or disagreement in relationships without panic.', type: 'reverse' },
        { text: 'I rarely act impulsively when I feel upset or frustrated.', type: 'reverse' },
        { text: 'I usually feel grounded and clear-headed even on hard days.', type: 'reverse' },
        { text: 'My close relationships feel steady and predictable most of the time.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'bulimia',
    name: 'Bulimia',
    summary: 'Cycles of binge eating and compensatory behaviors, plus support resources.',
    overview:
      'Bulimia nervosa involves recurring episodes of eating large quantities of food within a short window accompanied by a feeling of loss of control, followed by compensatory behaviors such as self-induced vomiting, fasting, laxative misuse, or compulsive exercise to prevent weight gain.',
    commonSigns: [
      'Swinging between strict daytime food restriction and evening or private binge episodes.',
      'Feeling unable to stop eating once an episode begins, even past physical fullness.',
      'Strong guilt, shame, or urges to "undo" a meal through purging, fasting, or excessive workouts.',
      'Eating in secret or hiding food wrappers due to embarrassment.',
      'Physical strain such as fatigue, dehydration, sore throat, or digestive discomfort.',
    ],
    mythsVsReality: [
      {
        myth: 'Bulimia only involves purging after meals.',
        reality: 'Compensatory behaviors also include extreme fasting, misuse of medications, or driven, punishing exercise.',
      },
      {
        myth: 'People with bulimia simply lack self-control around food.',
        reality: 'Binge episodes are biologically and psychologically triggered by prior food restriction and emotional stress—not a character flaw.',
      },
    ],
    strengths:
      'Courage to examine hidden stress loops honestly and rebuild a peaceful, steady relationship with nourishment.',
    coping:
      'Eat balanced meals and snacks every 3–4 hours to prevent extreme hunger rebound, pause 15 minutes with a grounding activity when an urge hits, remove trigger scales, and work with an eating-disorder therapist and doctor.',
    whenToSeekHelp:
      'Speak with a doctor or eating-disorder clinician if binge-and-compensate cycles occur regularly—purging and dehydration can quietly affect electrolytes, dental health, and heart rhythm.',
    relatedSlugs: ['anorexia', 'depression', 'generalized-anxiety-disorder'],
    quizTitle: 'Bulimia & Eating Cycle Reflection',
    quizIntro: 'Reflect on cycles of eating control, urges, and post-meal distress without judgment.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with binge-and-compensation eating cycle patterns right now.',
      midMessage:
        'Your responses show moderate alignment with episodes of overeating or post-meal guilt/compensation. Regular meals and support can help break the cycle.',
      highMessage:
        'Your responses reflect strong alignment with binge-eating and compensatory patterns. Reaching out to a healthcare professional or counselor can offer supportive care.',
      questions: [
        { text: 'I sometimes eat a large amount of food in a short time and feel unable to stop.', type: 'normal' },
        { text: 'I often feel a strong urge to make up for eating through exercise, fasting, or purging.', type: 'normal' },
        { text: 'I sometimes turn to food when feeling stressed, lonely, or emotionally drained.', type: 'normal' },
        { text: 'I often feel intense guilt, shame, or physical discomfort after overeating.', type: 'normal' },
        { text: 'I sometimes eat secretly or alone because I feel embarrassed about how much I eat.', type: 'normal' },
        { text: 'I often swing between strict food restriction and episodes of eating too much.', type: 'normal' },
        { text: 'I sometimes feel out of control around certain snack or comfort foods.', type: 'normal' },
        { text: 'I often worry that my eating habits are caught in a hard-to-break cycle.', type: 'normal' },
        { text: 'I sometimes push myself through hard workouts mainly to burn off what I ate.', type: 'normal' },
        { text: 'I often think about food, weight, or making up for meals after eating.', type: 'normal' },
        { text: 'I sometimes skip meals earlier in the day only to overeat later.', type: 'normal' },
        { text: 'I often feel bloated, sick, or miserable after eating past fullness.', type: 'normal' },
        { text: 'I sometimes hide food wrappers or evidence of eating episodes.', type: 'normal' },
        { text: 'I often feel frustrated with myself over repeated eating swings.', type: 'normal' },
        { text: 'I usually stop eating comfortably when I feel satisfied.', type: 'reverse' },
        { text: 'I rarely feel the urge to compensate or punish myself after a meal.', type: 'reverse' },
        { text: 'My eating habits stay steady regardless of stress or mood.', type: 'reverse' },
        { text: 'I generally feel calm and relaxed after eating with others.', type: 'reverse' },
        { text: 'I do not feel out of control around specific foods.', type: 'reverse' },
        { text: 'I feel peaceful and balanced in my day-to-day eating routine.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'depression',
    name: 'Depression',
    summary: 'Persistent low mood, loss of interest, low energy, and recovery strategies.',
    overview:
      'Major Depression goes beyond temporary sadness or a rough week. It is a persistent mood condition lasting two weeks or longer that dampens energy, motivation, sleep, concentration, and the ability to feel pleasure in everyday activities.',
    commonSigns: [
      'Persistent heaviness, emptiness, or flattened mood across most of the day.',
      'Loss of interest or enjoyment in hobbies, music, exercise, or social time.',
      'Physical exhaustion and feeling slowed down even after a full night in bed.',
      'Changes in sleep (sleeping too much or waking early) and shifts in appetite.',
      'Harsh self-criticism, guilt, or difficulty concentrating and making small decisions.',
    ],
    mythsVsReality: [
      {
        myth: 'Depression always looks like crying all day.',
        reality: 'Many people experience depression primarily as emotional numbness, exhaustion, irritability, and quiet withdrawal.',
      },
      {
        myth: 'You have to wait until you feel motivated before taking action.',
        reality: 'In depression, gentle action usually comes before motivation—small, low-friction habits gradually rebuild energy.',
      },
    ],
    strengths:
      'Emotional depth, empathy for others going through hard times, and quiet perseverance—every small step on heavy days counts.',
    coping:
      'Focus on "minimum viable" daily anchors (a 10-minute walk outdoors, regular meals, consistent wake time), stay lightly connected to one trusted person, reduce self-blame, and consult a clinician or therapist.',
    whenToSeekHelp:
      'Contact a healthcare provider or counselor if low mood, fatigue, or loss of interest lasts more than two weeks—and reach out immediately to crisis support (such as 988 in the U.S.) if thoughts of self-harm or hopelessness feel overwhelming.',
    relatedSlugs: ['seasonal-affective-disorder', 'bipolar-disorder', 'generalized-anxiety-disorder'],
    quizTitle: 'Depression Self-Reflection Quiz',
    quizIntro: 'Check in on your mood, motivation, and energy levels across the past couple of weeks.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with persistent low-mood or low-energy patterns right now.',
      midMessage:
        'Your responses show moderate alignment with low mood, fatigue, or reduced interest. Small daily steps and support can make a difference.',
      highMessage:
        'Your responses reflect strong alignment with depressive patterns such as ongoing low mood, low energy, or loss of enjoyment. Connecting with a clinician or trusted person is recommended.',
      questions: [
        { text: 'I often feel down, sad, heavy, or discouraged most days.', type: 'normal' },
        { text: 'I sometimes find less pleasure or interest in hobbies I normally enjoy.', type: 'normal' },
        { text: 'I often feel physically tired or low on energy even after resting.', type: 'normal' },
        { text: 'I sometimes struggle to get started on simple daily tasks.', type: 'normal' },
        { text: 'I often feel hopeless or pessimistic about how things will turn out.', type: 'normal' },
        { text: 'I sometimes sleep too much or wake up tired and unrefreshed.', type: 'normal' },
        { text: 'I often feel critical of myself or like a burden to others.', type: 'normal' },
        { text: 'I sometimes pull away from friends, family, or plans.', type: 'normal' },
        { text: 'I often find it harder to concentrate or make decisions than usual.', type: 'normal' },
        { text: 'My appetite or weight sometimes shifts noticeably without trying.', type: 'normal' },
        { text: 'I sometimes feel numb or emotionally flat rather than cheerful.', type: 'normal' },
        { text: 'I often feel like basic routines take extra effort to push through.', type: 'normal' },
        { text: 'I sometimes dwell on past mistakes or worries when alone.', type: 'normal' },
        { text: 'I often feel weighed down before the day has even really started.', type: 'normal' },
        { text: 'I usually feel hopeful and forward-looking about my days.', type: 'reverse' },
        { text: 'I generally have steady energy for everyday work and activities.', type: 'reverse' },
        { text: 'I still enjoy humor, music, or time with people I care about.', type: 'reverse' },
        { text: 'I typically wake up feeling reasonably rested and ready.', type: 'reverse' },
        { text: 'I feel good about my value and worth as a person.', type: 'reverse' },
        { text: 'I usually stay engaged with my daily routines and interests.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'generalized-anxiety-disorder',
    name: 'Generalized Anxiety Disorder',
    summary: 'Ongoing worry across everyday life and practical calming techniques.',
    overview:
      'Generalized Anxiety Disorder (GAD) involves persistent, excessive worry about everyday areas such as health, finances, work, family, or minor tasks. Unlike brief stress before a big event, GAD feels like an alarm system that stays switched on even when things are relatively calm.',
    commonSigns: [
      'Difficulty shutting off "what-if" thoughts across several different areas of life.',
      'Physical muscle tension in the jaw, neck, shoulders, or stomach.',
      'Feeling restless, keyed up, easily fatigued, or irritable.',
      'Trouble falling asleep because the mind keeps rehearsing problems or future scenarios.',
      'Repeatedly seeking reassurance or over-preparing to eliminate uncertainty.',
    ],
    mythsVsReality: [
      {
        myth: 'Worrying nonstop helps prevent bad things from happening.',
        reality: 'Productive problem-solving leads to one concrete action; chronic worry loops exhaust the nervous system without changing outcomes.',
      },
      {
        myth: 'Anxiety is purely mental and does not affect the body.',
        reality: 'Chronic stress hormones commonly trigger headaches, jaw clenching, stomach upset, and fatigue.',
      },
    ],
    strengths:
      'Thoughtfulness, foresight, conscientiousness, and strong preparation skills once worry is kept in realistic proportion.',
    coping:
      'Write worries down during a scheduled 15-minute daily "worry window," practice slow exhale-focused breathing, limit late-night news/doomscrolling, get regular aerobic movement, and consider CBT or medical guidance.',
    whenToSeekHelp:
      'Talk with a primary care doctor or therapist if chronic worry, muscle tension, or sleep disruption persists for several months or interferes with enjoying daily life.',
    relatedSlugs: ['social-anxiety-disorder', 'agoraphobia', 'ocd'],
    quizTitle: 'Generalized Anxiety Reflection Quiz',
    quizIntro: 'Reflect on how often ongoing worry or mental tension runs in the background of your day.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with chronic, hard-to-control everyday worry right now.',
      midMessage:
        'Your responses show moderate alignment with ongoing worry or muscle tension. Calming routines and clear boundaries around "what-ifs" can help.',
      highMessage:
        'Your responses reflect strong alignment with persistent generalized worry and physical tension. Talking with a counselor or healthcare provider can help.',
      questions: [
        { text: 'I often feel worried about everyday things even when nothing is immediately wrong.', type: 'normal' },
        { text: 'I sometimes find it hard to stop or turn off anxious thoughts once they start.', type: 'normal' },
        { text: 'I often carry tension in my neck, shoulders, jaw, or stomach.', type: 'normal' },
        { text: 'I sometimes jump to worst-case scenarios about work, money, health, or family.', type: 'normal' },
        { text: 'I often feel on edge, keyed up, or mentally restless.', type: 'normal' },
        { text: 'I sometimes have trouble falling or staying asleep because my mind is running.', type: 'normal' },
        { text: 'I often seek reassurance from others or double-check things to ease worry.', type: 'normal' },
        { text: 'I sometimes feel worn out from worrying so much over the course of a day.', type: 'normal' },
        { text: 'I often worry about things that are outside my control.', type: 'normal' },
        { text: 'I sometimes find it hard to relax even during downtime or weekends.', type: 'normal' },
        { text: 'I often get irritated or impatient when stress builds up.', type: 'normal' },
        { text: 'I sometimes feel a vague sense of dread or unease for no clear reason.', type: 'normal' },
        { text: 'I often over-prepare or replay conversations looking for problems.', type: 'normal' },
        { text: 'I sometimes feel like I cannot fully let my guard down.', type: 'normal' },
        { text: 'I usually let go of minor worries once I have handled what I can.', type: 'reverse' },
        { text: 'My body generally feels relaxed and loose during calm moments.', type: 'reverse' },
        { text: 'I typically fall asleep easily without racing worries.', type: 'reverse' },
        { text: 'I rarely feel stuck in what-if loops over everyday tasks.', type: 'reverse' },
        { text: 'I can usually enjoy quiet downtime without feeling restless.', type: 'reverse' },
        { text: 'I feel calm and steady in most routine situations.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'narcissistic-personality-disorder',
    name: 'Narcissistic Personality Disorder',
    summary: 'Grandiosity, entitlement, admiration-seeking, fragile self-esteem, and empathy gaps.',
    overview:
      'Narcissistic Personality Disorder (NPD) involves a pervasive pattern of grandiosity or entitlement, a strong need for admiration and special treatment, fragile self-esteem beneath outward confidence, and limited empathy or willingness to take others’ needs and boundaries seriously.',
    commonSigns: [
      'Expecting special favors, automatic deference, or exceptions to rules that apply to everyone else.',
      'Reacting with sharp anger, contempt, or coldness when criticized, challenged, or not admired.',
      'Viewing others primarily through status, usefulness, or how they reflect on you.',
      'Lack of genuine empathy for others’ feelings or using people to get ahead.',
      'Fragile self-worth that swings when praise stops or flaws are pointed out.',
    ],
    mythsVsReality: [
      {
        myth: 'Healthy confidence or taking pride in good work equals narcissism.',
        reality: 'Healthy self-esteem allows mutual respect, genuine care for others, and owning mistakes; NPD centers on entitlement, admiration needs, and fragile self-protection.',
      },
      {
        myth: 'People with narcissistic patterns have unshakeable self-confidence.',
        reality: 'Outward grandiosity often masks deep vulnerability to shame, rejection, or feeling second-best.',
      },
    ],
    strengths:
      'Ambition, drive, and self-belief that can become healthier when paired with genuine empathy, accountability, and mutual respect.',
    coping:
      'Practice pausing before reacting to criticism, listen to understand another person’s perspective without steering back to yourself, own mistakes directly without blame-shifting, and work with a therapist on empathy and self-regulation.',
    whenToSeekHelp:
      'Consider therapy if patterns of entitlement, intense reactions to criticism, lack of empathy, or repeated relationship conflict are harming your life or connections.',
    relatedSlugs: ['general-personality-patterns', 'borderline-personality-disorder', 'bipolar-disorder'],
    quizTitle: 'Self-Image, Entitlement & Empathy Reflection',
    quizIntro: 'Reflect candidly on entitlement, need for admiration, reactions to criticism, and empathy.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with grandiose, entitled, or low-empathy narcissistic patterns.',
      midMessage:
        'Your responses show moderate alignment with admiration-seeking, status focus, or sensitivity to feedback. Practicing mutual perspective-taking and accountability can help.',
      highMessage:
        'Your responses reflect strong alignment with patterns of entitlement, admiration needs, fragile self-esteem, or limited empathy. Working with a therapist can support healthier relationships.',
      questions: [
        { text: 'I feel strongly entitled to special treatment, priority, or exceptions others do not get.', type: 'normal' },
        { text: 'I need frequent admiration, praise, or validation to feel good about myself.', type: 'normal' },
        { text: 'I react with sharp anger, disdain, or defensiveness when criticized or corrected.', type: 'normal' },
        { text: 'I find it hard to genuinely feel or care about what another person is going through.', type: 'normal' },
        { text: 'I see myself as superior to most people or above ordinary rules and limits.', type: 'normal' },
        { text: 'I tend to steer attention back to my own status, achievements, or grievances.', type: 'normal' },
        { text: 'I feel bitter or slighted when others get spotlight or praise instead of me.', type: 'normal' },
        { text: 'I sometimes use or lean on others to advance my own goals without reciprocating.', type: 'normal' },
        { text: 'Admitting I am wrong feels like a threat to my image or standing.', type: 'normal' },
        { text: 'I am heavily preoccupied with status, prestige, power, or looking impressive.', type: 'normal' },
        { text: 'I look down on people I view as weaker, ordinary, or beneath my standards.', type: 'normal' },
        { text: 'Beneath an outward image of strength, my self-esteem feels easily bruised or fragile.', type: 'normal' },
        { text: 'I expect others to adjust to my needs and preferences rather than meeting halfway.', type: 'normal' },
        { text: 'I feel agitated or dismissed when people do not treat me with special respect.', type: 'normal' },
        { text: 'I usually listen closely and validate how others feel even when I disagree.', type: 'reverse' },
        { text: 'I can generally take constructive feedback without feeling attacked or humiliated.', type: 'reverse' },
        { text: 'I feel genuinely happy for others’ wins without feeling threatened or envious.', type: 'reverse' },
        { text: 'I easily admit when I am wrong and apologize sincerely without excuses.', type: 'reverse' },
        { text: 'I enjoy collaborative teamwork where credit and effort are shared fairly.', type: 'reverse' },
        { text: 'My self-worth feels secure without needing admiration or special status.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'ocd',
    name: 'Obsessive-Compulsive Disorder (OCD)',
    summary: 'Intrusive thoughts (obsessions) and repetitive behaviors or mental acts (compulsions).',
    overview:
      'Obsessive-Compulsive Disorder (OCD) is driven by a cycle of unwanted, intrusive thoughts, images, or doubts (obsessions) that spark intense anxiety, followed by repetitive physical or mental rituals (compulsions) performed to neutralize the distress or achieve certainty.',
    commonSigns: [
      'Unwanted, distressing intrusive thoughts about safety, harm, contamination, morality, or mistakes.',
      'Repetitive checking of locks, stoves, appliances, sent messages, or body sensations.',
      'Mental rituals such as silent counting, repeating phrases, or mentally reviewing past events.',
      'Needing items arranged symmetrically or redoing tasks until they feel "just right."',
      'Frequently asking others for reassurance to feel certain nothing bad will happen.',
    ],
    mythsVsReality: [
      {
        myth: 'OCD is just liking a tidy desk or color-coded bookshelf.',
        reality: 'Enjoying neatness feels pleasant; OCD involves distressing, unwanted obsessions and time-consuming rituals driven by fear or discomfort.',
      },
      {
        myth: 'Having a disturbing intrusive thought means you want to act on it.',
        reality: 'OCD latches onto the exact opposite of a person’s values—intrusive thoughts are unwanted alarms, not desires.',
      },
    ],
    strengths:
      'Conscientiousness, strong moral care, and perseverance that can be redirected toward tolerating uncertainty rather than feeding rituals.',
    coping:
      'Practice delaying a checking or reassurance ritual by 5–10 minutes and letting anxiety peak and fall naturally, label intrusive thoughts as "OCD noise" rather than urgent warnings, and work with a therapist trained in Exposure and Response Prevention (ERP).',
    whenToSeekHelp:
      'Consult an OCD-trained therapist if intrusive thoughts or repetitive physical/mental rituals take more than an hour a day, cause significant distress, or make you late or exhausted.',
    relatedSlugs: ['generalized-anxiety-disorder', 'anorexia', 'autism'],
    quizTitle: 'OCD Self-Reflection Quiz',
    quizIntro: 'Notice how often unwanted thoughts or repetitive checking/mental habits pull at your attention.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with intrusive-thought or compulsive-ritual patterns right now.',
      midMessage:
        'Your responses show moderate alignment with recurring thoughts or checking/ordering habits. Practicing delay before rituals can help.',
      highMessage:
        'Your responses reflect strong alignment with obsessive thoughts and compulsive behaviors. Exposure and response prevention (ERP) with a specialist is a proven path forward.',
      questions: [
        { text: 'I sometimes get unwanted, repetitive thoughts or images that pop into my head.', type: 'normal' },
        { text: 'I often feel a strong urge to check things repeatedly (locks, switches, messages, tasks).', type: 'normal' },
        { text: 'I sometimes feel uneasy until something is arranged, aligned, or "just right."', type: 'normal' },
        { text: 'I often do mental reviewing, counting, or repeating to ease anxious thoughts.', type: 'normal' },
        { text: 'I sometimes wash my hands or clean longer than necessary to feel certain.', type: 'normal' },
        { text: 'I often feel relief only briefly after doing a checking or repeating habit.', type: 'normal' },
        { text: 'I sometimes worry that a bad thought means something bad will happen.', type: 'normal' },
        { text: 'I often spend noticeable time fighting or trying to neutralize intrusive thoughts.', type: 'normal' },
        { text: 'I sometimes feel stuck in a loop where resisting a habit feels harder than doing it.', type: 'normal' },
        { text: 'I often ask for reassurance over and over to feel sure everything is okay.', type: 'normal' },
        { text: 'I sometimes avoid certain numbers, words, objects, or situations out of unease.', type: 'normal' },
        { text: 'I often feel mentally drained by repetitive thoughts or checking routines.', type: 'normal' },
        { text: 'I sometimes re-read or re-write simple notes or texts until they feel safe.', type: 'normal' },
        { text: 'I sometimes notice my routines take extra time even when I am running late.', type: 'normal' },
        { text: 'I usually check something once and move on without second-guessing.', type: 'reverse' },
        { text: 'Unwanted thoughts rarely stick around or bother me for long.', type: 'reverse' },
        { text: 'I can easily leave minor imperfections alone without fixing them.', type: 'reverse' },
        { text: 'I rarely feel compelled to repeat actions or mental checks to feel calm.', type: 'reverse' },
        { text: 'I tolerate uncertainty comfortably without needing extra reassurance.', type: 'reverse' },
        { text: 'My daily habits rarely feel driven by anxiety or compulsion.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'general-personality-patterns',
    name: 'General Personality Patterns',
    summary: 'Long-standing habits in boundaries, trust, stress response, and relationships.',
    overview:
      'General personality patterns refer to enduring, deeply rooted ways of thinking, regulating emotions, setting boundaries, and relating to other people across adulthood. Because many specific personality patterns overlap or vary by individual, exploring broad themes can help you spot recurring friction and decide which areas to examine more closely.',
    commonSigns: [
      'Repeating similar conflicts, trust hurdles, or misunderstandings across different relationships and workplaces.',
      'Rigid all-or-nothing thinking when under pressure or feeling criticized.',
      'Difficulty balancing personal boundaries—swinging between over-accommodating and shutting people out.',
      'Strong reactions to perceived disrespect, loss of control, or unclear expectations.',
      'Coping habits that feel protective in the moment but create isolation or stress over time.',
    ],
    mythsVsReality: [
      {
        myth: 'Personality patterns are permanent and impossible to change.',
        reality: 'While deeply ingrained, targeted therapy helps people recognize automatic patterns, build flexible responses, and significantly improve relationship stability.',
      },
      {
        myth: 'Having a personality pattern means someone is a "bad" person.',
        reality: 'Many rigid coping styles originally developed as survival adaptations to early stress or unstable environments.',
      },
    ],
    strengths:
      'Self-reflection, distinct perspectives, and strong capacity for personal growth once recurring triggers are identified clearly.',
    coping:
      'Keep a brief journal of recurring conflict triggers to spot patterns early, practice pausing before reacting, state boundaries calmly and clearly, and engage in structured psychotherapy.',
    whenToSeekHelp:
      'Consider working with a licensed therapist if long-standing patterns in trust, boundaries, anger, or self-image repeatedly undermine your relationships or career.',
    relatedSlugs: ['borderline-personality-disorder', 'narcissistic-personality-disorder', 'ptsd'],
    quizTitle: 'General Personality Patterns Reflection Quiz',
    quizIntro: 'Reflect on long-standing habits in how you handle stress, boundaries, and close relationships.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with long-standing interpersonal or stress-pattern friction right now.',
      midMessage:
        'Your responses show moderate alignment with recurring relationship or boundary patterns. Spotting triggers early helps build steadier habits.',
      highMessage:
        'Your responses reflect strong alignment with long-standing patterns that create friction in stress or relationships. Working with a therapist can help build new options.',
      questions: [
        { text: 'I notice the same kind of friction showing up across different relationships over time.', type: 'normal' },
        { text: 'I sometimes struggle with boundaries—either letting too much in or shutting people out.', type: 'normal' },
        { text: 'I often feel misunderstood by people close to me despite trying to explain myself.', type: 'normal' },
        { text: 'Under stress, I sometimes fall into rigid or extreme ways of seeing situations.', type: 'normal' },
        { text: 'I often find it hard to trust others’ motives or stay open when things feel tense.', type: 'normal' },
        { text: 'I sometimes react to everyday conflict with strong defensiveness or withdrawal.', type: 'normal' },
        { text: 'I often feel like my core coping habits have been in place for many years.', type: 'normal' },
        { text: 'I sometimes feel caught off guard by how strongly interpersonal stress affects me.', type: 'normal' },
        { text: 'I often find compromise difficult when I feel my autonomy or safety is tested.', type: 'normal' },
        { text: 'I sometimes feel isolated or distant even when people are around.', type: 'normal' },
        { text: 'I often carry lingering tension from past disagreements or slights.', type: 'normal' },
        { text: 'I sometimes find my habits help in the short term but create stress later.', type: 'normal' },
        { text: 'I often feel uneasy when expectations in a relationship feel unclear.', type: 'normal' },
        { text: 'I sometimes have trouble shifting gears when a plan or dynamic changes.', type: 'normal' },
        { text: 'I usually navigate disagreements flexibly and find middle ground easily.', type: 'reverse' },
        { text: 'My boundaries feel healthy, clear, and comfortable in most relationships.', type: 'reverse' },
        { text: 'I generally adapt my reactions smoothly when life or people shift.', type: 'reverse' },
        { text: 'I feel at ease trusting and connecting with others over the long term.', type: 'reverse' },
        { text: 'I rarely repeat the same relationship stress patterns.', type: 'reverse' },
        { text: 'I feel grounded and adaptable during ongoing life stress.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'ptsd',
    name: 'Post-Traumatic Stress Disorder (PTSD)',
    summary: 'Responses following distressing or traumatic events and ways to find support.',
    overview:
      'Post-Traumatic Stress Disorder (PTSD) can develop after experiencing or witnessing a frightening, dangerous, or deeply distressing event. The nervous system remains stuck in survival mode, triggering intrusive memories, avoidance, negative mood shifts, and heightened vigilance long after danger has passed.',
    commonSigns: [
      'Unwanted flashbacks, vivid memories, or nightmares tied to past trauma.',
      'Avoiding places, conversations, crowds, or reminders that trigger distress.',
      'Hypervigilance—scanning rooms, sitting with your back to a wall, or startling easily at loud sounds.',
      'Feeling emotionally numb, guarded, or disconnected from loved ones.',
      'Irritability, trouble sleeping, or sudden surges of panic when triggered.',
    ],
    mythsVsReality: [
      {
        myth: 'PTSD only affects military combat veterans.',
        reality: 'PTSD can follow accidents, medical emergencies, assault, natural disasters, sudden loss, or prolonged interpersonal trauma.',
      },
      {
        myth: 'People with PTSD should just forget the past and move on.',
        reality: 'Trauma responses live in the body’s threat-detection system; evidence-based therapies help the brain re-file the memory as past rather than present danger.',
      },
    ],
    strengths:
      'Strong situational awareness, protective instincts, and deep resilience when supported in safe, steady environments.',
    coping:
      'Use present-moment sensory grounding (naming five things you see and feel right now), maintain predictable daily routines, pace difficult conversations, and explore trauma-focused therapies such as EMDR or Cognitive Processing Therapy.',
    whenToSeekHelp:
      'Connect with a trauma-informed therapist or doctor if intrusive memories, nightmares, avoidance, or constant alertness last more than a month after a stressful event.',
    relatedSlugs: ['agoraphobia', 'generalized-anxiety-disorder', 'borderline-personality-disorder'],
    quizTitle: 'PTSD Self-Reflection Quiz',
    quizIntro: 'Check in on whether reminders of past stress, jumpy alertness, or avoidance show up recently.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with trauma-reminder, avoidance, or hyper-alertness patterns right now.',
      midMessage:
        'Your responses show moderate alignment with post-stress reminders or heightened alertness. Grounding and pacing can help you feel steadier.',
      highMessage:
        'Your responses reflect strong alignment with PTSD-related patterns such as intrusive reminders, avoidance, or staying on high alert. Trauma-informed care can provide supportive tools.',
      questions: [
        { text: 'I sometimes get unwanted memories, images, or reminders of a past stressful event.', type: 'normal' },
        { text: 'I often stay on high alert, scanning my surroundings or watching for danger.', type: 'normal' },
        { text: 'I sometimes avoid places, people, sounds, or topics that remind me of past distress.', type: 'normal' },
        { text: 'I often startle easily at sudden noises or unexpected movements.', type: 'normal' },
        { text: 'I sometimes have trouble sleeping or experience unsettling dreams.', type: 'normal' },
        { text: 'I often feel emotionally guarded, numb, or detached from people around me.', type: 'normal' },
        { text: 'Certain everyday triggers sometimes make my body react as if danger is right now.', type: 'normal' },
        { text: 'I often feel irritable, jumpy, or on edge for no obvious current reason.', type: 'normal' },
        { text: 'I sometimes push away thoughts about difficult events so I do not feel overwhelmed.', type: 'normal' },
        { text: 'I often feel unsafe or uneasy in situations that feel unpredictable.', type: 'normal' },
        { text: 'I sometimes feel distant from my own feelings or surroundings during stress.', type: 'normal' },
        { text: 'I often find it hard to concentrate when reminders of past stress come up.', type: 'normal' },
        { text: 'I sometimes feel heavy guilt or self-blame tied to difficult past events.', type: 'normal' },
        { text: 'I often need quiet, control, or familiar spaces to feel settled.', type: 'normal' },
        { text: 'I usually feel safe and relaxed in my everyday environment.', type: 'reverse' },
        { text: 'Sudden sounds or surprises rarely make me jump or feel alarmed.', type: 'reverse' },
        { text: 'I can talk about or think about past hard events without feeling flooded.', type: 'reverse' },
        { text: 'I generally sleep soundly and feel rested.', type: 'reverse' },
        { text: 'I feel open, connected, and present with people in my life.', type: 'reverse' },
        { text: 'Past difficulties rarely intrude on my current peace of mind.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'seasonal-affective-disorder',
    name: 'Seasonal Affective Disorder',
    summary: 'Seasonal mood and energy shifts tied to changing daylight.',
    overview:
      'Seasonal Affective Disorder (SAD) is a recurring pattern of depression linked to seasonal changes in daylight, most commonly starting in late fall and easing in spring. Shorter daylight hours disrupt circadian rhythms, melatonin timing, and serotonin activity.',
    commonSigns: [
      'Noticeable drop in energy, motivation, and focus as autumn and winter days shorten.',
      'Oversleeping or struggling to wake up on dark mornings.',
      'Increased cravings for carbohydrates, sweets, and comfort foods.',
      'Pulling back from social plans or outdoor routines ("hibernating").',
      'Feeling noticeably lighter and more energetic once spring daylight returns.',
    ],
    mythsVsReality: [
      {
        myth: 'SAD is just complaining about cold weather.',
        reality: 'SAD is a recognized clinical pattern driven by reduced light exposure affecting brain chemistry and circadian sleep-wake clocks.',
      },
      {
        myth: 'You have to wait until spring to feel any relief.',
        reality: 'Morning outdoor light, bright light therapy lamps, regular exercise, and clinical care can significantly lift winter symptoms.',
      },
    ],
    strengths:
      'Predictable seasonal timing that lets you put protective light, movement, and sleep habits in place before darker months peak.',
    coping:
      'Get outside into natural daylight within an hour of waking—even on cloudy days—stay active outdoors year-round, keep a steady wake time, ask a doctor about a 10,000-lux light therapy box or vitamin D check, and plan low-key social touchpoints.',
    whenToSeekHelp:
      'Speak with a healthcare provider if seasonal low mood, oversleeping, or lethargy returns every fall or winter and interferes with work or daily routines.',
    relatedSlugs: ['depression', 'bipolar-disorder', 'generalized-anxiety-disorder'],
    quizTitle: 'Seasonal Mood Reflection Quiz',
    quizIntro: 'Reflect on how shorter days and seasonal weather shifts affect your mood, sleep, and drive.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with seasonal mood or energy dips right now.',
      midMessage:
        'Your responses show moderate alignment with seasonal changes in energy, sleep, or mood. Morning light and regular movement can help.',
      highMessage:
        'Your responses reflect strong alignment with seasonal mood and energy shifts. Planning daily light exposure, routine, and medical guidance can be very helpful.',
      questions: [
        { text: 'My energy and motivation often dip when days get shorter or darker.', type: 'normal' },
        { text: 'I sometimes feel heavier, slower, or more sluggish during fall or winter months.', type: 'normal' },
        { text: 'I often want to sleep longer or find it harder to get up on dark mornings.', type: 'normal' },
        { text: 'I sometimes crave more carbs, sweets, or comfort food during colder or gloomy stretches.', type: 'normal' },
        { text: 'I often feel less social or more inclined to stay indoors during gray weather.', type: 'normal' },
        { text: 'I sometimes notice my mood brightens noticeably on sunny or longer days.', type: 'normal' },
        { text: 'I often feel a seasonal drag on my focus and daily drive.', type: 'normal' },
        { text: 'I sometimes feel restless or low when stuck inside due to weather or short daylight.', type: 'normal' },
        { text: 'I often feel like I am running at half speed during darker months.', type: 'normal' },
        { text: 'I sometimes experience a recurring slump around the same time of year.', type: 'normal' },
        { text: 'I often find it harder to stay active when daylight fades early.', type: 'normal' },
        { text: 'I sometimes feel mildly sad or flat during long stretches of overcast weather.', type: 'normal' },
        { text: 'I often notice my sleep schedule drifting later in darker seasons.', type: 'normal' },
        { text: 'I sometimes look forward to warmer, brighter days just to feel like myself again.', type: 'normal' },
        { text: 'My mood and energy stay just as steady in winter as in warmer months.', type: 'reverse' },
        { text: 'Shorter days rarely affect my sleep, appetite, or motivation.', type: 'reverse' },
        { text: 'I stay just as active and social during gray or cold seasons.', type: 'reverse' },
        { text: 'I wake up feeling ready regardless of how dark it is outside.', type: 'reverse' },
        { text: 'Seasonal weather shifts rarely change how I feel day to day.', type: 'reverse' },
        { text: 'I feel consistent drive and optimism all year round.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'schizoaffective-disorder',
    name: 'Schizoaffective Disorder',
    summary: 'Psychotic experiences (hallucinations, unshared beliefs, or disorganized thought) alongside major mood episodes.',
    overview:
      'Schizoaffective disorder combines core psychotic symptoms—such as hallucinations, fixed unshared beliefs, or disorganized thinking—with major mood episodes (depression, mania, or mixed mood states). Because psychotic and mood symptoms interact closely, prompt psychiatric evaluation and steady support are essential.',
    commonSigns: [
      'Hearing voices or experiencing sensory perceptions that others do not share alongside mood episodes.',
      'Holding firm, unshared beliefs (such as persecution, special powers, or hidden personal signals) despite contrary evidence.',
      'Distinct depressive or manic episodes occurring together with or alongside reality-perception changes.',
      'Markedly disorganized, derailed, or hard-to-follow speech and thought flow.',
      'Severe disruption to sleep, self-care, work, or safety when mood and psychosis overlap.',
    ],
    mythsVsReality: [
      {
        myth: 'Schizoaffective disorder means having "split personalities."',
        reality: 'It does not involve multiple personalities; it refers to overlapping major mood episodes and psychotic symptoms.',
      },
      {
        myth: 'People with schizoaffective disorder cannot live stable, meaningful lives.',
        reality: 'With consistent medical care, sleep stability, and supportive routines, many people manage symptoms effectively and pursue personal goals.',
      },
    ],
    strengths:
      'Self-awareness gained from tracking early warning signs, resilience, and strong benefit from steady daily structure and trusted allies.',
    coping:
      'Keep consistent sleep and meal schedules, reduce high-stress sensory overload, designate a trusted friend or family member to help reality-check early warning signs, and maintain regular follow-ups with a psychiatric care team.',
    whenToSeekHelp:
      'Seek prompt evaluation from a psychiatrist or healthcare professional if you experience voices, fixed unshared beliefs, disorganized thinking, or severe mood episodes.',
    relatedSlugs: ['schizophrenia', 'bipolar-disorder', 'depression'],
    quizTitle: 'Schizoaffective Patterns Reflection',
    quizIntro: 'Reflect carefully on psychotic symptoms—such as hallucinations, fixed unshared beliefs, or disorganized thought—alongside mood episodes.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with psychotic symptoms paired with major mood episodes right now.',
      midMessage:
        'Your responses show moderate alignment with overlapping mood and perception or thought changes. Sharing what you are experiencing with a clinician can help clarify next steps.',
      highMessage:
        'Your responses reflect strong alignment with psychotic experiences alongside mood episodes. Prompt evaluation with a psychiatrist or mental health team is strongly recommended.',
      questions: [
        { text: 'I experience hallucinations or unusual sensory perceptions alongside major manic or depressive mood episodes.', type: 'normal' },
        { text: 'I hear voices speaking to me or commenting when others around me hear nothing.', type: 'normal' },
        { text: 'My speech or thoughts sometimes become severely tangled, disjointed, or hard for others to follow.', type: 'normal' },
        { text: 'I hold firm beliefs—such as being targeted, watched, or given special signs—that others strongly dispute.', type: 'normal' },
        { text: 'My shifts in mood or energy happen alongside clear breaks or distortions in how I perceive reality.', type: 'normal' },
        { text: 'I sometimes feel detached from reality or unable to tell internal impressions from external events.', type: 'normal' },
        { text: 'During periods of mood distress, my thinking becomes confused or hard to keep coherent.', type: 'normal' },
        { text: 'I have felt convinced of unshared suspicions or beliefs even when presented with contrary facts.', type: 'normal' },
        { text: 'I go through episodes where intense mood swings and psychotic symptoms both disrupt my functioning.', type: 'normal' },
        { text: 'Trusted people have expressed concern that my beliefs or perceptions seem disconnected from reality.', type: 'normal' },
        { text: 'My ability to handle daily life or safety drops sharply when mood and thought symptoms flare together.', type: 'normal' },
        { text: 'I experience periods of severe low mood or high energy combined with unusual sensory or thought shifts.', type: 'normal' },
        { text: 'Others react to things around them that differ sharply from what I see, hear, or believe.', type: 'normal' },
        { text: 'I feel destabilized when strong mood shifts and reality-testing difficulties happen at the same time.', type: 'normal' },
        { text: 'My perceptions of reality feel clear, steady, and grounded most days.', type: 'reverse' },
        { text: 'My thinking usually stays organized and easy to follow even under stress.', type: 'reverse' },
        { text: 'I do not experience hallucinations or fixed, unshared beliefs.', type: 'reverse' },
        { text: 'My mood shifts occur without hallucinations, delusions, or disorganized thinking.', type: 'reverse' },
        { text: 'I feel steady and clear-headed in routine daily interactions.', type: 'reverse' },
        { text: 'I rarely feel out of touch with reality or what is happening around me.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'schizophrenia',
    name: 'Schizophrenia',
    summary: 'Hallucinations, fixed unshared beliefs, disorganized thinking, and reduced drive or expression.',
    overview:
      'Schizophrenia is a serious brain condition characterized by psychotic symptoms—including hallucinations, fixed unshared beliefs (delusions), and disorganized thinking or speech—often accompanied by diminished motivation, flattened emotional expression, and social withdrawal. Early psychiatric care and steady support make a vital difference.',
    commonSigns: [
      'Hearing voices or experiencing sensory perceptions that are not present for others.',
      'Holding fixed, unshared beliefs (such as persecution, outside control, or special meaning) despite contradictory evidence.',
      'Disorganized thinking or speech—jumping off track, losing threads, or producing unclear sentences.',
      'Markedly reduced motivation (avolition), flattened facial/vocal expression, or withdrawal from others.',
      'Significant difficulty functioning in work, relationships, or daily self-care during active symptoms.',
    ],
    mythsVsReality: [
      {
        myth: 'Schizophrenia means having multiple personalities.',
        reality: 'Schizophrenia affects perception, thought organization, and motivation; dissociative identity conditions are completely separate.',
      },
      {
        myth: 'People with schizophrenia are typically violent.',
        reality: 'Most people with schizophrenia are not violent and are far more likely to experience social withdrawal or vulnerability to harm.',
      },
    ],
    strengths:
      'Unique ways of perceiving the world, persistence, and strong responsiveness to predictable routines and supportive care teams.',
    coping:
      'Maintain a calm, structured daily schedule, minimize high-stress triggers and substance use, break tasks into simple checklists, and stay consistently connected with a psychiatrist, therapist, and trusted support people.',
    whenToSeekHelp:
      'Consult a physician or mental health specialist right away if you or someone close notices voices, fixed unshared beliefs, disorganized thinking, or marked withdrawal.',
    relatedSlugs: ['schizoaffective-disorder', 'bipolar-disorder', 'depression'],
    quizTitle: 'Schizophrenia Self-Reflection Quiz',
    quizIntro: 'Reflect carefully on hallucinations, fixed unshared beliefs, thought organization, and daily motivation.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with psychotic symptoms, disorganized thinking, or negative-symptom patterns right now.',
      midMessage:
        'Your responses show moderate alignment with changes in thought clarity, perception, or motivation. Discussing these experiences with a healthcare professional can provide clarity.',
      highMessage:
        'Your responses reflect strong alignment with psychotic symptoms, thought disorganization, or reduced drive/expression. Prompt psychiatric evaluation and support are strongly recommended.',
      questions: [
        { text: 'I hear voices or experience sensory perceptions that others around me cannot perceive.', type: 'normal' },
        { text: 'My thoughts or speech become disorganized, scattered, or hard for others to follow.', type: 'normal' },
        { text: 'I hold fixed beliefs—such as being plotted against, controlled, or singled out—without solid proof.', type: 'normal' },
        { text: 'I experience a pronounced lack of drive or motivation to start or finish basic daily tasks.', type: 'normal' },
        { text: 'My emotional expression or tone of voice feels noticeably flat or blunted compared to others.', type: 'normal' },
        { text: 'I withdraw heavily from people and social contact for extended stretches.', type: 'normal' },
        { text: 'I feel convinced that ordinary public events, media, or strangers carry personal messages or intent toward me.', type: 'normal' },
        { text: 'I lose my train of thought or speak in ways that do not connect clearly from start to finish.', type: 'normal' },
        { text: 'I feel persistent suspicion or guardedness toward others even in familiar settings.', type: 'normal' },
        { text: 'I have little internal drive or interest in activities, goals, or daily routines.', type: 'normal' },
        { text: 'I experience intrusive sensory impressions, visions, or bodily sensations that feel externally imposed.', type: 'normal' },
        { text: 'People close to me have noted that my beliefs, speech, or withdrawal seem markedly off.', type: 'normal' },
        { text: 'Everyday noise, crowds, or tasks trigger severe cognitive overload or confusion.', type: 'normal' },
        { text: 'Sustaining basic self-care, work, or routines feels deeply difficult due to low drive or thought disruption.', type: 'normal' },
        { text: 'My thoughts usually flow clearly and logically from start to finish.', type: 'reverse' },
        { text: 'I generally feel grounded in reality and everyday surroundings.', type: 'reverse' },
        { text: 'I do not hear voices or hold fixed, unshared beliefs.', type: 'reverse' },
        { text: 'I usually stay motivated and engaged with daily routines.', type: 'reverse' },
        { text: 'I feel comfortable expressing emotions and connecting with others.', type: 'reverse' },
        { text: 'Conversations and everyday tasks usually feel straightforward to follow.', type: 'reverse' },
      ],
    },
  },
  {
    slug: 'social-anxiety-disorder',
    name: 'Social Anxiety Disorder',
    summary: 'Fear of scrutiny or judgment in social or performance situations.',
    overview:
      'Social Anxiety Disorder involves intense fear of being judged, embarrassed, criticized, or rejected in social interactions or performance settings. Even everyday tasks—such as making phone calls, speaking up in meetings, or eating around others—can trigger strong self-consciousness and physical stress.',
    commonSigns: [
      'Worrying days or weeks ahead about upcoming gatherings, meetings, or introductions.',
      'Physical symptoms in social moments such as blushing, sweating, trembling, or a racing heart.',
      'Holding back opinions or avoiding conversations for fear of sounding awkward.',
      'Replaying conversations afterward and criticizing what you said ("post-event rumination").',
      'Turning down opportunities, classes, or invites to avoid being observed.',
    ],
    mythsVsReality: [
      {
        myth: 'Social anxiety is just ordinary shyness.',
        reality: 'Shyness is mild initial reserve that fades quickly; social anxiety causes intense distress and avoidance that can limit work and relationships.',
      },
      {
        myth: 'Everyone around you notices every tiny sign of nervousness.',
        reality: 'Internal feelings like a fast heartbeat or warm face feel dramatic from the inside but are rarely noticeable to others.',
      },
    ],
    strengths:
      'Attentiveness, empathy, thoughtfulness before speaking, and genuine appreciation for authentic one-on-one connections.',
    coping:
      'Shift focus outward onto curiosity about the other person rather than self-monitoring, practice small low-stakes social reps (saying hello to a cashier or asking one question in a group), drop post-conversation replay loops, and consider CBT.',
    whenToSeekHelp:
      'Reach out to a therapist or doctor if fear of social judgment holds you back from jobs, friendships, healthcare visits, or everyday activities.',
    relatedSlugs: ['generalized-anxiety-disorder', 'agoraphobia', 'autism'],
    quizTitle: 'Social Anxiety Reflection Quiz',
    quizIntro: 'Notice how often worry about judgment or awkwardness holds you back in social moments.',
    quiz: {
      ...STANDARD_20_BANDS,
      lowMessage:
        'Your responses suggest low alignment with social-judgment or performance-anxiety patterns right now.',
      midMessage:
        'Your responses show moderate alignment with social self-consciousness or nervousness. Small, low-stakes steps can build ease.',
      highMessage:
        'Your responses reflect strong alignment with social anxiety patterns such as fear of judgment or avoiding social situations. Supportive practice or counseling can help.',
      questions: [
        { text: 'I often worry that people will judge me, criticize me, or think I look awkward.', type: 'normal' },
        { text: 'I sometimes avoid conversations, calls, or gatherings because I feel nervous.', type: 'normal' },
        { text: 'I often replay things I said in social situations and worry they came out wrong.', type: 'normal' },
        { text: 'I sometimes feel my heart race, face flush, or voice shake in social settings.', type: 'normal' },
        { text: 'I often feel self-conscious when people are watching me do ordinary tasks.', type: 'normal' },
        { text: 'I sometimes hold back my opinions in groups for fear of sounding foolish.', type: 'normal' },
        { text: 'I often feel anxious days or hours before a social event or meeting.', type: 'normal' },
        { text: 'I sometimes worry that others will notice my nervousness.', type: 'normal' },
        { text: 'I sometimes turn down invites or opportunities because of social discomfort.', type: 'normal' },
        { text: 'I often feel tense when meeting new people or making small talk.', type: 'normal' },
        { text: 'I sometimes compare myself unfavorably to others in social settings.', type: 'normal' },
        { text: 'I often feel relieved once a social interaction or presentation is over.', type: 'normal' },
        { text: 'I sometimes struggle to make eye contact or speak up when feeling watched.', type: 'normal' },
        { text: 'I often worry about saying something embarrassing or boring.', type: 'normal' },
        { text: 'I usually feel relaxed and natural talking with new or familiar people.', type: 'reverse' },
        { text: 'I rarely worry about looking foolish or being judged in social moments.', type: 'reverse' },
        { text: 'I generally speak up comfortably in groups or meetings.', type: 'reverse' },
        { text: 'I seldom replay conversations afterward looking for mistakes.', type: 'reverse' },
        { text: 'I enjoy social plans without feeling anxious beforehand.', type: 'reverse' },
        { text: 'Being the center of attention occasionally feels fine to me.', type: 'reverse' },
      ],
    },
  },
];